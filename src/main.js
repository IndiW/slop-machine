import './style.css';
import * as THREE from 'three';
import {
  READY_REEL_WORDS,
  REEL_1_MECHANICS,
  REEL_2_DOMAINS,
  REEL_3_TWISTS,
  pickRandomFrom,
  synthesizeIdea,
  buildIdeaTitle,
  buildAgentPrompt,
} from './data/prompts.js';
import { SoundEngine } from './audio/soundEngine.js';
import {
  NUM_SLOTS,
  getSlotAngle,
  createStudioEnvironment,
  buildSlotMachine,
} from './scene/slotMachine.js';

// ============================================================================
// 1. INITIAL REEL STRIP DATA (Slot 0 = "PULL — THE — LEVER" ready state)
// ============================================================================
const POOLS = [REEL_1_MECHANICS, REEL_2_DOMAINS, REEL_3_TWISTS];

function buildInitialSlots(reelIndex) {
  const readyWord = READY_REEL_WORDS[reelIndex];
  const slots = [readyWord];
  const used = new Set([readyWord.label]);
  for (let i = 1; i < NUM_SLOTS; i++) {
    const item = pickRandomFrom(POOLS[reelIndex], used);
    used.add(item.label);
    slots.push(item);
  }
  return slots;
}

const initialReelSlots = [
  buildInitialSlots(0),
  buildInitialSlots(1),
  buildInitialSlots(2),
];

// ============================================================================
// 2. THREE.JS RENDERER, SCENE, STUDIO LIGHTS & LOCKED SEATED POV CAMERA
// ============================================================================
const canvas = document.getElementById('scene-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
  alpha: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.14;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.environment = createStudioEnvironment(renderer);
scene.fog = new THREE.FogExp2(0x0c0807, 0.036);

// Seated close-up POV lens (~48mm feel) looking squarely into the reel window + lever
const camera = new THREE.PerspectiveCamera(
  38,
  window.innerWidth / window.innerHeight,
  0.1,
  60
);

// Dramatic casino-studio lighting rig
const ambientLight = new THREE.AmbientLight(0xffe7cc, 0.34);
scene.add(ambientLight);

const keySpot = new THREE.SpotLight(0xfff0d6, 56, 28, Math.PI * 0.34, 0.55, 1.4);
keySpot.position.set(2.4, 6.8, 6.0);
keySpot.target.position.set(0.1, 0.0, 0);
keySpot.castShadow = true;
keySpot.shadow.mapSize.set(2048, 2048);
keySpot.shadow.bias = -0.0004;
keySpot.shadow.normalBias = 0.025;
scene.add(keySpot);
scene.add(keySpot.target);

const rimLightLeft = new THREE.DirectionalLight(0xa6c7f0, 1.25);
rimLightLeft.position.set(-6.0, 3.6, 2.5);
scene.add(rimLightLeft);

// Warm spotlight highlighting the physical crimson lever within arm's reach
const leverAccentLight = new THREE.PointLight(0xffb866, 11.5, 11, 1.5);
leverAccentLight.position.set(4.1, 1.6, 2.8);
scene.add(leverAccentLight);

const fillLight = new THREE.PointLight(0xffd7a3, 4.0, 10, 1.8);
fillLight.position.set(-1.2, -1.0, 4.4);
scene.add(fillLight);

// Build the realistic 3D Slot Machine
const machine = buildSlotMachine(initialReelSlots);
scene.add(machine.root);

// ============================================================================
// 3. STATE, SOUND & DOM REFERENCES
// ============================================================================
const sound = new SoundEngine();

const ui = {
  leverCue: document.getElementById('lever-cue'),
  leverCueText: document.getElementById('lever-cue-text'),
  tensionTrack: document.getElementById('lever-tension-track'),
  tensionFill: document.getElementById('lever-tension-fill'),
  resultDock: document.getElementById('result-dock'),
  introPrompt: document.getElementById('intro-prompt'),
  spinningStatus: document.getElementById('spinning-status'),
  ideaPanel: document.getElementById('idea-panel'),
  spinSerial: document.getElementById('spin-serial'),
  verdictBadge: document.getElementById('verdict-badge'),
  conceptName: document.getElementById('concept-name'),
  wordEls: [
    document.getElementById('word-0'),
    document.getElementById('word-1'),
    document.getElementById('word-2'),
  ],
  ideaPitch: document.getElementById('idea-pitch'),
  ideaHook: document.getElementById('idea-hook'),
  btnCopyIdea: document.getElementById('btn-copy-idea'),
  btnCopyPrompt: document.getElementById('btn-copy-prompt'),
  btnClearHolds: document.getElementById('btn-clear-holds'),
  btnSound: document.getElementById('btn-sound'),
  iconSoundOn: document.getElementById('icon-sound-on'),
  iconSoundOff: document.getElementById('icon-sound-off'),
  btnHistory: document.getElementById('btn-history'),
  btnCloseHistory: document.getElementById('btn-close-history'),
  historyDrawer: document.getElementById('history-drawer'),
  historyList: document.getElementById('history-list'),
  historyCount: document.getElementById('history-count'),
  toast: document.getElementById('toast'),
};

let hasSpun = false;
let currentCombo = null;
let currentIdea = null;
let spinCount = 0;
const history = [];

let toastTimer = null;
function showToast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    ui.toast.classList.remove('show');
  }, 2100);
}

