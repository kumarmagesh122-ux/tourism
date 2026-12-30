import * as THREE from 'three';

function createLocomotiveTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 512;
  const ctx = c.getContext('2d');

  if (ctx) {
    // Iconic WAP-7 Steel-Cream upper + Crimson-Red lower + Indian tricolor sash
    const upperGrad = ctx.createLinearGradient(0, 0, 0, 260);
    upperGrad.addColorStop(0, '#f8fafc');
    upperGrad.addColorStop(1, '#e6edf5');
    ctx.fillStyle = upperGrad;
    ctx.fillRect(0, 0, 2048, 250);

    // Crimson Indian Railways lower body
    const redGrad = ctx.createLinearGradient(0, 250, 0, 512);
    redGrad.addColorStop(0, '#b91c1c');
    redGrad.addColorStop(0.65, '#991b1b');
    redGrad.addColorStop(1, '#450a0a');
    ctx.fillStyle = redGrad;
    ctx.fillRect(0, 250, 2048, 262);

    // Saffron + White + Emerald waist stripe
    ctx.fillStyle = '#ff7722';
    ctx.fillRect(0, 232, 2048, 12);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 244, 2048, 8);
    ctx.fillStyle = '#138808';
    ctx.fillRect(0, 252, 2048, 10);

    // Dark grey under-sill
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 445, 2048, 67);

    // Cab side windows (front and rear cabs)
    [180, 1730].forEach((wx) => {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(wx, 92, 130, 88, 10);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.globalAlpha = 0.25;
      ctx.fillRect(wx + 12, 102, 106, 22);
      ctx.globalAlpha = 1;
    });

    // Metallic machine-room cooling louvers
    for (let lx = 430; lx < 1560; lx += 140) {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(lx, 104, 96, 86);
      ctx.fillStyle = '#64748b';
      for (let sy = 112; sy < 184; sy += 9) {
        ctx.fillRect(lx + 6, sy, 84, 4);
      }
    }

    // Crew doors
    [340, 1620].forEach((dx) => {
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
      ctx.lineWidth = 4;
      ctx.strokeRect(dx, 92, 66, 330);
    });

    // Crisp Indian Railways badge & WAP-7 stencil
    ctx.fillStyle = '#0f172a';
    ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('INDIAN RAILWAYS', 790, 214);

    ctx.fillStyle = '#fde68a';
    ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('WAP-7  •  30378', 880, 326);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createLhbCoachTexture(coachCode: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 512;
  const ctx = c.getContext('2d');

  if (ctx) {
    // Classic LHB Executive Crimson-Red & Brushed Silver-Grey metallic livery
    const topSilver = ctx.createLinearGradient(0, 0, 0, 120);
    topSilver.addColorStop(0, '#e2e8f0');
    topSilver.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = topSilver;
    ctx.fillRect(0, 0, 2048, 120);

    const crimson = ctx.createLinearGradient(0, 120, 0, 445);
    crimson.addColorStop(0, '#b91c1c');
    crimson.addColorStop(0.55, '#991b1b');
    crimson.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = crimson;
    ctx.fillRect(0, 120, 2048, 325);

    // Metallic silver window band
    ctx.fillStyle = '#dbe4ee';
    ctx.fillRect(0, 132, 2048, 146);

    // Golden-yellow accent pinstripe below windows
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 282, 2048, 12);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 445, 2048, 67);

    // Passenger doors at both ends
    [48, 1928].forEach((dx) => {
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(dx, 92, 72, 345);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.5)';
      ctx.lineWidth = 4;
      ctx.strokeRect(dx, 92, 72, 345);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(dx + 18, 140, 36, 72, 6);
      ctx.fill();
    });

    // Panoramic tinted AC coach windows with warm interior golden glow
    for (let i = 0; i < 11; i++) {
      const wx = 175 + i * 156;
      const isEmergency = i === 3 || i === 7;
      ctx.fillStyle = isEmergency ? '#dc2626' : '#334155';
      ctx.beginPath();
      ctx.roundRect(wx - 4, 148, 124, 108, 10);
      ctx.fill();

      ctx.fillStyle = '#0b1728';
      ctx.beginPath();
      ctx.roundRect(wx, 152, 116, 100, 8);
      ctx.fill();

      // Warm interior passenger light gradient
      const inner = ctx.createLinearGradient(wx, 152, wx, 252);
      inner.addColorStop(0, 'rgba(254, 243, 199, 0.48)');
      inner.addColorStop(0.55, 'rgba(253, 224, 71, 0.22)');
      inner.addColorStop(1, 'rgba(15, 23, 42, 0.85)');
      ctx.fillStyle = inner;
      ctx.beginPath();
      ctx.roundRect(wx + 3, 155, 110, 94, 6);
      ctx.fill();

      // Window reflection highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(wx + 10, 160, 38, 14);
    }

    // Coach number & crest
    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`INDIAN RAILWAYS   •   ${coachCode}`, 760, 355);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export interface IndianTrainBuildResult {
  trackGroup: THREE.Group;
  trainGroup: THREE.Group;
  wheels: THREE.Object3D[];
  headlightFlares: THREE.SpriteMaterial[];
  trainLength: number;
  railTopY: number;
  dispose: () => void;
}

