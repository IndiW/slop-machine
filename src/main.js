import './style.css';
import * as THREE from 'three';
import {
  REEL_1_PLATFORMS,
  REEL_2_CONNECTORS,
  REEL_3_SUBJECTS,
  INITIAL_COMBO,
  pickRandomFrom,
  pickWeightedConnector,
  buildPitch,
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
// 1. INITIAL REEL STRIP DATA (Slot 0 = "Tinder — For — Ducks")
// ============================================================================
const POOLS = [REEL_1_PLATFORMS, REEL_2_CONNECTORS, REEL_3_SUBJECTS];

function pickItemForReel(reelIndex, excludeLabels = new Set()) {
  if (reelIndex === 1) {
    let pick = pickWeightedConnector();
    for (let tries = 0; tries < 10 && excludeLabels.has(pick.label); tries++) {
      pick = pickWeightedConnector();
    }
    return pick;
  }
  const pool = POOLS[reelIndex].filter((item) => !excludeLabels.has(item.label));
  return pool.length > 0
    ? pool[Math.floor(Math.random() * pool.length)]
    : pickRandomFrom(POOLS[reelIndex]);
}

function buildInitialSlots(reelIndex) {
  const first = INITIAL_COMBO[reelIndex];
  const slots = [first];
  const used = new Set([first.label]);
  for (let i = 1; i < NUM_SLOTS; i++) {
    const item = pickItemForReel(reelIndex, used);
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
// 2. THREE.JS RENDERER, SCENE, STUDIO LIGHTS & CAMERA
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
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.environment = createStudioEnvironment(renderer);
scene.fog = new THREE.FogExp2(0x0c0807, 0.032);

const camera = new THREE.PerspectiveCamera(
  33,
  window.innerWidth / window.innerHeight,
  0.1,
  60
);

// Dramatic casino-studio 3-point lighting rig
const ambientLight = new THREE.AmbientLight(0xffe7cc, 0.32);
scene.add(ambientLight);

// Main overhead warm-white hero spot casting crisp soft shadows
const keySpot = new THREE.SpotLight(0xfff0d6, 58, 28, Math.PI * 0.32, 0.55, 1.4);
keySpot.position.set(2.8, 7.2, 6.2);
keySpot.target.position.set(0.1, -0.2, 0);
keySpot.castShadow = true;
keySpot.shadow.mapSize.set(2048, 2048);
keySpot.shadow.bias = -0.0004;
keySpot.shadow.normalBias = 0.025;
scene.add(keySpot);
scene.add(keySpot.target);

// Cool silver-blue left rim light for chrome edge contrast
const rimLightLeft = new THREE.DirectionalLight(0xa6c7f0, 1.35);
rimLightLeft.position.set(-6.5, 3.8, 2.5);
scene.add(rimLightLeft);

// Warm amber right accent light catching the chrome lever & red handle
const leverAccentLight = new THREE.PointLight(0xffb45c, 9.5, 11, 1.6);
leverAccentLight.position.set(4.2, 1.4, 2.6);
scene.add(leverAccentLight);

// Subtle lower bounce fill so coin tray & plaque glow warmly
const fillLight = new THREE.PointLight(0xffd7a3, 4.2, 10, 1.8);
fillLight.position.set(-1.5, -1.2, 4.8);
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
  spinSerial: document.getElementById('spin-serial'),
  wordEls: [
    document.getElementById('word-0'),
    document.getElementById('word-1'),
    document.getElementById('word-2'),
  ],
  ideaPitch: document.getElementById('idea-pitch'),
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

let currentCombo = [...INITIAL_COMBO];
let spinCount = 1;
const history = [
  {
    num: 1,
    combo: [...INITIAL_COMBO],
    title: buildIdeaTitle(...INITIAL_COMBO),
    pitch: buildPitch(...INITIAL_COMBO),
  },
];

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
const LEVER_MAX_ANGLE = 2.02; // ~116 degrees full downward travel
const LEVER_TRIGGER_ANGLE = 1.42; // ~70% pull latches and fires reels
const RATCHET_DETENTS = [0.36, 0.74, 1.1];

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

// Subtle cabinet recoil physics on latch & reel lock-ins
const cabinetRecoil = {
  pitch: 0,
  vel: 0,
};

// Marquee lighting mode: 'idle' | 'spinning' | 'win'
let marqueeMode = 'idle';
let marqueeWinUntil = 0;

// Reel spin animation state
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

// Ease out with crisp physical detent overshoot & snap-back
function easeReelStop(t) {
  // Fast acceleration in first 12%, steady cruise, then smooth brake with slight mechanical notch overshoot
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  // Blend easeInOut acceleration with a subtle back-overshoot near the end
  const c1 = 0.62;
  const c3 = c1 + 1;
  const u = t - 1;
  return 1 + c3 * u * u * u + c1 * u * u;
}

function startSpin() {
  if (isSpinning) return;

  // Check if all 3 reels are held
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
  ui.resultDock.classList.add('spinning');

  // Heavy cabinet latch kick
  cabinetRecoil.vel = -0.68;

  const twoPi = Math.PI * 2;
  const staggerDurations = [1.2, 1.75, 2.35];
  const baseRevolutions = [3, 4, 6];

  let activeOrder = 0;
  for (let i = 0; i < 3; i++) {
    const reel = machine.reels[i];
    const st = reelStates[i];

    if (reel.held) {
      st.spinning = false;
      continue;
    }

    // Pick a brand-new target item (excluding the currently displayed label)
    const exclude = new Set([reel.slots[reel.currentSlot].label]);
    const targetItem = pickItemForReel(i, exclude);

    // Swap target & its neighbors on the hidden back half of the cylinder
    const targetSlot = (reel.currentSlot + 6) % NUM_SLOTS;
    reel.slots[targetSlot] = targetItem;
    exclude.add(targetItem.label);

    for (const offset of [-2, -1, 1, 2]) {
      const idx = (targetSlot + offset + NUM_SLOTS) % NUM_SLOTS;
      if (idx !== reel.currentSlot) {
        const fresh = pickItemForReel(i, exclude);
        exclude.add(fresh.label);
        reel.slots[idx] = fresh;
      }
    }
    reel.refreshTexture();

    // Normalize current angle to [0, 2pi) cleanly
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
  marqueeMode = 'win';
  marqueeWinUntil = performance.now() + 2400;

  currentCombo = machine.reels.map((r) => r.slots[r.currentSlot]);
  spinCount += 1;

  const title = buildIdeaTitle(...currentCombo);
  const pitch = buildPitch(...currentCombo);

  history.unshift({
    num: spinCount,
    combo: [...currentCombo],
    title,
    pitch,
  });
  if (history.length > 40) history.pop();

  updateResultUI();
  renderHistory();
  sound.playResultChime();
}

function updateResultUI() {
  ui.resultDock.classList.remove('spinning');
  // Re-trigger pulse animation
  ui.resultDock.classList.remove('landed');
  void ui.resultDock.offsetWidth;
  ui.resultDock.classList.add('landed');

  ui.spinSerial.textContent = `DISPENSED #${String(spinCount).padStart(3, '0')}`;
  ui.wordEls[0].textContent = currentCombo[0].label;
  ui.wordEls[1].textContent = currentCombo[1].label;
  ui.wordEls[2].textContent = currentCombo[2].label;
  ui.ideaPitch.textContent = buildPitch(...currentCombo);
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
        <span class="history-item-num">#${String(entry.num).padStart(3, '0')}</span>
        <span class="history-item-copy">Copy prompt</span>
      </div>
      <div class="history-item-title"></div>
      <p class="history-item-pitch"></p>
    `;
    li.querySelector('.history-item-title').textContent = entry.title;
    li.querySelector('.history-item-pitch').textContent = entry.pitch;
    li.addEventListener('click', () => {
      copyText(buildAgentPrompt(...entry.combo), `Copied build prompt for "${entry.title}"`);
    });
    ui.historyList.appendChild(li);
  }
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    // Fallback for restricted clipboard contexts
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
// 5. RAYCASTING, LEVER DRAG, HOLD BUTTONS & CAMERA ORBIT
// ============================================================================
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();

const cameraRig = {
  orbitYaw: -0.06,
  orbitPitch: 0.06,
  targetYaw: -0.06,
  targetPitch: 0.06,
  hoverX: 0,
  hoverY: 0,
  isOrbiting: false,
  orbitPointerId: null,
  lastX: 0,
  lastY: 0,
};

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
    return;
  }

  // Otherwise start smooth camera inspect orbit
  cameraRig.isOrbiting = true;
  cameraRig.orbitPointerId = e.pointerId;
  cameraRig.lastX = e.clientX;
  cameraRig.lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
  canvas.classList.add('cursor-grabbing');
});

canvas.addEventListener('pointermove', (e) => {
  const rect = canvas.getBoundingClientRect();
  cameraRig.hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
  cameraRig.hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

  if (lever.isDragging && e.pointerId === lever.pointerId) {
    const dy = e.clientY - lever.dragStartY;
    // Generous ergonomic vertical drag stroke
    const pullPixels = Math.max(130, Math.min(250, window.innerHeight * 0.28));
    const rawAngle = lever.dragStartAngle + (dy / pullPixels) * LEVER_MAX_ANGLE;
    const clamped = Math.max(0, Math.min(LEVER_MAX_ANGLE, rawAngle));

    // Mechanical spring resistance curve near the bottom
    lever.angle = clamped;
    lever.velocity = 0;

    // Ratchet clicks as lever passes detents
    for (let d = 0; d < RATCHET_DETENTS.length; d++) {
      if (lever.angle >= RATCHET_DETENTS[d] && lever.lastDetentIndex < d) {
        lever.lastDetentIndex = d;
        sound.playRatchetClick((d + 1) / RATCHET_DETENTS.length);
        cabinetRecoil.vel -= 0.08;
      }
    }

    // Check trigger latch threshold!
    if (!lever.latchedThisPull && lever.angle >= LEVER_TRIGGER_ANGLE) {
      lever.latchedThisPull = true;
      lever.hasEverPulled = true;
      sound.playLatchRelease();
      startSpin();
      // Auto-release handle shortly after latch so it springs back satisfyingly
      setTimeout(() => {
        if (lever.isDragging && lever.latchedThisPull) {
          endLeverDrag();
        }
      }, 120);
    }
    return;
  }

  if (cameraRig.isOrbiting && e.pointerId === cameraRig.orbitPointerId) {
    const dx = e.clientX - cameraRig.lastX;
    const dy = e.clientY - cameraRig.lastY;
    cameraRig.lastX = e.clientX;
    cameraRig.lastY = e.clientY;

    cameraRig.targetYaw = Math.max(
      -0.62,
      Math.min(0.55, cameraRig.targetYaw - dx * 0.0045)
    );
    cameraRig.targetPitch = Math.max(
      -0.18,
      Math.min(0.32, cameraRig.targetPitch + dy * 0.0038)
    );
    return;
  }

  // Hover cursor feedback
  const hit = hitTestInteractive(e.clientX, e.clientY);
  hoveredInteractive = hit ? hit.interactive : null;

  canvas.classList.remove('cursor-grab', 'cursor-pointer');
  if (hoveredInteractive === 'lever' && !isSpinning) {
    canvas.classList.add('cursor-grab');
  } else if (hoveredInteractive === 'hold') {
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
  if (cameraRig.isOrbiting && e.pointerId === cameraRig.orbitPointerId) {
    cameraRig.isOrbiting = false;
    cameraRig.orbitPointerId = null;
    canvas.classList.remove('cursor-grabbing');
  }
});

canvas.addEventListener('pointercancel', () => {
  endLeverDrag();
  cameraRig.isOrbiting = false;
  cameraRig.orbitPointerId = null;
  canvas.classList.remove('cursor-grabbing');
});

// Keyboard accessibility: Space animates a full physical lever pull & spin
let autoPullPhase = 0; // 0 = idle, 1 = pulling down, 0 = spring back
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
  const title = buildIdeaTitle(...currentCombo);
  copyText(title, `Copied "${title}"`);
});

ui.btnCopyPrompt.addEventListener('click', () => {
  const prompt = buildAgentPrompt(...currentCombo);
  copyText(prompt, 'Copied full website build prompt!');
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
// 7. 3D-PROJECTED FLOATING LEVER CUE HELPER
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

  // Keep cleanly inside viewport bounds
  const offsetX = screenX + 26;
  const clampedX = Math.min(window.innerWidth - 158, Math.max(16, offsetX));
  const clampedY = Math.min(window.innerHeight - 165, Math.max(70, screenY - 22));

  ui.leverCue.style.transform = `translate(${Math.round(clampedX)}px, ${Math.round(clampedY)}px)`;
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
      : 'Drag lever down';
  }
}

// ============================================================================
// 8. MAIN ANIMATION LOOP
// ============================================================================
const clock = new THREE.Clock();

function updateCameraPosition() {
  const aspect = window.innerWidth / window.innerHeight;
  // Pull back cleanly so the entire marquee crest, lever, and coin tray clear all UI overlays
  const baseRadius = aspect < 0.9 ? (12.8 / Math.max(aspect, 0.56)) * 0.78 : 12.6;

  const parallaxYaw = lever.isDragging ? 0 : cameraRig.hoverX * 0.04;
  const parallaxPitch = lever.isDragging ? 0 : -cameraRig.hoverY * 0.022;

  cameraRig.orbitYaw += (cameraRig.targetYaw + parallaxYaw - cameraRig.orbitYaw) * 0.08;
  cameraRig.orbitPitch += (cameraRig.targetPitch + parallaxPitch - cameraRig.orbitPitch) * 0.08;

  const lookTargetX = 0.28;
  const lookTargetY = -0.68;
  const camX = lookTargetX + Math.sin(cameraRig.orbitYaw) * Math.cos(cameraRig.orbitPitch) * baseRadius;
  const camY = 0.32 + Math.sin(cameraRig.orbitPitch) * baseRadius * 0.6;
  const camZ = Math.cos(cameraRig.orbitYaw) * Math.cos(cameraRig.orbitPitch) * baseRadius;

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookTargetX, lookTargetY, 0.05);
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const now = performance.now();
  const t = now * 0.001;

  // --- 1. Auto-pull animation (when triggered via Spacebar) ---
  if (autoPullPhase === 1) {
    lever.angle += dt * 4.8;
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
    // Damped mechanical spring return back to 0 radians
    const stiffness = 115;
    const damping = 12.5;
    const accel = -stiffness * lever.angle - damping * lever.velocity;
    lever.velocity += accel * dt;
    lever.angle += lever.velocity * dt;

    // Slight mechanical floor clamp so lever doesn't slam backward into the cabinet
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

  // Gentle inviting red bakelite knob glow when waiting for user pull
  const knobGlow =
    hoveredInteractive === 'lever' && !isSpinning
      ? 0.72
      : !isSpinning
        ? 0.25 + Math.sin(t * 2.8) * 0.14
        : 0.15;
  machine.bakeliteKnobMat.emissiveIntensity = knobGlow;

  // --- 2. Cabinet Recoil Spring ---
  const recoilAccel = -140 * cabinetRecoil.pitch - 14 * cabinetRecoil.vel;
  cabinetRecoil.vel += recoilAccel * dt;
  cabinetRecoil.pitch += cabinetRecoil.vel * dt;
  machine.machineGroup.rotation.x = cabinetRecoil.pitch * 0.045;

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

      // Play subtle mechanical notch ticks as faces roll past
      const tickIndex = Math.floor(nextAngle / slotStep);
      if (tickIndex !== st.lastTickIndex && progress < 0.96) {
        st.lastTickIndex = tickIndex;
        const speedNorm = Math.min(1, Math.abs(nextAngle - prevAngle) / (dt * 18));
        sound.playReelTick(i, speedNorm);
      }

      // Play crisp brake lock-in sound slightly before final settle for tight audio-visual sync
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

  // --- 5. Animated Vintage Marquee Incandescent Bulbs ---
  if (marqueeMode === 'win' && now > marqueeWinUntil) {
    marqueeMode = 'idle';
  }

  const bulbs = machine.marqueeBulbs;
  for (let i = 0; i < bulbs.length; i++) {
    let intensity = 0.85;
    if (marqueeMode === 'idle') {
      // Classic gentle alternating warm marquee chase
      const wave = Math.sin(t * 3.2 - i * 0.65);
      intensity = 0.55 + (wave * 0.5 + 0.5) * 1.15;
    } else if (marqueeMode === 'spinning') {
      // Energetic fast chaser running around the arch
      const chaser = Math.floor(t * 18) % bulbs.length;
      const dist = Math.min(
        Math.abs(i - chaser),
        bulbs.length - Math.abs(i - chaser)
      );
      intensity = dist <= 2 ? 2.6 - dist * 0.55 : 0.35;
    } else if (marqueeMode === 'win') {
      // Celebratory alternating sparkle flash
      const flash = Math.floor(t * 11) % 2 === i % 2;
      intensity = flash ? 2.75 : 0.45;
    }
    bulbs[i].emissiveIntensity = intensity;
  }

  // Subtle payline ruby pulse
  machine.paylineMat.emissiveIntensity =
    marqueeMode === 'win'
      ? 1.1 + Math.sin(t * 16) * 0.45
      : 0.55 + Math.sin(t * 2.4) * 0.12;

  updateCameraPosition();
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

// Re-render canvas textures once Google Fonts ("Oswald", "DM Sans") finish loading
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    machine.reels.forEach((r) => r.refreshTexture());
    machine.refreshStaticTextures();
  });
}

renderHistory();
animate();