// ============================================================================
// 4. LEVER PHYSICS & SPIN STATE
// ============================================================================
const LEVER_MAX_ANGLE = 2.02;
const LEVER_TRIGGER_ANGLE = 1.4;
const RATCHET_DETENTS = [0.35, 0.72, 1.08];

const lever = {
  angle: 0,
  velocity: 0,
  isDragging: false,
  pointerId: null,
  dragStartY: 0,
  dragStartAngle: 0,
  latchedThisPull: false,
  lastDetentIndex: -1,
  hasEverPulled: false,
  earlyReleaseHintUntil: 0,
};

// Subtle physical cabinet & seated-POV recoil on latch & reel lock-ins
const cabinetRecoil = {
  pitch: 0,
  vel: 0,
};

let marqueeMode = 'idle';
let marqueeWinUntil = 0;

let isSpinning = false;
const reelStates = machine.reels.map((r) => ({
  spinning: false,
  startAngle: r.angle,
  targetAngle: r.angle,
  targetSlot: r.currentSlot,
  elapsed: 0,
  duration: 1.5,
  lastTickIndex: Math.floor(r.angle / ((Math.PI * 2) / NUM_SLOTS)),
  stoppedSoundPlayed: false,
}));

function easeReelStop(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const c1 = 0.62;
  const c3 = c1 + 1;
  const u = t - 1;
  return 1 + c3 * u * u * u + c1 * u * u;
}

