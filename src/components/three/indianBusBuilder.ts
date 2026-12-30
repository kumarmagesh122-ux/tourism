import * as THREE from 'three';

function createIndianBusLiveryTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 512;
  const ctx = c.getContext('2d');

  if (ctx) {
    // Premium Indian luxury coach palette: Pearl Ivory + Deep Teal + Saffron Orange wave
    const bodyGrad = ctx.createLinearGradient(0, 0, 0, 512);
    bodyGrad.addColorStop(0, '#ffffff');
    bodyGrad.addColorStop(0.55, '#f1f5f9');
    bodyGrad.addColorStop(1, '#dbe4ee');
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(0, 0, 2048, 512);

    // Lower deep ocean teal skirt & sweeping saffron wave
    ctx.fillStyle = '#063b47';
    ctx.fillRect(0, 325, 2048, 187);

    ctx.fillStyle = '#ff6b2b';
    ctx.beginPath();
    ctx.moveTo(0, 310);
    ctx.bezierCurveTo(540, 275, 1180, 365, 2048, 285);
    ctx.lineTo(2048, 342);
    ctx.bezierCurveTo(1180, 398, 540, 312, 0, 348);
    ctx.closePath();
    ctx.fill();

    // Accent gold trim line
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(0, 280, 2048, 7);

    // Continuous panoramic dark-tinted luxury passenger glass band
    ctx.fillStyle = '#091526';
    ctx.beginPath();
    ctx.roundRect(145, 72, 1740, 185, 24);
    ctx.fill();

    // Warm interior cabin glow behind windows & subtle vertical window mullions
    const cabinGlow = ctx.createLinearGradient(0, 72, 0, 257);
    cabinGlow.addColorStop(0, 'rgba(148, 163, 184, 0.25)');
    cabinGlow.addColorStop(0.5, 'rgba(253, 230, 138, 0.34)');
    cabinGlow.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
    ctx.fillStyle = cabinGlow;
    ctx.beginPath();
    ctx.roundRect(152, 80, 1726, 170, 20);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    for (let px = 420; px < 1850; px += 225) {
      ctx.fillRect(px, 72, 12, 185);
    }

    // Specular sky reflection diagonal sheen across windows
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    for (let sx = 240; sx < 1760; sx += 380) {
      ctx.beginPath();
      ctx.moveTo(sx, 80);
      ctx.lineTo(sx + 95, 80);
      ctx.lineTo(sx + 40, 250);
      ctx.lineTo(sx - 55, 250);
      ctx.closePath();
      ctx.fill();
    }

    // Passenger boarding door panel near front right
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
    ctx.lineWidth = 5;
    ctx.strokeRect(1660, 78, 135, 365);

    // Lower luggage compartment seams
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 3;
    for (let bx = 380; bx <= 1380; bx += 250) {
      ctx.strokeRect(bx, 342, 236, 118);
    }

    // Crisp WHERETO INDIA EXPRESS coach typography
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('WHERETO  •  BHARAT VOLVO 9600', 540, 415);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export interface IndianBusBuildResult {
  roadGroup: THREE.Group;
  busGroup: THREE.Group;
  wheels: THREE.Object3D[];
  headlightFlares: THREE.SpriteMaterial[];
  busLength: number;
  roadTopY: number;
  dispose: () => void;
}

export function buildIndianBusAndRoad(flareTex: THREE.Texture): IndianBusBuildResult {
  const disposables: { dispose: () => void }[] = [];
  const roadGroup = new THREE.Group();
  const busGroup = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const headlightFlares: THREE.SpriteMaterial[] = [];

  // ---------------------------------------------------------
  // 1. INDIAN MULTI-LANE HIGHWAY ROAD CORRIDOR
  // ---------------------------------------------------------
  const roadWidth = 38;
  const roadTopY = 0.03;

  const asphaltMat = new THREE.MeshStandardMaterial({
    color: 0x1e2530,
    roughness: 0.78,
    metalness: 0.14,
  });
  const asphalt = new THREE.Mesh(new THREE.BoxGeometry(roadWidth, 0.06, 1.35), asphaltMat);
  asphalt.position.y = 0;
  roadGroup.add(asphalt);

  // Subtle metallic highway W-beam guardrail behind the travel lane
  const railMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.82,
    roughness: 0.3,
  });
  const guardBeam = new THREE.Mesh(new THREE.BoxGeometry(roadWidth, 0.045, 0.035), railMat);
  guardBeam.position.set(0, 0.15, -0.58);
  roadGroup.add(guardBeam);

  // Instanced highway posts (1 draw call)
  const postCount = 34;
  const postGeo = new THREE.BoxGeometry(0.035, 0.18, 0.035);
  const posts = new THREE.InstancedMesh(postGeo, railMat, postCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < postCount; i++) {
    dummy.position.set(-roadWidth * 0.5 + (i / (postCount - 1)) * roadWidth, 0.09, -0.59);
    dummy.updateMatrix();
    posts.setMatrixAt(i, dummy.matrix);
  }
  posts.instanceMatrix.needsUpdate = true;
  roadGroup.add(posts);

  // Dashed white lane divider & subtle saffron edge strip
  const dashCount = 38;
  const dashGeo = new THREE.BoxGeometry(0.45, 0.008, 0.035);
  const dashMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.5,
  });
  const dashes = new THREE.InstancedMesh(dashGeo, dashMat, dashCount);
  for (let i = 0; i < dashCount; i++) {
    dummy.position.set(-roadWidth * 0.5 + (i / (dashCount - 1)) * roadWidth, 0.032, 0.16);
    dummy.updateMatrix();
    dashes.setMatrixAt(i, dummy.matrix);
  }
  dashes.instanceMatrix.needsUpdate = true;
  roadGroup.add(dashes);

  const edgeLine = new THREE.Mesh(
    new THREE.BoxGeometry(roadWidth, 0.008, 0.025),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 })
  );
  edgeLine.position.set(0, 0.032, -0.45);
  roadGroup.add(edgeLine);

  // ---------------------------------------------------------
  // 2. INDIAN MULTI-AXLE LUXURY TOURING COACH (Front: +X)
  // ---------------------------------------------------------
  const busLen = 2.62;
  const busTex = createIndianBusLiveryTexture();
  disposables.push(busTex);

  const bodyPaintMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    metalness: 0.25,
    roughness: 0.24,
    clearcoat: 0.88,
    clearcoatRoughness: 0.1,
  });
  const sideLiveryMat = new THREE.MeshPhysicalMaterial({
    map: busTex,
    metalness: 0.28,
    roughness: 0.24,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
  });
  const tealSkirtMat = new THREE.MeshPhysicalMaterial({
    color: 0x063b47,
    metalness: 0.32,
    roughness: 0.3,
    clearcoat: 0.72,
  });
  const frontGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x081322,
    metalness: 0.2,
    roughness: 0.05,
    clearcoat: 1,
    reflectivity: 1,
  });

  // Sculpted luxury touring coach silhouette with aerodynamic raked nose (+X)
  const busShape = new THREE.Shape();
  const hL = busLen * 0.5;
  busShape.moveTo(-hL, 0.11);
  busShape.lineTo(hL - 0.02, 0.11);
  busShape.quadraticCurveTo(hL + 0.05, 0.24, hL - 0.04, 0.65);
  busShape.quadraticCurveTo(hL - 0.1, 0.74, hL - 0.24, 0.74);
  busShape.lineTo(-hL + 0.06, 0.74);
  busShape.quadraticCurveTo(-hL, 0.73, -hL, 0.65);
  busShape.closePath();

  const busBodyGeo = new THREE.ExtrudeGeometry(busShape, {
    depth: 0.5,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.022,
    bevelSegments: 3,
  });
  busBodyGeo.center();
  const busBody = new THREE.Mesh(busBodyGeo, bodyPaintMat);
  busBody.position.y = 0.43;
  busGroup.add(busBody);

  // Side livery panels (+Z front side facing camera & -Z far side)
  const sideGeo = new THREE.PlaneGeometry(busLen - 0.06, 0.61);
  const sideFront = new THREE.Mesh(sideGeo, sideLiveryMat);
  sideFront.position.set(0, 0.42, 0.278);
  busGroup.add(sideFront);

  const sideBack = new THREE.Mesh(sideGeo, sideLiveryMat);
  sideBack.rotation.y = Math.PI;
  sideBack.position.set(0, 0.42, -0.278);
  busGroup.add(sideBack);

  // Panoramic curved front windshield + saffron-lit destination strip
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.46), frontGlassMat);
  windshield.position.set(hL - 0.01, 0.5, 0);
  windshield.rotation.z = 0.14;
  busGroup.add(windshield);

  const destDisplay = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, 0.045, 0.34),
    new THREE.MeshBasicMaterial({ color: 0xffb347 })
  );
  destDisplay.position.set(hL + 0.005, 0.64, 0);
  busGroup.add(destDisplay);

  // Lower front bumper + chrome grille
  const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 0.51), tealSkirtMat);
  frontBumper.position.set(hL + 0.005, 0.2, 0);
  busGroup.add(frontBumper);

  const grille = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 0.075, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.3 })
  );
  grille.position.set(hL + 0.045, 0.2, 0);
  busGroup.add(grille);

  // Twin bright LED headlights + volumetric warm glow flares
  [-0.18, 0.18].forEach((lz) => {
    const lamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.045, 0.075),
      new THREE.MeshBasicMaterial({ color: 0xfff8dc })
    );
    lamp.position.set(hL + 0.045, 0.2, lz);
    busGroup.add(lamp);

    const flareMat = new THREE.SpriteMaterial({
      map: flareTex,
      color: 0xffefc2,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const flare = new THREE.Sprite(flareMat);
    flare.scale.set(0.55, 0.34, 1);
    flare.position.set(hL + 0.09, 0.2, lz);
    busGroup.add(flare);
    headlightFlares.push(flareMat);
  });

  // Amber front clearance lights above windshield
  [-0.18, 0.18].forEach((az) => {
    const amber = new THREE.Mesh(
      new THREE.SphereGeometry(0.014, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff8c00 })
    );
    amber.position.set(hL - 0.05, 0.74, az);
    busGroup.add(amber);
  });

  // Iconic long-arm touring coach side-view mirrors
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.9,
    roughness: 0.18,
  });
  [-0.28, 0.28].forEach((mz) => {
    const sign = Math.sign(mz);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.018, 0.06), chromeMat);
    arm.position.set(hL + 0.06, 0.56, mz + sign * 0.025);
    busGroup.add(arm);

    const mirrorPod = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.11, 0.045), tealSkirtMat);
    mirrorPod.position.set(hL + 0.11, 0.52, mz + sign * 0.05);
    busGroup.add(mirrorPod);
  });

  // Streamlined rooftop climate control AC unit
  const acUnit = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.065, 0.36), bodyPaintMat);
  acUnit.position.set(-0.08, 0.785, 0);
  busGroup.add(acUnit);

  // ---------------------------------------------------------
  // 3. 3-AXLE ALLOY WHEELS & RADIAL TIRES (Front Steer + Rear Tandem)
  // ---------------------------------------------------------
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x11161f,
    roughness: 0.85,
    metalness: 0.08,
  });
  const alloyMat = new THREE.MeshStandardMaterial({
    color: 0xdbe4ee,
    metalness: 0.92,
    roughness: 0.2,
  });

  const axleXs = [0.8, -0.58, -0.92];
  axleXs.forEach((ax) => {
    const axleGroup = new THREE.Group();
    axleGroup.position.set(ax, 0.125, 0);

    [-0.23, 0.23].forEach((wz) => {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 0.065, 20), tireMat);
      tire.rotation.x = Math.PI * 0.5;
      tire.position.z = wz;
      axleGroup.add(tire);

      const alloy = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.07, 16), alloyMat);
      alloy.rotation.x = Math.PI * 0.5;
      alloy.position.z = wz;
      axleGroup.add(alloy);
    });

    busGroup.add(axleGroup);
    wheels.push(axleGroup);
  });

  return {
    roadGroup,
    busGroup,
    wheels,
    headlightFlares,
    busLength: busLen,
    roadTopY,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
      busGroup.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry?.dispose();
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          mats.forEach((mat) => mat?.dispose?.());
        }
      });
      roadGroup.traverse((obj) => {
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