export function buildIndianTrainAndTrack(flareTex: THREE.Texture): IndianTrainBuildResult {
  const disposables: { dispose: () => void }[] = [];
  const trackGroup = new THREE.Group();
  const trainGroup = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const headlightFlares: THREE.SpriteMaterial[] = [];

  // ---------------------------------------------------------
  // 1. REALISTIC INDIAN RAILWAY TRACK CORRIDOR (Viaduct + Rails + Sleepers + OHE)
  // ---------------------------------------------------------
  const trackWidth = 38;
  const railTopY = 0.085;

  // Crushed stone ballast / concrete viaduct deck
  const ballastMat = new THREE.MeshStandardMaterial({
    color: 0x333c48,
    roughness: 0.92,
    metalness: 0.08,
  });
  const ballast = new THREE.Mesh(new THREE.BoxGeometry(trackWidth, 0.11, 0.92), ballastMat);
  ballast.position.y = -0.02;
  trackGroup.add(ballast);

  // Slim masonry edge parapet
  const parapetMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.85,
    metalness: 0.12,
  });
  const parapet = new THREE.Mesh(new THREE.BoxGeometry(trackWidth, 0.09, 0.07), parapetMat);
  parapet.position.set(0, 0.015, 0.44);
  trackGroup.add(parapet);

  // Instanced concrete sleepers (single draw call)
  const sleeperCount = 135;
  const sleeperGeo = new THREE.BoxGeometry(0.09, 0.036, 0.62);
  const sleeperMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.88,
    metalness: 0.08,
  });
  const sleepers = new THREE.InstancedMesh(sleeperGeo, sleeperMat, sleeperCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < sleeperCount; i++) {
    dummy.position.set(-trackWidth * 0.5 + (i / (sleeperCount - 1)) * trackWidth, 0.042, 0);
    dummy.updateMatrix();
    sleepers.setMatrixAt(i, dummy.matrix);
  }
  sleepers.instanceMatrix.needsUpdate = true;
  trackGroup.add(sleepers);

  // Twin polished steel rails catching golden-hour specular sheen
  const railMat = new THREE.MeshStandardMaterial({
    color: 0xdbe5ef,
    metalness: 0.92,
    roughness: 0.22,
  });
  const railGeo = new THREE.BoxGeometry(trackWidth, 0.032, 0.03);
  [-0.17, 0.17].forEach((rz) => {
    const rail = new THREE.Mesh(railGeo, railMat);
    rail.position.set(0, 0.068, rz);
    trackGroup.add(rail);
  });

  // Slim Overhead Electrification (OHE) masts + copper contact wire
  const mastMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.75,
    roughness: 0.35,
  });
  const mastGeo = new THREE.BoxGeometry(0.045, 0.98, 0.045);
  const armGeo = new THREE.BoxGeometry(0.03, 0.03, 0.44);
  for (let mx = -14; mx <= 14; mx += 3.5) {
    const mast = new THREE.Mesh(mastGeo, mastMat);
    mast.position.set(mx, 0.51, -0.38);
    trackGroup.add(mast);

    const arm = new THREE.Mesh(armGeo, mastMat);
    arm.position.set(mx, 0.93, -0.18);
    trackGroup.add(arm);
  }
  const catenaryMat = new THREE.MeshStandardMaterial({
    color: 0xd9a05b,
    metalness: 0.85,
    roughness: 0.3,
  });
  const catenaryWire = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, trackWidth, 6), catenaryMat);
  catenaryWire.rotation.z = Math.PI * 0.5;
  catenaryWire.position.set(0, 0.89, 0);
  trackGroup.add(catenaryWire);

  // ---------------------------------------------------------
  // 2. SHARED WHEEL & BOGIE HELPER
  // ---------------------------------------------------------
  const wheelRimMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.88,
    roughness: 0.28,
  });
  const wheelDarkMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.65,
    roughness: 0.45,
  });
  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x18202c,
    metalness: 0.55,
    roughness: 0.55,
  });
  const steelRoofMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbe4ee,
    metalness: 0.68,
    roughness: 0.28,
    clearcoat: 0.5,
  });

  const addBogie = (parent: THREE.Group, xPos: number, axles: number) => {
    const bogie = new THREE.Group();
    bogie.position.set(xPos, 0.06, 0);

    const frameW = axles === 3 ? 0.58 : 0.42;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(frameW, 0.075, 0.4), chassisMat);
    frame.position.y = 0.04;
    bogie.add(frame);

    const span = frameW * 0.72;
    for (let i = 0; i < axles; i++) {
      const ax = axles === 1 ? 0 : -span * 0.5 + (i / (axles - 1)) * span;
      const wheelPair = new THREE.Group();
      wheelPair.position.set(ax, 0.005, 0);

      [-0.17, 0.17].forEach((wz) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.032, 16), wheelRimMat);
        w.rotation.x = Math.PI * 0.5;
        w.position.z = wz;
        wheelPair.add(w);

        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.038, 12), wheelDarkMat);
        hub.rotation.x = Math.PI * 0.5;
        hub.position.z = wz;
        wheelPair.add(hub);
      });

      bogie.add(wheelPair);
      wheels.push(wheelPair);
    }

    parent.add(bogie);
  };

  // ---------------------------------------------------------
  // 3. WAP-7 INDIAN RAILWAYS ELECTRIC LOCOMOTIVE (Front: +X)
  // ---------------------------------------------------------
  const locoGroup = new THREE.Group();
  const locoTex = createLocomotiveTexture();
  disposables.push(locoTex);

  const locoSideMat = new THREE.MeshPhysicalMaterial({
    map: locoTex,
    metalness: 0.35,
    roughness: 0.32,
    clearcoat: 0.7,
    clearcoatRoughness: 0.18,
  });
  const locoRedMat = new THREE.MeshPhysicalMaterial({
    color: 0xa91d1d,
    metalness: 0.32,
    roughness: 0.3,
    clearcoat: 0.72,
  });
  const locoCreamMat = new THREE.MeshPhysicalMaterial({
    color: 0xf1f5f9,
    metalness: 0.28,
    roughness: 0.28,
    clearcoat: 0.7,
  });
  const darkGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1524,
    metalness: 0.2,
    roughness: 0.06,
    clearcoat: 1,
    reflectivity: 1,
  });

  // Sculpted WAP-7 side silhouette with sloped aerodynamic cab noses
  const locoLen = 2.45;
  const locoShape = new THREE.Shape();
  const halfL = locoLen * 0.5;
  locoShape.moveTo(-halfL, 0.11);
  locoShape.lineTo(halfL, 0.11);
  locoShape.lineTo(halfL, 0.3);
  locoShape.lineTo(halfL - 0.16, 0.58);
  locoShape.lineTo(halfL - 0.26, 0.62);
  locoShape.lineTo(-halfL + 0.26, 0.62);
  locoShape.lineTo(-halfL + 0.16, 0.58);
  locoShape.lineTo(-halfL, 0.3);
  locoShape.closePath();

  const locoBodyGeo = new THREE.ExtrudeGeometry(locoShape, {
    depth: 0.44,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  locoBodyGeo.center();
  const locoCore = new THREE.Mesh(locoBodyGeo, locoRedMat);
  locoCore.position.y = 0.365;
  locoGroup.add(locoCore);

  // Side livery plates mapped cleanly on front (+Z) and back (-Z) faces
  const sidePlateGeo = new THREE.PlaneGeometry(locoLen - 0.34, 0.49);
  const sideFront = new THREE.Mesh(sidePlateGeo, locoSideMat);
  sideFront.position.set(0, 0.355, 0.246);
  locoGroup.add(sideFront);

  const sideBack = new THREE.Mesh(sidePlateGeo, locoSideMat);
  sideBack.rotation.y = Math.PI;
  sideBack.position.set(0, 0.355, -0.246);
  locoGroup.add(sideBack);

  // Cream upper nose cowl & slanted windshields on front (+X)
  const noseUpper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.43), locoCreamMat);
  noseUpper.position.set(halfL - 0.18, 0.44, 0);
  noseUpper.rotation.z = 0.42;
  locoGroup.add(noseUpper);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.15, 0.36), darkGlassMat);
  windshield.position.set(halfL - 0.12, 0.47, 0);
  windshield.rotation.z = 0.42;
  locoGroup.add(windshield);

  // Saffron-orange cowcatcher railguard & buffers at front nose
  const cowcatcher = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.1, 0.46),
    new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.35, roughness: 0.45 })
  );
  cowcatcher.position.set(halfL + 0.03, 0.14, 0);
  locoGroup.add(cowcatcher);

  // High-intensity LED headlight + glowing warm flare sprite at nose
  const headLens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, 0.04, 14),
    new THREE.MeshBasicMaterial({ color: 0xfff8dc })
  );
  headLens.rotation.z = Math.PI * 0.5;
  headLens.position.set(halfL - 0.04, 0.31, 0);
  locoGroup.add(headLens);

  const headFlareMat = new THREE.SpriteMaterial({
    map: flareTex,
    color: 0xffe4a0,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const headFlare = new THREE.Sprite(headFlareMat);
  headFlare.scale.set(0.65, 0.42, 1);
  headFlare.position.set(halfL + 0.06, 0.31, 0);
  locoGroup.add(headFlare);
  headlightFlares.push(headFlareMat);

  // Roof dynamic brake unit + raised Indian Railways red diamond Pantograph reaching OHE wire
  const roofUnit = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.055, 0.32), steelRoofMat);
  roofUnit.position.set(0, 0.65, 0);
  locoGroup.add(roofUnit);

  const pantoMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.65, roughness: 0.32 });
  const buildPantograph = (px: number, raised: boolean) => {
    const pg = new THREE.Group();
    pg.position.set(px, 0.67, 0);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.24), chassisMat);
    pg.add(base);

    const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.018), pantoMat);
    lowerArm.rotation.z = raised ? 0.55 : 0.12;
    lowerArm.position.set(-0.04, raised ? 0.08 : 0.025, 0);
    pg.add(lowerArm);

    const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.016, 0.016), pantoMat);
    upperArm.rotation.z = raised ? -0.52 : -0.1;
    upperArm.position.set(-0.04, raised ? 0.165 : 0.045, 0);
    pg.add(upperArm);

    const collector = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.014, 0.26), wheelRimMat);
    collector.position.set(0.03, raised ? 0.215 : 0.06, 0);
    pg.add(collector);

    locoGroup.add(pg);
  };
  buildPantograph(0.65, true);
  buildPantograph(-0.65, false);

  addBogie(locoGroup, 0.68, 3);
  addBogie(locoGroup, -0.68, 3);

  // Position locomotive at the front (+X) of the train consist
  locoGroup.position.set(0, 0, 0);
  trainGroup.add(locoGroup);

  // ---------------------------------------------------------
  // 4. 3 COUPLED LHB PASSENGER COACHES (Trailing along -X)
  // ---------------------------------------------------------
  const coachLen = 2.68;
  const coachCodes = ['B1', 'A1', 'E1'];
  const vestibuleMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.85,
    metalness: 0.15,
  });
  const roofAcMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.55,
    roughness: 0.35,
  });

  let cursorX = -locoLen * 0.5 - 0.11;

  coachCodes.forEach((code) => {
    // Flexible gangway vestibule between units
    const vestibule = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.42, 0.32), vestibuleMat);
    vestibule.position.set(cursorX, 0.35, 0);
    trainGroup.add(vestibule);

    const coachCenterX = cursorX - 0.08 - coachLen * 0.5;
    const coachGroup = new THREE.Group();
    coachGroup.position.set(coachCenterX, 0, 0);

    const coachTex = createLhbCoachTexture(code);
    disposables.push(coachTex);

    const sideMat = new THREE.MeshPhysicalMaterial({
      map: coachTex,
      metalness: 0.38,
      roughness: 0.28,
      clearcoat: 0.75,
      clearcoatRoughness: 0.15,
    });

    const coachShell = new THREE.Mesh(new THREE.BoxGeometry(coachLen, 0.5, 0.45), locoRedMat);
    coachShell.position.y = 0.36;
    coachGroup.add(coachShell);

    const cSideF = new THREE.Mesh(new THREE.PlaneGeometry(coachLen, 0.5), sideMat);
    cSideF.position.set(0, 0.36, 0.228);
    coachGroup.add(cSideF);

    const cSideB = new THREE.Mesh(new THREE.PlaneGeometry(coachLen, 0.5), sideMat);
    cSideB.rotation.y = Math.PI;
    cSideB.position.set(0, 0.36, -0.228);
    coachGroup.add(cSideB);

    // Corrugated silver LHB roof + twin AC pods
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.228, 0.228, coachLen, 12, 1, false, 0, Math.PI), steelRoofMat);
    roof.rotation.z = Math.PI * 0.5;
    roof.rotation.x = -Math.PI * 0.5;
    roof.scale.set(1, 1, 0.28);
    roof.position.y = 0.6;
    coachGroup.add(roof);

    [-0.78, 0.78].forEach((acx) => {
      const ac = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.055, 0.3), roofAcMat);
      ac.position.set(acx, 0.645, 0);
      coachGroup.add(ac);
    });

    // Underframe battery & brake box
    const underBox = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.085, 0.34), chassisMat);
    underBox.position.y = 0.08;
    coachGroup.add(underBox);

    addBogie(coachGroup, 0.88, 2);
    addBogie(coachGroup, -0.88, 2);

    trainGroup.add(coachGroup);
    cursorX = coachCenterX - coachLen * 0.5 - 0.1;
  });

  const trainLength = locoLen * 0.5 - cursorX;

  return {
    trackGroup,
    trainGroup,
    wheels,
    headlightFlares,
    trainLength,
    railTopY,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
      trainGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          mats.forEach((mat) => mat?.dispose?.());
        }
      });
      trackGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          mats.forEach((mat) => mat?.dispose?.());
        }
      });
      headlightFlares.forEach((m) => m.dispose());
    },
  };
}