function startSpin() {
  if (isSpinning) return;

  const unlockedIndices = machine.reels
    .filter((r) => !r.held)
    .map((r) => r.index);

  if (unlockedIndices.length === 0) {
    showToast('Release at least one HOLD button to spin');
    sound.playHoldButton(false);
    return;
  }

  isSpinning = true;
  marqueeMode = 'spinning';
  ui.resultDock.classList.remove('landed');

  if (!hasSpun) {
    ui.introPrompt.classList.add('hidden');
    ui.spinningStatus.classList.remove('hidden');
  } else {
    ui.resultDock.classList.add('spinning');
  }

  cabinetRecoil.vel = -0.72;

  const twoPi = Math.PI * 2;
  const staggerDurations = [1.15, 1.7, 2.3];
  const baseRevolutions = [3, 4, 6];

  let activeOrder = 0;
  for (let i = 0; i < 3; i++) {
    const reel = machine.reels[i];
    const st = reelStates[i];

    if (reel.held) {
      st.spinning = false;
      continue;
    }

    const currentItem = reel.slots[reel.currentSlot];
    const exclude = new Set([currentItem.label]);
    const targetItem = pickRandomFrom(POOLS[i], exclude);

    // Swap target & neighboring back-side faces cleanly out of view
    const targetSlot = (reel.currentSlot + 6) % NUM_SLOTS;
    reel.slots[targetSlot] = targetItem;
    exclude.add(targetItem.label);

    for (const offset of [-2, -1, 1, 2]) {
      const idx = (targetSlot + offset + NUM_SLOTS) % NUM_SLOTS;
      if (idx !== reel.currentSlot) {
        const fresh = pickRandomFrom(POOLS[i], exclude);
        exclude.add(fresh.label);
        reel.slots[idx] = fresh;
      }
    }

    // Also replace any remaining initial PULL/THE/LEVER placeholder on back slots once spinning
    for (let s = 0; s < NUM_SLOTS; s++) {
      if (s !== reel.currentSlot && reel.slots[s].isPlaceholder) {
        const fresh = pickRandomFrom(POOLS[i], exclude);
        exclude.add(fresh.label);
        reel.slots[s] = fresh;
      }
    }

    reel.refreshTexture();

    const currentNorm = ((reel.angle % twoPi) + twoPi) % twoPi;
    reel.angle = currentNorm;
    reel.group.rotation.x = currentNorm;

    const desiredNorm = getSlotAngle(targetSlot);
    let forwardDelta = desiredNorm - currentNorm;
    if (forwardDelta <= 0.001) forwardDelta += twoPi;

    const revs = baseRevolutions[activeOrder] + Math.floor(Math.random() * 2);
    st.spinning = true;
    st.startAngle = currentNorm;
    st.targetAngle = currentNorm + revs * twoPi + forwardDelta;
    st.targetSlot = targetSlot;
    st.elapsed = 0;
    st.duration = staggerDurations[activeOrder];
    st.lastTickIndex = Math.floor(currentNorm / (twoPi / NUM_SLOTS));
    st.stoppedSoundPlayed = false;
    activeOrder++;
  }
}

function finishSpin() {
  isSpinning = false;
  hasSpun = true;
  marqueeMode = 'win';
  marqueeWinUntil = performance.now() + 2400;

  // Clean out slot 0 placeholder permanently on all reels now that it's rotated away
  for (let i = 0; i < 3; i++) {
    const reel = machine.reels[i];
    let dirty = false;
    for (let s = 0; s < NUM_SLOTS; s++) {
      if (s !== reel.currentSlot && reel.slots[s].isPlaceholder) {
        reel.slots[s] = pickRandomFrom(POOLS[i], new Set([reel.slots[reel.currentSlot].label]));
        dirty = true;
      }
    }
    if (dirty) reel.refreshTexture();
  }

  currentCombo = machine.reels.map((r) => r.slots[r.currentSlot]);
  currentIdea = synthesizeIdea(...currentCombo);
  spinCount += 1;

  history.unshift({
    num: spinCount,
    combo: [...currentCombo],
    idea: currentIdea,
  });
  if (history.length > 40) history.pop();

  updateResultUI();
  renderHistory();
  sound.playResultChime();
}

function updateResultUI() {
  ui.resultDock.classList.remove('mode-intro', 'spinning');
  ui.introPrompt.classList.add('hidden');
  ui.spinningStatus.classList.add('hidden');
  ui.ideaPanel.classList.remove('hidden');

  ui.resultDock.classList.remove('landed');
  void ui.resultDock.offsetWidth;
  ui.resultDock.classList.add('landed');

  ui.spinSerial.textContent = `ROLL #${String(spinCount).padStart(3, '0')}`;
  ui.verdictBadge.textContent = currentIdea.verdict.label;
  ui.verdictBadge.className = `verdict-badge tier-${currentIdea.verdict.tier}`;

  ui.conceptName.textContent = currentIdea.conceptName;
  ui.wordEls[0].textContent = currentCombo[0].label;
  ui.wordEls[1].textContent = currentCombo[1].label;
  ui.wordEls[2].textContent = currentCombo[2].label;
  ui.ideaPitch.textContent = currentIdea.pitch;
  ui.ideaHook.textContent = currentIdea.hook;

  ui.btnHistory.classList.remove('hidden');
  ui.historyCount.textContent = String(history.length);
}

function updateClearHoldsVisibility() {
  const anyHeld = machine.reels.some((r) => r.held);
  ui.btnClearHolds.classList.toggle('hidden', !anyHeld);
}

