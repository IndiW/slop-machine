import * as THREE from 'three';
import {
  createBrushedMetalTexture,
  createEnamelGrainTexture,
  createWoodTableTexture,
  createMarqueeTexture,
  createBrassPlaqueTexture,
  createReelStripCanvas,
  renderReelStrip,
  createHoldCapTexture,
  createSoftGlowTexture,
} from './textures.js';

export const NUM_SLOTS = 12;

// Build a custom horizontal cylinder drum geometry with clean UVs:
// u in [0, 1] maps Left (-width/2) -> Right (+width/2)
// v in [0, 1] maps around the circumference so alpha = 2*PI*v,
// y = R*sin(alpha), z = R*cos(alpha).
// Slot k (k = 0..NUM_SLOTS-1) has center at alpha_k = 2*PI * (1 - (k + 0.5)/NUM_SLOTS).
// Setting reel.rotation.x = alpha_k places slot k dead-center facing +Z.
function createReelDrumGeometry(radius, width, radialSegments = 96) {
  const geom = new THREE.BufferGeometry();
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const halfW = width * 0.5;

  for (let i = 0; i <= radialSegments; i++) {
    const v = i / radialSegments;
    const alpha = v * Math.PI * 2;
    const sinA = Math.sin(alpha);
    const cosA = Math.cos(alpha);
    const y = radius * sinA;
    const z = radius * cosA;

    // Left vertex (u = 0)
    positions.push(-halfW, y, z);
    normals.push(0, sinA, cosA);
    uvs.push(0, v);

    // Right vertex (u = 1)
    positions.push(halfW, y, z);
    normals.push(0, sinA, cosA);
    uvs.push(1, v);
  }

  for (let i = 0; i < radialSegments; i++) {
    const p00 = i * 2;
    const p10 = i * 2 + 1;
    const p01 = (i + 1) * 2;
    const p11 = (i + 1) * 2 + 1;
    indices.push(p00, p10, p11);
    indices.push(p00, p11, p01);
  }

  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  return geom;
}

export function getSlotAngle(slotIndex) {
  return Math.PI * 2 * (1 - (slotIndex + 0.5) / NUM_SLOTS);
}

// Create a rich studio lighting environment map for realistic chrome, brass & enamel reflections
export function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0807);

  // Overhead warm softbox
  const topBox = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.8, 2.55, 2.2) })
  );
  topBox.position.set(0, 10, 2);
  topBox.rotation.x = Math.PI / 2;
  envScene.add(topBox);

  // Front-right warm amber studio reflector (gives lush chrome specular band)
  const rightStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 14),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.95, 1.25) })
  );
  rightStrip.position.set(11, 2.5, 6);
  rightStrip.lookAt(0, 0, 0);
  envScene.add(rightStrip);

  // Front-left crisp cool-silver rim reflector (high contrast metallic separation)
  const leftStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(4.5, 13),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 1.75, 2.2) })
  );
  leftStrip.position.set(-11, 3, 5);
  leftStrip.lookAt(0, 0, 0);
  envScene.add(leftStrip);

  // Subtle front lower fill reflector for curved glass & coin tray shine
  const frontFill = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 3.5),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 0.92, 0.72) })
  );
  frontFill.position.set(0, -1.5, 12);
  frontFill.lookAt(0, 0, 0);
  envScene.add(frontFill);

  // Back warm rim bar
  const backRim = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 4),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.2, 0.7) })
  );
  backRim.position.set(0, 6, -11);
  backRim.lookAt(0, 0, 0);
  envScene.add(backRim);

  const envRT = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return envRT.texture;
}