function renderHistory() {
  ui.historyList.innerHTML = '';
  for (const entry of history) {
    const li = document.createElement('li');
    li.className = 'history-item';
    li.innerHTML = `
      <div class="history-item-head">
        <span class="history-item-num">#${String(entry.num).padStart(3, '0')} &middot; ${entry.idea.verdict.label}</span>
        <span class="history-item-copy">Copy prompt</span>
      </div>
      <div class="history-item-title"></div>
      <div class="history-item-combo"></div>
      <p class="history-item-pitch"></p>
    `;
    li.querySelector('.history-item-title').textContent = entry.idea.conceptName;
    li.querySelector('.history-item-combo').textContent = entry.idea.comboLine;
    li.querySelector('.history-item-pitch').textContent = entry.idea.pitch;
    li.addEventListener('click', () => {
      copyText(
        buildAgentPrompt(...entry.combo),
        `Copied build prompt for "${entry.idea.conceptName}"`
      );
    });
    ui.historyList.appendChild(li);
  }
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(successMsg);
  }
}

// ============================================================================
// 5. RAYCASTING: LEVER DRAG & PHYSICAL HOLD BUTTONS ONLY (NO CAMERA ORBIT!)
// ============================================================================
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();
let hoveredInteractive = null;

function setPointerNDC(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
}

function hitTestInteractive(clientX, clientY) {
  setPointerNDC(clientX, clientY);
  raycaster.setFromCamera(pointerNDC, camera);
  const hits = raycaster.intersectObjects(machine.interactiveObjects, false);
  if (hits.length > 0) {
    return hits[0].object.userData;
  }
  return null;
}

canvas.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  sound.ensureContext();

  const hit = hitTestInteractive(e.clientX, e.clientY);

  if (hit && hit.interactive === 'lever') {
    if (isSpinning) return;
    lever.isDragging = true;
    lever.pointerId = e.pointerId;
    lever.dragStartY = e.clientY;
    lever.dragStartAngle = lever.angle;
    lever.latchedThisPull = false;
    lever.lastDetentIndex = -1;
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.remove('cursor-grab', 'cursor-pointer');
    canvas.classList.add('cursor-grabbing');
    e.preventDefault();
    return;
  }

  if (hit && hit.interactive === 'hold') {
    if (!hasSpun) {
      showToast('Pull the lever first to roll your opening idea');
      return;
    }
    if (isSpinning) {
      showToast('Wait for reels to settle before locking');
      return;
    }
    const idx = hit.reelIndex;
    const nextState = !machine.reels[idx].held;
    machine.setHoldState(idx, nextState);
    sound.playHoldButton(nextState);
    updateClearHoldsVisibility();
    e.preventDefault();
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (lever.isDragging && e.pointerId === lever.pointerId) {
    const dy = e.clientY - lever.dragStartY;
    const pullPixels = Math.max(130, Math.min(250, window.innerHeight * 0.28));
    const rawAngle = lever.dragStartAngle + (dy / pullPixels) * LEVER_MAX_ANGLE;
    lever.angle = Math.max(0, Math.min(LEVER_MAX_ANGLE, rawAngle));
    lever.velocity = 0;

    for (let d = 0; d < RATCHET_DETENTS.length; d++) {
      if (lever.angle >= RATCHET_DETENTS[d] && lever.lastDetentIndex < d) {
        lever.lastDetentIndex = d;
        sound.playRatchetClick((d + 1) / RATCHET_DETENTS.length);
        cabinetRecoil.vel -= 0.08;
      }
    }

    if (!lever.latchedThisPull && lever.angle >= LEVER_TRIGGER_ANGLE) {
      lever.latchedThisPull = true;
      lever.hasEverPulled = true;
      sound.playLatchRelease();
      startSpin();
      setTimeout(() => {
        if (lever.isDragging && lever.latchedThisPull) {
          endLeverDrag();
        }
      }, 120);
    }
    return;
  }

  const hit = hitTestInteractive(e.clientX, e.clientY);
  hoveredInteractive = hit ? hit.interactive : null;

  canvas.classList.remove('cursor-grab', 'cursor-pointer');
  if (hoveredInteractive === 'lever' && !isSpinning) {
    canvas.classList.add('cursor-grab');
  } else if (hoveredInteractive === 'hold' && hasSpun && !isSpinning) {
    canvas.classList.add('cursor-pointer');
  }
});

function endLeverDrag() {
  if (!lever.isDragging) return;
  if (lever.pointerId !== null && canvas.hasPointerCapture(lever.pointerId)) {
    try {
      canvas.releasePointerCapture(lever.pointerId);
    } catch {
      // ignore
    }
  }
  const pulledEnough = lever.latchedThisPull;
  const pullFraction = lever.angle / LEVER_TRIGGER_ANGLE;
  lever.isDragging = false;
  lever.pointerId = null;
  canvas.classList.remove('cursor-grabbing');

  if (!pulledEnough && pullFraction > 0.12) {
    lever.earlyReleaseHintUntil = performance.now() + 2400;
    sound.playRatchetClick(0.2);
  }
}

canvas.addEventListener('pointerup', (e) => {
  if (lever.isDragging && e.pointerId === lever.pointerId) {
    endLeverDrag();
  }
});

canvas.addEventListener('pointercancel', () => {
  endLeverDrag();
});

// Keyboard shortcut: Space performs a full physical lever pull
let autoPullPhase = 0;
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !e.repeat && document.activeElement === document.body) {
    e.preventDefault();
    if (!isSpinning && !lever.isDragging && autoPullPhase === 0) {
      sound.ensureContext();
      autoPullPhase = 1;
      lever.latchedThisPull = false;
      lever.lastDetentIndex = -1;
      lever.hasEverPulled = true;
    }
  }
});

// ============================================================================
// 6. UI BUTTON WIRING
// ============================================================================
ui.btnCopyIdea.addEventListener('click', () => {
  if (!currentIdea) return;
  const text = `${currentIdea.conceptName} (${currentIdea.comboLine})\n${currentIdea.pitch}\n${currentIdea.hook}`;
  copyText(text, `Copied "${currentIdea.conceptName}"`);
});

ui.btnCopyPrompt.addEventListener('click', () => {
  if (!currentCombo) return;
  copyText(buildAgentPrompt(...currentCombo), 'Copied full website build prompt!');
});

ui.btnClearHolds.addEventListener('click', () => {
  if (isSpinning) return;
  for (let i = 0; i < 3; i++) {
    if (machine.reels[i].held) {
      machine.setHoldState(i, false);
    }
  }
  sound.playHoldButton(false);
  updateClearHoldsVisibility();
});

ui.btnSound.addEventListener('click', () => {
  const nextMuted = !sound.muted;
  sound.setMuted(nextMuted);
  ui.btnSound.setAttribute('aria-pressed', String(!nextMuted));
  ui.iconSoundOn.classList.toggle('hidden', nextMuted);
  ui.iconSoundOff.classList.toggle('hidden', !nextMuted);
  if (!nextMuted) {
    sound.ensureContext();
    sound.playHoldButton(true);
  }
});

function setDrawerOpen(open) {
  ui.historyDrawer.classList.toggle('open', open);
  ui.historyDrawer.setAttribute('aria-hidden', String(!open));
  ui.btnHistory.setAttribute('aria-expanded', String(open));
}

ui.btnHistory.addEventListener('click', () => {
  const open = !ui.historyDrawer.classList.contains('open');
  setDrawerOpen(open);
});

ui.btnCloseHistory.addEventListener('click', () => setDrawerOpen(false));

// ============================================================================
// 7. 3D-PROJECTED FLOATING LEVER CUE
// ============================================================================
const knobWorldPos = new THREE.Vector3();