export function buildSlotMachine(initialReelSlots) {
  const root = new THREE.Group();
  const machineGroup = new THREE.Group();
  root.add(machineGroup);

  // Shared procedural textures
  const brushedH = createBrushedMetalTexture('horizontal', 0.22);
  const brushedV = createBrushedMetalTexture('vertical', 0.22);
  const enamelGrain = createEnamelGrainTexture();
  const woodTex = createWoodTableTexture();
  const marqueeTex = createMarqueeTexture();
  const plaqueTex = createBrassPlaqueTexture();

  // --- Shared PBR Materials ---
  const crimsonEnamelMat = new THREE.MeshPhysicalMaterial({
    color: 0x6f1112,
    metalness: 0.22,
    roughness: 0.26,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    bumpMap: enamelGrain,
    bumpScale: 0.004,
  });

  const charcoalCastMat = new THREE.MeshStandardMaterial({
    color: 0x1c1918,
    metalness: 0.55,
    roughness: 0.48,
    bumpMap: enamelGrain,
    bumpScale: 0.009,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xeaeef2,
    metalness: 0.97,
    roughness: 0.1,
    roughnessMap: brushedH,
  });

  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: 0xc9cdd1,
    metalness: 0.9,
    roughness: 0.28,
    roughnessMap: brushedV,
    bumpMap: brushedV,
    bumpScale: 0.005,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd9a84e,
    metalness: 0.92,
    roughness: 0.2,
    roughnessMap: brushedH,
  });

  const darkCavityMat = new THREE.MeshStandardMaterial({
    color: 0x0a0807,
    metalness: 0.1,
    roughness: 0.92,
  });

  const bakeliteKnobMat = new THREE.MeshPhysicalMaterial({
    color: 0xb51414,
    metalness: 0.04,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    emissive: 0x3b0404,
    emissiveIntensity: 0.3,
  });

  // =========================================================================
  // 1. MAHOGANY PEDESTAL TABLETOP (Ground Plane)
  // =========================================================================
  const tableTop = new THREE.Mesh(
    new THREE.CylinderGeometry(7.2, 7.5, 0.35, 64),
    new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.34,
      metalness: 0.08,
    })
  );
  tableTop.position.set(0, -2.595, 0);
  tableTop.receiveShadow = true;
  root.add(tableTop);

  // Decorative brass inlay ring on tabletop
  const tableRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.1, 0.018, 12, 80),
    brassMat
  );
  tableRing.rotation.x = Math.PI / 2;
  tableRing.position.set(0, -2.418, 0.1);
  root.add(tableRing);

  // =========================================================================
  // 2. RUBBER / BRASS LEVELING FEET & LOWER BASE PLINTH
  // =========================================================================
  const footPositions = [
    [-1.62, -2.37, 0.72],
    [1.62, -2.37, 0.72],
    [-1.62, -2.37, -0.88],
    [1.62, -2.37, -0.88],
  ];
  for (const [fx, fy, fz] of footPositions) {
    const foot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.1, 20),
      charcoalCastMat
    );
    foot.position.set(fx, fy, fz);
    foot.castShadow = true;
    foot.receiveShadow = true;
    machineGroup.add(foot);

    const footCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 0.035, 20),
      brassMat
    );
    footCollar.position.set(fx, fy + 0.04, fz);
    machineGroup.add(footCollar);
  }

  // Heavy flared cast-iron base skirt
  const baseSkirt = new THREE.Mesh(
    new THREE.BoxGeometry(3.98, 0.24, 2.22),
    charcoalCastMat
  );
  baseSkirt.position.set(0, -2.2, -0.06);
  baseSkirt.castShadow = true;
  baseSkirt.receiveShadow = true;
  machineGroup.add(baseSkirt);

  // Chrome wrap-around bumper trim on base skirt
  const baseTrim = new THREE.Mesh(
    new THREE.BoxGeometry(4.04, 0.055, 2.28),
    chromeMat
  );
  baseTrim.position.set(0, -2.07, -0.06);
  machineGroup.add(baseTrim);

  // Lower crimson enamel torso
  const lowerBody = new THREE.Mesh(
    new THREE.BoxGeometry(3.84, 1.06, 2.08),
    crimsonEnamelMat
  );
  lowerBody.position.set(0, -1.54, -0.1);
  lowerBody.castShadow = true;
  lowerBody.receiveShadow = true;
  machineGroup.add(lowerBody);

  // =========================================================================
  // 3. CHROME COIN PAYOUT TRAY & GOLD TOKENS
  // =========================================================================
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0, -1.96, 1.02);
  machineGroup.add(trayGroup);

  // Sloped stainless payout bed
  const trayFloor = new THREE.Mesh(
    new THREE.BoxGeometry(2.58, 0.06, 0.62),
    brushedSteelMat
  );
  trayFloor.position.set(0, -0.04, 0.16);
  trayFloor.rotation.x = 0.14;
  trayFloor.receiveShadow = true;
  trayGroup.add(trayFloor);

  // Front curved chrome lip
  const trayLip = new THREE.Mesh(
    new THREE.BoxGeometry(2.68, 0.24, 0.09),
    chromeMat
  );
  trayLip.position.set(0, 0.03, 0.45);
  trayLip.castShadow = true;
  trayGroup.add(trayLip);

  const trayLipTopRoll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.048, 2.68, 16),
    chromeMat
  );
  trayLipTopRoll.rotation.z = Math.PI / 2;
  trayLipTopRoll.position.set(0, 0.15, 0.45);
  trayGroup.add(trayLipTopRoll);

  // Left & Right tray side cheeks
  for (const side of [-1, 1]) {
    const cheek = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.34, 0.64),
      chromeMat
    );
    cheek.position.set(side * 1.32, 0.09, 0.16);
    cheek.castShadow = true;
    trayGroup.add(cheek);
  }

  // Recessed coin chute opening behind tray
  const coinChute = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.24, 0.1),
    darkCavityMat
  );
  coinChute.position.set(0, 0.18, -0.08);
  trayGroup.add(coinChute);

  const chuteHood = new THREE.Mesh(
    new THREE.BoxGeometry(1.88, 0.06, 0.18),
    chromeMat
  );
  chuteHood.position.set(0, 0.31, -0.04);
  chuteHood.rotation.x = 0.22;
  trayGroup.add(chuteHood);

  // A few gleaming brass tokens casually resting in the payout tray
  const tokenPositions = [
    [-0.45, 0.02, 0.2, 0.08, 0.12],
    [-0.18, 0.025, 0.24, -0.06, 0.04],
    [-0.31, 0.065, 0.22, 0.12, -0.08],
    [0.52, 0.02, 0.18, 0.05, 0.15],
  ];
  for (const [tx, ty, tz, rx, rz] of tokenPositions) {
    const token = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.024, 24),
      brassMat
    );
    token.position.set(tx, ty, tz);
    token.rotation.set(rx, 0, rz);
    token.castShadow = true;
    trayGroup.add(token);
  }

  // Engraved Brass Serial / Model Plaque on lower front belly
  const plaqueFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.42, 0.56, 0.05),
    chromeMat
  );
  plaqueFrame.position.set(0, -1.32, 0.94);
  machineGroup.add(plaqueFrame);

  const plaqueMat = new THREE.MeshStandardMaterial({
    map: plaqueTex,
    metalness: 0.72,
    roughness: 0.28,
  });
  const plaqueFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.32, 0.48),
    plaqueMat
  );
  plaqueFace.position.set(0, -1.32, 0.968);
  machineGroup.add(plaqueFace);

  // =========================================================================
  // 4. SLOPED CONTROL DECK + 3 PHYSICAL ILLUMINATED HOLD BUTTONS
  // =========================================================================
  const deckGroup = new THREE.Group();
  deckGroup.position.set(0, -0.82, 1.0);
  deckGroup.rotation.x = 0.46; // Tilted ergonomically toward player
  machineGroup.add(deckGroup);

  const deckBody = new THREE.Mesh(
    new THREE.BoxGeometry(3.84, 0.28, 0.68),
    charcoalCastMat
  );
  deckBody.castShadow = true;
  deckBody.receiveShadow = true;
  deckGroup.add(deckBody);

  // Brushed stainless steel top plate on control deck
  const deckPlate = new THREE.Mesh(
    new THREE.BoxGeometry(3.62, 0.04, 0.56),
    brushedSteelMat
  );
  deckPlate.position.set(0, 0.145, 0.01);
  deckGroup.add(deckPlate);

  // Front chrome bullnose lip along control deck
  const deckLip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 3.86, 16),
    chromeMat
  );
  deckLip.rotation.z = Math.PI / 2;
  deckLip.position.set(0, 0.1, 0.34);
  deckGroup.add(deckLip);

  // Build 3 interactive physical HOLD push-buttons (aligned under the 3 reels)
  const reelXs = [-1.03, 0, 1.03];
  const holdButtons = [];

  for (let i = 0; i < 3; i++) {
    const btnGroup = new THREE.Group();
    btnGroup.position.set(reelXs[i], 0.17, 0.02);
    deckGroup.add(btnGroup);

    // Chrome bezel collar
    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.055, 0.36),
      chromeMat
    );
    btnGroup.add(bezel);

    // Depressible translucent button cap
    const offTex = createHoldCapTexture(i, false);
    const onTex = createHoldCapTexture(i, true);

    const sideMat = new THREE.MeshStandardMaterial({
      color: 0x452d1d,
      roughness: 0.25,
      metalness: 0.1,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
    const topMat = new THREE.MeshStandardMaterial({
      map: offTex,
      roughness: 0.45,
      metalness: 0.04,
      emissive: 0xffa824,
      emissiveMap: onTex,
      emissiveIntensity: 0,
    });

    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.1, 0.27),
      [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]
    );
    cap.position.y = 0.045;
    cap.userData = { interactive: 'hold', reelIndex: i };
    btnGroup.add(cap);

    // Invisible slightly taller hitbox for easy clicking
    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.22, 0.42),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 0.06;
    hit.userData = { interactive: 'hold', reelIndex: i };
    btnGroup.add(hit);

    holdButtons.push({
      reelIndex: i,
      cap,
      hit,
      topMat,
      sideMat,
      offTex,
      onTex,
      active: false,
      restY: 0.045,
      pressedY: 0.015,
      currentY: 0.045,
    });
  }

  // Small brass coin-insert plate on right end of control deck
  const coinSlotBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.04, 0.34),
    brassMat
  );
  coinSlotBezel.position.set(1.62, 0.175, 0.02);
  deckGroup.add(coinSlotBezel);

  const coinSlotHole = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.046, 0.2),
    darkCavityMat
  );
  coinSlotHole.position.set(1.62, 0.18, 0.02);
  deckGroup.add(coinSlotHole);

  // =========================================================================
  // 5. UPPER CABINET SHELL & RECESSED REEL CAVITY
  // =========================================================================
  // Rear wall
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(3.84, 2.26, 0.22),
    crimsonEnamelMat
  );
  backWall.position.set(0, 0.11, -1.04);
  backWall.castShadow = true;
  machineGroup.add(backWall);

  // Left & Right side cheek walls framing the reel bay
  for (const side of [-1, 1]) {
    const sideWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 2.26, 2.1),
      crimsonEnamelMat
    );
    sideWall.position.set(side * 1.74, 0.11, -0.1);
    sideWall.castShadow = true;
    sideWall.receiveShadow = true;
    machineGroup.add(sideWall);

    // Front vertical chrome corner pillar trim
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 3.28, 16),
      chromeMat
    );
    pillar.position.set(side * 1.91, -0.44, 0.91);
    machineGroup.add(pillar);

    // Three sleek horizontal chrome racing ribs on each crimson flank
    for (let r = 0; r < 3; r++) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.06, 1.56),
        chromeMat
      );
      rib.position.set(side * 1.93, 0.62 - r * 0.17, -0.14);
      machineGroup.add(rib);
    }
  }

  // Header bridge above reel bay
  const upperBridge = new THREE.Mesh(
    new THREE.BoxGeometry(3.16, 0.3, 2.08),
    crimsonEnamelMat
  );
  upperBridge.position.set(0, 1.09, -0.09);
  upperBridge.castShadow = true;
  machineGroup.add(upperBridge);

  // Lower sill under reel bay
  const lowerSill = new THREE.Mesh(
    new THREE.BoxGeometry(3.16, 0.28, 2.08),
    charcoalCastMat
  );
  lowerSill.position.set(0, -0.57, -0.09);
  machineGroup.add(lowerSill);

  // Matte black inner cavity liners so reel shadows look deep and physical
  const cavityBack = new THREE.Mesh(
    new THREE.PlaneGeometry(3.12, 1.48),
    darkCavityMat
  );
  cavityBack.position.set(0, 0.25, -0.92);
  machineGroup.add(cavityBack);

  const cavityTop = new THREE.Mesh(
    new THREE.PlaneGeometry(3.12, 1.85),
    darkCavityMat
  );
  cavityTop.rotation.x = Math.PI / 2;
  cavityTop.position.set(0, 0.935, 0.0);
  machineGroup.add(cavityTop);

  const cavityBottom = new THREE.Mesh(
    new THREE.PlaneGeometry(3.12, 1.85),
    darkCavityMat
  );
  cavityBottom.rotation.x = -Math.PI / 2;
  cavityBottom.position.set(0, -0.425, 0.0);
  machineGroup.add(cavityBottom);

  // =========================================================================
  // 6. THREE MECHANICAL CYLINDRICAL REEL DRUMS
  // =========================================================================
  const reelBayY = 0.25;
  const reelBayZ = -0.04;
  const reelRadius = 0.86;
  const reelWidth = 0.94;

  // Shared horizontal steel drive axle visible in gaps between reels
  const axle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 3.22, 20),
    brushedSteelMat
  );
  axle.rotation.z = Math.PI / 2;
  axle.position.set(0, reelBayY, reelBayZ);
  machineGroup.add(axle);

  const drumGeo = createReelDrumGeometry(reelRadius, reelWidth, 96);
  const capGeo = new THREE.CylinderGeometry(reelRadius - 0.005, reelRadius - 0.005, 0.03, 48);
  capGeo.rotateZ(Math.PI / 2);

  const reels = [];
  for (let i = 0; i < 3; i++) {
    const slots = initialReelSlots[i];
    const { canvas, texture } = createReelStripCanvas(i, slots);

    const reelGroup = new THREE.Group();
    reelGroup.position.set(reelXs[i], reelBayY, reelBayZ);
    machineGroup.add(reelGroup);

    // Cream backlit paper reel strip material
    const stripMat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.58,
      metalness: 0.02,
      emissive: new THREE.Color(0xfff1d2),
      emissiveMap: texture,
      emissiveIntensity: 0.28,
    });

    const drumMesh = new THREE.Mesh(drumGeo, stripMat);
    reelGroup.add(drumMesh);

    // Brushed aluminum side flanges on each drum
    for (const side of [-1, 1]) {
      const cap = new THREE.Mesh(capGeo, brushedSteelMat);
      cap.position.x = side * (reelWidth * 0.5 - 0.015);
      reelGroup.add(cap);
    }

    // Start showing slot 0 ("Tinder", "For", "Ducks") dead-center
    const initialAngle = getSlotAngle(0);
    reelGroup.rotation.x = initialAngle;

    reels.push({
      index: i,
      group: reelGroup,
      canvas,
      texture,
      stripMat,
      slots,
      currentSlot: 0,
      angle: initialAngle,
      held: false,
      refreshTexture() {
        renderReelStrip(this.canvas, this.index, this.slots);
        this.texture.needsUpdate = true;
      },
    });
  }

  // Polished chrome inter-reel vertical dividers sitting just ahead of reel gaps
  for (const divX of [-0.515, 0.515]) {
    const divider = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 1.38, 0.14),
      chromeMat
    );
    divider.position.set(divX, reelBayY, 0.86);
    machineGroup.add(divider);

    const brassStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.018, 1.32, 0.015),
      brassMat
    );
    brassStripe.position.set(divX, reelBayY, 0.932);
    machineGroup.add(brassStripe);
  }

  // Internal warm cabinet illumination strips inside reel bay
  const reelLightTop = new THREE.PointLight(0xffe6ba, 1.9, 4.5, 1.5);
  reelLightTop.position.set(0, 0.78, 0.98);
  machineGroup.add(reelLightTop);

  const reelLightBottom = new THREE.PointLight(0xffd79e, 1.1, 4.0, 1.6);
  reelLightBottom.position.set(0, -0.25, 0.98);
  machineGroup.add(reelLightBottom);

  // =========================================================================
  // 7. HEAVY CHROME WINDOW BEZEL, CURVED GLASS & PAYLINE POINTERS
  // =========================================================================
  const bezelZ = 0.95;

  // Top & Bottom horizontal chrome bezel bars
  const bezelTop = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.14, 0.16), chromeMat);
  bezelTop.position.set(0, 0.98, bezelZ);
  machineGroup.add(bezelTop);

  const bezelBot = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.14, 0.16), chromeMat);
  bezelBot.position.set(0, -0.48, bezelZ);
  machineGroup.add(bezelBot);

  // Left & Right vertical chrome bezel bars
  for (const side of [-1, 1]) {
    const bezelSide = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.6, 0.16), chromeMat);
    bezelSide.position.set(side * 1.62, 0.25, bezelZ);
    machineGroup.add(bezelSide);
  }

  // Brass corner rivets on chrome bezel
  const rivetPositions = [
    [-1.62, 0.98],
    [1.62, 0.98],
    [-1.62, -0.48],
    [1.62, -0.48],
    [-0.515, 0.98],
    [0.515, 0.98],
    [-0.515, -0.48],
    [0.515, -0.48],
  ];
  for (const [rx, ry] of rivetPositions) {
    const rivet = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 14, 10),
      brassMat
    );
    rivet.scale.set(1, 1, 0.55);
    rivet.position.set(rx, ry, bezelZ + 0.08);
    machineGroup.add(rivet);
  }

  // Subtle clear protective glass pane across reel window
  const glassPane = new THREE.Mesh(
    new THREE.PlaneGeometry(3.12, 1.34),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.12,
      roughness: 0.04,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
      depthWrite: false,
    })
  );
  glassPane.position.set(0, reelBayY, 0.935);
  machineGroup.add(glassPane);

  // Delicate ruby-brass payline arrow pointers on Left & Right inner bezel
  const arrowShape = new THREE.Shape();
  arrowShape.moveTo(0, 0.085);
  arrowShape.lineTo(0.18, 0);
  arrowShape.lineTo(0, -0.085);
  arrowShape.closePath();

  const arrowGeo = new THREE.ExtrudeGeometry(arrowShape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });

  const paylineMat = new THREE.MeshStandardMaterial({
    color: 0xd9261c,
    emissive: 0x8f120b,
    emissiveIntensity: 0.65,
    metalness: 0.3,
    roughness: 0.25,
  });

  const leftArrow = new THREE.Mesh(arrowGeo, paylineMat);
  leftArrow.position.set(-1.58, reelBayY, 0.96);
  machineGroup.add(leftArrow);

  const rightArrow = new THREE.Mesh(arrowGeo, paylineMat);
  rightArrow.rotation.z = Math.PI;
  rightArrow.position.set(1.58, reelBayY, 0.96);
  machineGroup.add(rightArrow);

  // Subtle glowing ruby center payline brackets (on the dividers, never obscuring text)
  for (const divX of [-0.515, 0.515]) {
    const tick = new THREE.Mesh(
      new THREE.BoxGeometry(0.095, 0.024, 0.03),
      paylineMat
    );
    tick.position.set(divX, reelBayY, 0.955);
    machineGroup.add(tick);
  }

  // =========================================================================
  // 8. ARCHED TOP MARQUEE LIGHTBOX & 20 ANIMATED INCANDESCENT BULBS
  // =========================================================================
  const marqueeGroup = new THREE.Group();
  marqueeGroup.position.set(0, 1.24, -0.1);
  machineGroup.add(marqueeGroup);

  // Sculpted arched crown silhouette via ExtrudeGeometry
  const crownShape = new THREE.Shape();
  const cw = 1.9;
  const ch = 1.15;
  crownShape.moveTo(-cw, 0);
  crownShape.lineTo(-cw, ch * 0.62);
  crownShape.quadraticCurveTo(-cw, ch, -cw * 0.62, ch);
  crownShape.lineTo(cw * 0.62, ch);
  crownShape.quadraticCurveTo(cw, ch, cw, ch * 0.62);
  crownShape.lineTo(cw, 0);
  crownShape.closePath();

  const crownGeo = new THREE.ExtrudeGeometry(crownShape, {
    depth: 1.72,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.06,
    bevelSegments: 4,
  });
  crownGeo.translate(0, 0, -0.86);

  const crownMesh = new THREE.Mesh(crownGeo, crimsonEnamelMat);
  crownMesh.castShadow = true;
  crownMesh.receiveShadow = true;
  marqueeGroup.add(crownMesh);

  // Chrome horseshoe frame around marquee front
  const marqueeFrame = new THREE.Mesh(
    new THREE.BoxGeometry(3.26, 0.94, 0.14),
    chromeMat
  );
  marqueeFrame.position.set(0, 0.54, 0.9);
  marqueeGroup.add(marqueeFrame);

  // Backlit "SLOP MACHINE" glass sign
  const marqueeFaceMat = new THREE.MeshStandardMaterial({
    map: marqueeTex,
    emissive: new THREE.Color(0xffdfa3),
    emissiveMap: marqueeTex,
    emissiveIntensity: 0.9,
    roughness: 0.15,
    metalness: 0.05,
  });

  const marqueeFace = new THREE.Mesh(
    new THREE.PlaneGeometry(3.06, 0.8),
    marqueeFaceMat
  );
  marqueeFace.position.set(0, 0.54, 0.975);
  marqueeGroup.add(marqueeFace);

  // Small top vintage brass topper fin / crest
  const topCrest = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.1, 0.28),
    brassMat
  );
  topCrest.position.set(0, 1.24, 0.18);
  marqueeGroup.add(topCrest);

  // 20 Animated warm incandescent marquee bulbs around the sign perimeter
  const marqueeBulbs = [];
  const bulbPositions = [];
  // Top row (8 bulbs)
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    bulbPositions.push([-1.52 + t * 3.04, 1.03, 0.96]);
  }
  // Right edge (2 bulbs)
  bulbPositions.push([1.63, 0.72, 0.96]);
  bulbPositions.push([1.63, 0.36, 0.96]);
  // Bottom row (8 bulbs, right-to-left for continuous chase order!)
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    bulbPositions.push([1.52 - t * 3.04, 0.06, 0.96]);
  }
  // Left edge (2 bulbs, bottom-to-top)
  bulbPositions.push([-1.63, 0.36, 0.96]);
  bulbPositions.push([-1.63, 0.72, 0.96]);

  const bulbGeo = new THREE.SphereGeometry(0.048, 14, 12);
  const socketGeo = new THREE.CylinderGeometry(0.052, 0.058, 0.04, 14);
  socketGeo.rotateX(Math.PI / 2);

  for (let i = 0; i < bulbPositions.length; i++) {
    const [bx, by, bz] = bulbPositions[i];
    const socket = new THREE.Mesh(socketGeo, brassMat);
    socket.position.set(bx, by, bz - 0.01);
    marqueeGroup.add(socket);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfff5d6,
      emissive: new THREE.Color(0xffbd4a),
      emissiveIntensity: 1.3,
      roughness: 0.18,
      metalness: 0.0,
    });
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(bx, by, bz + 0.025);
    marqueeGroup.add(bulb);
    marqueeBulbs.push(bulbMat);
  }

  // =========================================================================
  // 9. HERO MECHANICAL LEVER ASSEMBLY (Right Flank)
  // =========================================================================
  const leverHousingGroup = new THREE.Group();
  leverHousingGroup.position.set(1.92, -0.22, 0.08);
  machineGroup.add(leverHousingGroup);

  // Heavy cast-chrome stepped mounting flange bolted to right flank
  const flangeOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.5, 0.12, 32),
    chromeMat
  );
  flangeOuter.rotation.z = -Math.PI / 2;
  flangeOuter.position.x = 0.05;
  flangeOuter.castShadow = true;
  leverHousingGroup.add(flangeOuter);

  // 6 visible brass hex bolts around mounting flange
  for (let b = 0; b < 6; b++) {
    const a = (b / 6) * Math.PI * 2 + Math.PI / 6;
    const bolt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.05, 6),
      brassMat
    );
    bolt.rotation.z = -Math.PI / 2;
    bolt.position.set(0.11, Math.sin(a) * 0.37, Math.cos(a) * 0.37);
    leverHousingGroup.add(bolt);
  }

  // Stepped brushed-steel ratchet drum housing
  const ratchetDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.36, 0.24, 32),
    brushedSteelMat
  );
  ratchetDrum.rotation.z = -Math.PI / 2;
  ratchetDrum.position.x = 0.2;
  ratchetDrum.castShadow = true;
  leverHousingGroup.add(ratchetDrum);

  // Brass collar accent ring on housing
  const housingRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.022, 12, 32),
    brassMat
  );
  housingRing.rotation.y = Math.PI / 2;
  housingRing.position.x = 0.28;
  leverHousingGroup.add(housingRing);

  // --- Pivoting Lever Arm Group ---
  // Positive rotation.x pulls the upright arm forward & downward toward the player!
  const leverPivot = new THREE.Group();
  leverPivot.position.set(0.3, 0, 0);
  leverHousingGroup.add(leverPivot);

  // Rotating horizontal hub axle
  const hubAxle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.32, 24),
    chromeMat
  );
  hubAxle.rotation.z = -Math.PI / 2;
  hubAxle.position.x = 0.12;
  leverPivot.add(hubAxle);

  // Chrome dome end cap on pivot hub
  const hubCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
    brassMat
  );
  hubCap.rotation.z = -Math.PI / 2;
  hubCap.position.x = 0.27;
  leverPivot.add(hubCap);

  // Sculpted S-curved solid chrome lever shaft
  const armCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.16, 0.0, 0.0),
    new THREE.Vector3(0.32, 0.22, -0.04),
    new THREE.Vector3(0.46, 0.72, -0.02),
    new THREE.Vector3(0.5, 1.38, 0.03),
    new THREE.Vector3(0.51, 1.78, 0.06),
  ]);
  const armGeo = new THREE.TubeGeometry(armCurve, 44, 0.078, 18, false);
  const armMesh = new THREE.Mesh(armGeo, chromeMat);
  armMesh.castShadow = true;
  armMesh.userData = { interactive: 'lever' };
  leverPivot.add(armMesh);

  // Stepped brass ferrule neck right under the handle ball
  const ferrule = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.09, 0.14, 24),
    brassMat
  );
  ferrule.position.set(0.51, 1.81, 0.06);
  ferrule.userData = { interactive: 'lever' };
  leverPivot.add(ferrule);

  // Glossy Crimson Bakelite Sphere Handle
  const knobMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.285, 40, 28),
    bakeliteKnobMat
  );
  knobMesh.position.set(0.51, 2.09, 0.06);
  knobMesh.castShadow = true;
  knobMesh.userData = { interactive: 'lever' };
  leverPivot.add(knobMesh);

  // Inset gold decorative crest ring around the equator/cap of knob
  const knobRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.283, 0.014, 12, 36),
    brassMat
  );
  knobRing.rotation.x = Math.PI / 2;
  knobRing.position.set(0.51, 2.09, 0.06);
  leverPivot.add(knobRing);

  // Soft feathered radial glow sprite around the lever handle (zero hard edge)
  const leverHaloMat = new THREE.SpriteMaterial({
    map: createSoftGlowTexture(),
    color: 0xff7b42,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const leverHalo = new THREE.Sprite(leverHaloMat);
  leverHalo.scale.set(1.22, 1.22, 1);
  leverHalo.position.set(0.51, 2.09, 0.02);
  leverPivot.add(leverHalo);

  // Warm localized PointLight attached to the lever handle so it visibly glows
  const leverGlowLight = new THREE.PointLight(0xff4a24, 4.5, 4.2, 1.8);
  leverGlowLight.position.set(0.51, 2.09, 0.34);
  leverPivot.add(leverGlowLight);

  // Generous invisible hitbox around knob + upper shaft for effortless mouse & touch grabbing
  const leverHitSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.52, 16, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  leverHitSphere.position.set(0.51, 2.04, 0.06);
  leverHitSphere.userData = { interactive: 'lever' };
  leverPivot.add(leverHitSphere);

  const leverHitShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.22, 1.75, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  leverHitShaft.position.set(0.45, 1.05, 0.02);
  leverHitShaft.userData = { interactive: 'lever' };
  leverPivot.add(leverHitShaft);

  // Interactive mesh list for raycasting
  const interactiveObjects = [
    knobMesh,
    armMesh,
    ferrule,
    leverHitSphere,
    leverHitShaft,
    ...holdButtons.flatMap((b) => [b.cap, b.hit]),
  ];

  // Helper to update a HOLD button visual state
  function setHoldState(reelIndex, active) {
    const btn = holdButtons[reelIndex];
    const reel = reels[reelIndex];
    btn.active = active;
    reel.held = active;
    btn.topMat.map = active ? btn.onTex : btn.offTex;
    btn.topMat.emissiveIntensity = active ? 0.95 : 0;
    btn.sideMat.emissive.setHex(active ? 0xaa5800 : 0x000000);
    btn.sideMat.emissiveIntensity = active ? 0.65 : 0;
    btn.topMat.needsUpdate = true;
  }

  function refreshStaticTextures() {
    const newMarquee = createMarqueeTexture();
    marqueeFaceMat.map.dispose();
    marqueeFaceMat.map = newMarquee;
    marqueeFaceMat.emissiveMap = newMarquee;
    marqueeFaceMat.needsUpdate = true;

    const newPlaque = createBrassPlaqueTexture();
    plaqueMat.map.dispose();
    plaqueMat.map = newPlaque;
    plaqueMat.needsUpdate = true;

    for (const btn of holdButtons) {
      btn.offTex.dispose();
      btn.onTex.dispose();
      btn.offTex = createHoldCapTexture(btn.reelIndex, false);
      btn.onTex = createHoldCapTexture(btn.reelIndex, true);
      btn.topMat.map = btn.active ? btn.onTex : btn.offTex;
      btn.topMat.emissiveMap = btn.onTex;
      btn.topMat.needsUpdate = true;
    }
  }

  return {
    root,
    machineGroup,
    reels,
    leverPivot,
    knobMesh,
    bakeliteKnobMat,
    leverHaloMat,
    leverHalo,
    leverGlowLight,
    holdButtons,
    marqueeBulbs,
    marqueeFaceMat,
    paylineMat,
    interactiveObjects,
    setHoldState,
    refreshStaticTextures,
  };
}