function updateLeverCue(now) {
  const showEarlyHint = now < lever.earlyReleaseHintUntil;
  const shouldShow =
    lever.isDragging ||
    showEarlyHint ||
    (!lever.hasEverPulled && !isSpinning) ||
    (hoveredInteractive === 'lever' && !isSpinning);

  if (!shouldShow) {
    ui.leverCue.classList.remove('visible', 'dragging', 'latched');
    return;
  }

  machine.knobMesh.getWorldPosition(knobWorldPos);
  knobWorldPos.project(camera);

  const screenX = (knobWorldPos.x * 0.5 + 0.5) * window.innerWidth;
  const screenY = (-knobWorldPos.y * 0.5 + 0.5) * window.innerHeight;

  const cueW = 178;
  const prefersRight = screenX + 34 + cueW < window.innerWidth - 12;
  const posX = prefersRight ? screenX + 34 : Math.max(12, screenX - cueW - 28);
  const posY = Math.min(window.innerHeight - 150, Math.max(66, screenY - 20));

  ui.leverCue.style.transform = `translate(${Math.round(posX)}px, ${Math.round(posY)}px)`;
  ui.leverCue.classList.add('visible');

  if (lever.isDragging) {
    const pct = Math.min(100, Math.round((lever.angle / LEVER_TRIGGER_ANGLE) * 100));
    ui.leverCue.classList.add('dragging');
    ui.leverCue.classList.toggle('latched', lever.latchedThisPull);
    ui.tensionTrack.classList.remove('hidden');
    ui.tensionFill.style.width = `${pct}%`;
    ui.leverCueText.textContent = lever.latchedThisPull ? 'LATCHED!' : `PULL ${pct}%`;
  } else {
    ui.leverCue.classList.remove('dragging', 'latched');
    ui.tensionTrack.classList.add('hidden');
    ui.leverCueText.textContent = showEarlyHint
      ? 'Pull further down!'
      : 'Pull lever down';
  }
}

// ============================================================================
// 8. LOCKED SEATED-POV CAMERA & ANIMATION LOOP
// ============================================================================
const clock = new THREE.Clock();

function updateSeatedPOV() {
  const aspect = window.innerWidth / window.innerHeight;
  const fovRad = THREE.MathUtils.degToRad(camera.fov);

  // Seated close-up right at the machine: reels fill center stage, lever right at hand
  // Automatically step back slightly only on narrow/portrait viewports so lever stays in frame
  const requiredHalfW = 2.95;
  const minZForWidth = requiredHalfW / (Math.tan(fovRad * 0.5) * aspect) + 0.85;
  const camZ = Math.max(7.45, minZForWidth);

  const lookX = 0.42;
  const lookY = 0.02;

  // Seated eye-level slightly above reel center, looking gently down into the glass & deck
  const bumpY = cabinetRecoil.pitch * 0.025;
  camera.position.set(lookX - 0.06, 0.42 + bumpY, camZ);
  camera.lookAt(lookX, lookY, 0.25);
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const now = performance.now();
  const t = now * 0.001;

  // --- 1. Lever physics (Auto-pull via Space or damped spring return) ---
  if (autoPullPhase === 1) {
    lever.angle += dt * 5.0;
    for (let d = 0; d < RATCHET_DETENTS.length; d++) {
      if (lever.angle >= RATCHET_DETENTS[d] && lever.lastDetentIndex < d) {
        lever.lastDetentIndex = d;
        sound.playRatchetClick((d + 1) / RATCHET_DETENTS.length);
      }
    }
    if (lever.angle >= LEVER_TRIGGER_ANGLE + 0.22) {
      autoPullPhase = 0;
      lever.latchedThisPull = true;
      sound.playLatchRelease();
      startSpin();
    }
  } else if (!lever.isDragging) {
    const stiffness = 115;
    const damping = 12.5;
    const accel = -stiffness * lever.angle - damping * lever.velocity;
    lever.velocity += accel * dt;
    lever.angle += lever.velocity * dt;

    if (lever.angle < -0.05) {
      lever.angle = -0.05;
      lever.velocity *= -0.28;
    }
    if (Math.abs(lever.angle) < 0.001 && Math.abs(lever.velocity) < 0.005) {
      lever.angle = 0;
      lever.velocity = 0;
    }
  }
  machine.leverPivot.rotation.x = lever.angle;

  // Inviting warm crimson glow on handle knob when awaiting pull
  const knobGlow =
    hoveredInteractive === 'lever' && !isSpinning
      ? 0.8
      : !isSpinning
        ? 0.32 + Math.sin(t * 3.1) * 0.18
        : 0.15;
  machine.bakeliteKnobMat.emissiveIntensity = knobGlow;

  // --- 2. Cabinet Recoil Spring ---
  const recoilAccel = -140 * cabinetRecoil.pitch - 14 * cabinetRecoil.vel;
  cabinetRecoil.vel += recoilAccel * dt;
  cabinetRecoil.pitch += cabinetRecoil.vel * dt;
  machine.machineGroup.rotation.x = cabinetRecoil.pitch * 0.032;

  // --- 3. Smooth Physical HOLD Button Depression ---
  for (const btn of machine.holdButtons) {
    const targetY = btn.active ? btn.pressedY : btn.restY;
    btn.currentY += (targetY - btn.currentY) * Math.min(1, dt * 18);
    btn.cap.position.y = btn.currentY;
  }

  // --- 4. Mechanical Reel Spin & Staggered Braking ---
  if (isSpinning) {
    let anyStillSpinning = false;
    const slotStep = (Math.PI * 2) / NUM_SLOTS;

    for (let i = 0; i < 3; i++) {
      const st = reelStates[i];
      if (!st.spinning) continue;

      st.elapsed += dt;
      const progress = Math.min(1, st.elapsed / st.duration);
      const eased = easeReelStop(progress);
      const prevAngle = machine.reels[i].angle;
      const nextAngle = st.startAngle + (st.targetAngle - st.startAngle) * eased;

      machine.reels[i].angle = nextAngle;
      machine.reels[i].group.rotation.x = nextAngle;

      const tickIndex = Math.floor(nextAngle / slotStep);
      if (tickIndex !== st.lastTickIndex && progress < 0.96) {
        st.lastTickIndex = tickIndex;
        const speedNorm = Math.min(1, Math.abs(nextAngle - prevAngle) / (dt * 18));
        sound.playReelTick(i, speedNorm);
      }

      if (progress >= 0.94 && !st.stoppedSoundPlayed) {
        st.stoppedSoundPlayed = true;
        sound.playReelStop(i);
        cabinetRecoil.vel -= 0.24;
      }

      if (progress >= 1) {
        st.spinning = false;
        machine.reels[i].currentSlot = st.targetSlot;
        machine.reels[i].angle = getSlotAngle(st.targetSlot);
        machine.reels[i].group.rotation.x = machine.reels[i].angle;
      } else {
        anyStillSpinning = true;
      }
    }

    if (!anyStillSpinning) {
      finishSpin();
    }
  }

  // --- 5. Animated Vintage Marquee Bulbs ---
  if (marqueeMode === 'win' && now > marqueeWinUntil) {
    marqueeMode = 'idle';
  }

  const bulbs = machine.marqueeBulbs;
  for (let i = 0; i < bulbs.length; i++) {
    let intensity = 0.85;
    if (marqueeMode === 'idle') {
      const wave = Math.sin(t * 3.2 - i * 0.65);
      intensity = 0.55 + (wave * 0.5 + 0.5) * 1.15;
    } else if (marqueeMode === 'spinning') {
      const chaser = Math.floor(t * 18) % bulbs.length;
      const dist = Math.min(
        Math.abs(i - chaser),
        bulbs.length - Math.abs(i - chaser)
      );
      intensity = dist <= 2 ? 2.6 - dist * 0.55 : 0.35;
    } else if (marqueeMode === 'win') {
      const flash = Math.floor(t * 11) % 2 === i % 2;
      intensity = flash ? 2.75 : 0.45;
    }
    bulbs[i].emissiveIntensity = intensity;
  }

  machine.paylineMat.emissiveIntensity =
    marqueeMode === 'win'
      ? 1.1 + Math.sin(t * 16) * 0.45
      : 0.55 + Math.sin(t * 2.4) * 0.12;

  updateSeatedPOV();
  renderer.render(scene, camera);
  updateLeverCue(now);
}

// ============================================================================
// 9. RESIZE & BOOTSTRAP
// ============================================================================
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    machine.reels.forEach((r) => r.refreshTexture());
    machine.refreshStaticTextures();
  });
}

animate();
