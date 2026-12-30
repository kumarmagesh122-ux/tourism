import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { applyStudioEnvironment } from './studioEnv';
import { buildIndianTrainAndTrack } from './indianTrainBuilder';
import { buildIndianBusAndRoad } from './indianBusBuilder';

interface HeroAirplaneSceneProps {
  triggerRef: React.RefObject<HTMLElement | null>;
}

function createLiveryTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Glossy metallic pearl-white commercial body
    const baseGrad = ctx.createLinearGradient(0, 0, 0, 1024);
    baseGrad.addColorStop(0, '#ffffff');
    baseGrad.addColorStop(0.58, '#f5f8fc');
    baseGrad.addColorStop(1, '#dce5f0');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, 2048, 1024);

    // Subtle navy lower belly & clean cheatline accent
    ctx.fillStyle = '#0f2b4d';
    ctx.fillRect(0, 725, 2048, 299);
    ctx.fillStyle = '#1e40af';
    ctx.fillRect(0, 712, 2048, 13);

    // Crisp passenger cabin windows along both sides
    for (let x = 420; x < 1680; x += 32) {
      ctx.fillStyle = '#0b1728';
      ctx.beginPath();
      ctx.roundRect(x - 1, 444, 15, 24, 5);
      ctx.roundRect(x - 1, 228, 15, 24, 5);
      ctx.fill();

      ctx.fillStyle = '#ffe6b3';
      ctx.beginPath();
      ctx.roundRect(x + 1, 447, 11, 18, 4);
      ctx.roundRect(x + 1, 231, 11, 18, 4);
      ctx.fill();
    }

    // Subtle door seams & WHERETO brand mark
    ctx.strokeStyle = 'rgba(15, 43, 77, 0.28)';
    ctx.lineWidth = 3;
    [380, 1020, 1700].forEach((dx) => {
      ctx.strokeRect(dx, 424, 34, 96);
      ctx.strokeRect(dx, 182, 34, 96);
    });

    ctx.fillStyle = '#0f2b4d';
    ctx.font = '700 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('WHERETO', 515, 396);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createSpinnerSpiralTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, 256, 256);
    // Iconic turbofan spiral swirl
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 3.2; a += 0.12) {
      const r = 10 + a * 10;
      const x = 128 + Math.cos(a) * r;
      const y = 128 + Math.sin(a) * r;
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFlareTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 2, 128, 128, 126);
    g.addColorStop(0, 'rgba(255, 252, 235, 1)');
    g.addColorStop(0.18, 'rgba(255, 230, 170, 0.85)');
    g.addColorStop(0.45, 'rgba(255, 196, 110, 0.25)');
    g.addColorStop(1, 'rgba(255, 196, 110, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCloudTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    g.addColorStop(0, 'rgba(255, 248, 238, 0.62)');
    g.addColorStop(0.45, 'rgba(255, 228, 198, 0.28)');
    g.addColorStop(1, 'rgba(255, 220, 185, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGroundShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(128, 32, 6, 128, 32, 120);
    g.addColorStop(0, 'rgba(6, 12, 22, 0.72)');
    g.addColorStop(0.65, 'rgba(6, 12, 22, 0.34)');
    g.addColorStop(1, 'rgba(6, 12, 22, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function HeroAirplaneScene({ triggerRef }: HeroAirplaneSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const triggerEl = triggerRef.current;
    if (!canvas || !triggerEl) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      canvas.clientWidth / Math.max(canvas.clientHeight, 1),
      0.1,
      150
    );
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const disposeEnv = applyStudioEnvironment(renderer, scene, 'sunset');

    // Warm Golden-Hour + Sky Environmental Lighting
    scene.add(new THREE.AmbientLight(0xfff1dc, 0.72));

    const sunsetSun = new THREE.DirectionalLight(0xffbd6b, 2.55);
    sunsetSun.position.set(8, 5, 6);
    sunsetSun.castShadow = true;
    sunsetSun.shadow.mapSize.set(1024, 1024);
    scene.add(sunsetSun);

    const skyFill = new THREE.DirectionalLight(0x7cc8ff, 1.1);
    skyFill.position.set(-7, 7, 5);
    scene.add(skyFill);

    const bellyWarmBounce = new THREE.DirectionalLight(0xffe0b2, 0.9);
    bellyWarmBounce.position.set(0, -6, 5);
    scene.add(bellyWarmBounce);

    // Master Aircraft Group (+X = nose forward, +Y = dorsal up, +Z = starboard wing)
    const plane = new THREE.Group();
    scene.add(plane);

    // PBR Materials
    const livTex = createLiveryTexture();
    const spiralTex = createSpinnerSpiralTexture();
    const flareTex = createFlareTexture();
    const cloudTex = createCloudTexture();

    const fuselageMat = new THREE.MeshPhysicalMaterial({
      map: livTex,
      roughness: 0.13,
      metalness: 0.3,
      clearcoat: 0.96,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.45,
      transparent: true,
      opacity: 1,
    });

    const wingMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f5f9,
      roughness: 0.17,
      metalness: 0.45,
      clearcoat: 0.88,
      envMapIntensity: 1.35,
      transparent: true,
      opacity: 1,
    });

    const navyMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f2b4d,
      roughness: 0.2,
      metalness: 0.25,
      clearcoat: 0.9,
      transparent: true,
      opacity: 1,
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.94,
      roughness: 0.12,
      transparent: true,
      opacity: 1,
    });

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.28,
      transparent: true,
      opacity: 1,
    });

    const cockpitGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x071324,
      roughness: 0.03,
      metalness: 0.24,
      clearcoat: 1.0,
      envMapIntensity: 1.8,
      transparent: true,
      opacity: 1,
    });

    const planeFadeMaterials: THREE.Material[] = [
      fuselageMat,
      wingMat,
      navyMat,
      chromeMat,
      darkMetalMat,
      cockpitGlassMat,
    ];

    // 1. Sleek A350-Style Cylindrical Fuselage with Sculpted Nose
    const fusePts: THREE.Vector2[] = [];
    for (let i = 0; i <= 52; i++) {
      const s = i / 52;
      const y = (s - 0.5) * 5.0;
      let r = 0.36;
      if (s < 0.21) {
        r = 0.36 * Math.pow(Math.sin((s / 0.21) * (Math.PI / 2)), 0.76);
      } else if (s > 0.74) {
        r = 0.36 * Math.pow(Math.cos(((s - 0.74) / 0.26) * (Math.PI / 2)), 0.86);
      }
      fusePts.push(new THREE.Vector2(Math.max(0.002, r), y));
    }
    const fuselage = new THREE.Mesh(
      new THREE.LatheGeometry(fusePts, 48),
      fuselageMat
    );
    fuselage.rotation.z = -Math.PI / 2;
    plane.add(fuselage);

    // Aerodynamic wing-root belly fairing
    const bellyFairing = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 1.4, 8, 18),
      wingMat
    );
    bellyFairing.rotation.z = Math.PI / 2;
    bellyFairing.position.set(0.05, -0.17, 0);
    plane.add(bellyFairing);

    // Signature A350 "raccoon mask" dark wraparound cockpit glass + mullions
    const cockpit = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 28, 18, 0, Math.PI, 0, Math.PI / 2),
      cockpitGlassMat
    );
    cockpit.position.set(1.78, 0.11, 0);
    cockpit.scale.set(1.52, 0.72, 0.9);
    cockpit.rotation.z = -0.34;
    plane.add(cockpit);

    [-0.11, 0, 0.11].forEach((zOff) => {
      const mullion = new THREE.Mesh(
        new THREE.BoxGeometry(0.23, 0.018, 0.018),
        wingMat
      );
      mullion.position.set(1.94, 0.19 - Math.abs(zOff) * 0.2, zOff);
      mullion.rotation.z = -0.45;
      plane.add(mullion);
    });

    // 2. Swept Wings + Curved Blended Scimitar Winglets + Flap-Track Fairings
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0.6, 0);
    wingShape.lineTo(-0.88, 2.75);
    wingShape.lineTo(-1.22, 2.75);
    wingShape.lineTo(-0.48, 0);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.075,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.035,
      bevelSegments: 4,
    });

    const rightWingGroup = new THREE.Group();
    const rightWing = new THREE.Mesh(wingGeo, wingMat);
    rightWing.rotation.x = Math.PI / 2;
    rightWing.rotation.y = -0.055;
    rightWing.position.set(0.2, -0.06, 0.12);
    rightWingGroup.add(rightWing);

    // Curved Blended Scimitar Winglet (Right)
    const wingletCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.98, 0.08, 2.78),
      new THREE.Vector3(-1.05, 0.22, 2.9),
      new THREE.Vector3(-1.14, 0.56, 2.96),
    ]);
    const wingletR = new THREE.Mesh(
      new THREE.TubeGeometry(wingletCurveR, 14, 0.045, 8, false),
      wingMat
    );
    wingletR.scale.set(2.4, 1, 0.45);
    rightWingGroup.add(wingletR);

    const leftWingGroup = new THREE.Group();
    const leftWing = rightWing.clone();
    leftWing.scale.y = -1;
    leftWing.rotation.y = 0.055;
    leftWing.position.z = -0.12;
    leftWingGroup.add(leftWing);

    const wingletCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.98, 0.08, -2.78),
      new THREE.Vector3(-1.05, 0.22, -2.9),
      new THREE.Vector3(-1.14, 0.56, -2.96),
    ]);
    const wingletL = new THREE.Mesh(
      new THREE.TubeGeometry(wingletCurveL, 14, 0.045, 8, false),
      wingMat
    );
    wingletL.scale.set(2.4, 1, 0.45);
    leftWingGroup.add(wingletL);

    [0.78, 1.48, 2.12].forEach((zOff) => {
      const fR = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.036, 0.3, 6, 12),
        wingMat
      );
      fR.rotation.z = Math.PI / 2;
      fR.position.set(0.02 - zOff * 0.38, -0.09, zOff);
      rightWingGroup.add(fR);

      const fL = fR.clone();
      fL.position.z = -zOff;
      leftWingGroup.add(fL);
    });

    plane.add(rightWingGroup, leftWingGroup);

    // 3. Twin Large High-Bypass Turbofans with Spiral Spinner & Exhaust Anchors
    const fanGroups: THREE.Group[] = [];
    const exhaustAnchors: THREE.Object3D[] = [];
    const exhaustGlowMats: THREE.MeshBasicMaterial[] = [];

    [-1.02, 1.02].forEach((z) => {
      const eng = new THREE.Group();

      const cowling = new THREE.Mesh(
        new THREE.CylinderGeometry(0.225, 0.19, 0.82, 32, 1, true),
        wingMat
      );
      cowling.rotation.z = Math.PI / 2;

      const navyBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.205, 0.2, 32, 1, true),
        navyMat
      );
      navyBand.rotation.z = Math.PI / 2;
      navyBand.position.x = -0.18;

      const intakeLip = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.028, 16, 32),
        chromeMat
      );
      intakeLip.rotation.y = Math.PI / 2;
      intakeLip.position.x = 0.41;

      const cavity = new THREE.Mesh(
        new THREE.CylinderGeometry(0.192, 0.165, 0.76, 24, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x09101d, side: THREE.BackSide })
      );
      cavity.rotation.z = Math.PI / 2;

      const exhaustNozzle = new THREE.Mesh(
        new THREE.ConeGeometry(0.13, 0.32, 18),
        darkMetalMat
      );
      exhaustNozzle.rotation.z = -Math.PI / 2;
      exhaustNozzle.position.x = -0.44;

      const glowMat = new THREE.MeshBasicMaterial({
        color: 0xffc66e,
        transparent: true,
        opacity: 0.75,
      });
      exhaustGlowMats.push(glowMat);
      const exhaustGlow = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 12, 12),
        glowMat
      );
      exhaustGlow.position.x = -0.42;

      // Exact world-position anchor for curved contrail emission
      const anchor = new THREE.Object3D();
      anchor.position.set(-0.56, 0, 0);
      eng.add(anchor);
      exhaustAnchors.push(anchor);

      // Spinning fan + white spiral spinner cone
      const fan = new THREE.Group();
      const spinnerMat = new THREE.MeshStandardMaterial({
        map: spiralTex,
        roughness: 0.35,
      });
      const spinner = new THREE.Mesh(
        new THREE.ConeGeometry(0.072, 0.17, 18),
        spinnerMat
      );
      spinner.rotation.z = -Math.PI / 2;
      fan.add(spinner);

      for (let b = 0; b < 18; b++) {
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.016, 0.18, 0.034),
          darkMetalMat
        );
        const ang = (b / 18) * Math.PI * 2;
        blade.position.set(0, Math.cos(ang) * 0.102, Math.sin(ang) * 0.102);
        blade.rotation.x = ang;
        blade.rotation.y = 0.44;
        fan.add(blade);
      }
      fan.position.x = 0.3;
      fanGroups.push(fan);

      const pylon = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.22, 0.068),
        wingMat
      );
      pylon.position.set(-0.02, 0.18, 0);

      eng.add(
        cowling,
        navyBand,
        intakeLip,
        cavity,
        exhaustNozzle,
        exhaustGlow,
        fan,
        pylon
      );
      eng.position.set(0.16, -0.22, z);
      plane.add(eng);
    });

    // 4. Vertical Tail Fin & Horizontal Stabilizers
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, 0);
    tailShape.lineTo(-0.62, 1.12);
    tailShape.lineTo(-1.06, 1.12);
    tailShape.lineTo(-0.8, 0);
    tailShape.closePath();

    const tailFin = new THREE.Mesh(
      new THREE.ExtrudeGeometry(tailShape, {
        depth: 0.052,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.018,
      }),
      navyMat
    );
    tailFin.position.set(-1.52, 0.18, -0.026);
    plane.add(tailFin);

    const hStabShape = new THREE.Shape();
    hStabShape.moveTo(0.24, 0);
    hStabShape.lineTo(-0.42, 0.98);
    hStabShape.lineTo(-0.64, 0.98);
    hStabShape.lineTo(-0.28, 0);
    hStabShape.closePath();

    const hStabGeo = new THREE.ExtrudeGeometry(hStabShape, {
      depth: 0.036,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
    });
    const hStabR = new THREE.Mesh(hStabGeo, wingMat);
    hStabR.rotation.x = Math.PI / 2;
    hStabR.position.set(-1.9, 0.08, 0.05);
    const hStabL = hStabR.clone();
    hStabL.scale.y = -1;
    hStabL.position.z = -0.05;
    plane.add(hStabR, hStabL);

    // 5. Warm Nose & Wing-Root Landing Spotlights (shines brightly during head-on approach)
    const makeFlare = (x: number, y: number, z: number, size: number) => {
      const mat = new THREE.SpriteMaterial({
        map: flareTex,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set(x, y, z);
      sp.scale.set(size, size, 1);
      return { sp, mat };
    };
    const noseFlare = makeFlare(1.65, -0.26, 0, 1.35);
    const wingFlareR = makeFlare(0.35, -0.09, 0.42, 0.85);
    const wingFlareL = makeFlare(0.35, -0.09, -0.42, 0.85);
    plane.add(noseFlare.sp, wingFlareR.sp, wingFlareL.sp);

    // 6. Dual Engine Contrail Ribbons Recorded Dynamically in World Space
    const TRAIL_LEN = 58;
    const createTrailRibbon = () => {
      const posArr = new Float32Array(TRAIL_LEN * 2 * 3);
      const colArr = new Float32Array(TRAIL_LEN * 2 * 4);
      const idx: number[] = [];
      for (let i = 0; i < TRAIL_LEN - 1; i++) {
        const a = i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colArr, 4));
      geo.setIndex(idx);

      const mat = new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);

      const history: THREE.Vector3[] = [];
      return { geo, mat, mesh, history };
    };

    const leftTrail = createTrailRibbon();
    const rightTrail = createTrailRibbon();

    // 7. Volumetric Clouds Along Horizon & Mid-Depth Fly-By Corridor
    const cloudSprites: { sprite: THREE.Sprite; baseX: number; speed: number }[] = [];
    [
      { x: 2.8, y: 1.2, z: -20, scale: 9.5, opacity: 0.45, speed: 0.04 },
      { x: 5.5, y: 2.6, z: -16, scale: 8.0, opacity: 0.38, speed: 0.05 },
      { x: -1.4, y: 1.8, z: -7, scale: 4.8, opacity: 0.28, speed: 0.06 },
      { x: 3.4, y: 2.1, z: -4, scale: 5.2, opacity: 0.32, speed: 0.05 },
    ].forEach((cfg) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: cloudTex,
          transparent: true,
          opacity: cfg.opacity,
          depthWrite: false,
        })
      );
      sp.position.set(cfg.x, cfg.y, cfg.z);
      sp.scale.set(cfg.scale * 1.9, cfg.scale * 0.85, 1);
      scene.add(sp);
      cloudSprites.push({ sprite: sp, baseX: cfg.x, speed: cfg.speed });
    });

    // ---------------------------------------------------------
    // 7B. INDIAN RAILWAYS EXPRESS TRAIN & LUXURY INTERCITY BUS
    // ---------------------------------------------------------
    const shadowTex = createGroundShadowTexture();
    const indianTrain = buildIndianTrainAndTrack(flareTex);
    const indianBus = buildIndianBusAndRoad(flareTex);

    const trainShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const trainShadowGeo = new THREE.PlaneGeometry(indianTrain.trainLength + 0.6, 0.72);
    const trainShadow = new THREE.Mesh(trainShadowGeo, trainShadowMat);
    trainShadow.rotation.x = -Math.PI * 0.5;
    trainShadow.position.set(-indianTrain.trainLength * 0.5 + 1.1, 0.015, 0);
    indianTrain.trainGroup.add(trainShadow);

    const busShadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const busShadowGeo = new THREE.PlaneGeometry(indianBus.busLength + 0.45, 0.86);
    const busShadow = new THREE.Mesh(busShadowGeo, busShadowMat);
    busShadow.rotation.x = -Math.PI * 0.5;
    busShadow.position.set(0, 0.008, 0);
    indianBus.busGroup.add(busShadow);

    scene.add(indianTrain.trackGroup);
    scene.add(indianTrain.trainGroup);
    scene.add(indianBus.roadGroup);
    scene.add(indianBus.busGroup);

    // ---------------------------------------------------------
    // 8. SEAMLESS LEFT-TO-RIGHT CUBIC BÉZIER FLIGHT PATH
    // ---------------------------------------------------------
    const flightPath = {
      start: { x: -0.14, y: 0.36 },
      control1: { x: 0.16, y: 0.1 },
      control2: { x: 0.72, y: 0.04 },
      end: { x: 1.14, y: 0.2 },
    } as const;

    const cubicBezier = (t: number) => {
      const u = 1 - t;
      const u2 = u * u;
      const t2 = t * t;
      return {
        x:
          u2 * u * flightPath.start.x +
          3 * u2 * t * flightPath.control1.x +
          3 * u * t2 * flightPath.control2.x +
          t2 * t * flightPath.end.x,
        y:
          u2 * u * flightPath.start.y +
          3 * u2 * t * flightPath.control1.y +
          3 * u * t2 * flightPath.control2.y +
          t2 * t * flightPath.end.y,
      };
    };

    const cubicBezierDeriv = (t: number) => {
      const u = 1 - t;
      const a = 3 * u * u;
      const b = 6 * u * t;
      const c = 3 * t * t;
      return {
        x:
          a * (flightPath.control1.x - flightPath.start.x) +
          b * (flightPath.control2.x - flightPath.control1.x) +
          c * (flightPath.end.x - flightPath.control2.x),
        y:
          a * (flightPath.control1.y - flightPath.start.y) +
          b * (flightPath.control2.y - flightPath.control1.y) +
          c * (flightPath.end.y - flightPath.control2.y),
      };
    };

    const normToWorld = (nx: number, ny: number, zPlane: number) => {
      const dist = camera.position.z - zPlane;
      const vHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * dist;
      const vWidth = vHeight * camera.aspect;
      return new THREE.Vector3((nx - 0.5) * vWidth, (0.5 - ny) * vHeight, zPlane);
    };

    const depthAt = (t: number) => -1.6 + Math.sin(t * Math.PI) * 2.2;

    const flyState = { progress: 0 };
    const trainState = { progress: 0 };
    const busState = { progress: 0 };

    const ctx = gsap.context(() => {
      gsap.to(flyState, {
        progress: 1,
        duration: 12,
        ease: 'power1.inOut',
        repeat: -1,
        repeatDelay: 0.8,
        onRepeat: () => {
          leftTrail.history.length = 0;
          rightTrail.history.length = 0;
        },
      });

      // Staggered independent left-to-right loops for Indian Railways train & luxury bus
      gsap
        .to(trainState, {
          progress: 1,
          duration: 19,
          ease: 'none',
          repeat: -1,
        })
        .progress(0.38);

      gsap
        .to(busState, {
          progress: 1,
          duration: 14.5,
          ease: 'none',
          repeat: -1,
        })
        .progress(0.72);
    });

    const basisMat = new THREE.Matrix4();
    const targetQuat = new THREE.Quaternion();
    const bankQuat = new THREE.Quaternion();
    const yawQuat = new THREE.Quaternion();
    const worldUp = new THREE.Vector3(0, 1, 0);
    const localForward = new THREE.Vector3(1, 0, 0);
    const tmpPos = new THREE.Vector3();

    let frameId = 0;
    let elapsed = 0;
    let prevTrainX = 0;
    let prevBusX = 0;

    const updateTrailGeometry = (
      trail: ReturnType<typeof createTrailRibbon>,
      anchor: THREE.Object3D,
      opacityMult: number
    ) => {
      anchor.getWorldPosition(tmpPos);
      trail.history.push(tmpPos.clone());
      if (trail.history.length > TRAIL_LEN) {
        trail.history.shift();
      }

      const posAttr = trail.geo.getAttribute('position') as THREE.BufferAttribute;
      const colAttr = trail.geo.getAttribute('color') as THREE.BufferAttribute;
      const count = trail.history.length;

      for (let i = 0; i < TRAIL_LEN; i++) {
        const pt =
          count === 0
            ? tmpPos
            : trail.history[Math.min(i, count - 1)];
        const frac = count > 1 ? i / (count - 1) : 0;
        const halfW = 0.01 + frac * 0.048;
        const vIdx = i * 2;

        posAttr.setXYZ(vIdx, pt.x, pt.y + halfW, pt.z);
        posAttr.setXYZ(vIdx + 1, pt.x, pt.y - halfW, pt.z);

        const alpha =
          count < 3 || i >= count
            ? 0
            : Math.pow(frac, 1.85) * 0.54 * opacityMult;

        const r = 1.0;
        const g = THREE.MathUtils.lerp(0.82, 0.98, frac);
        const b = THREE.MathUtils.lerp(0.52, 0.95, frac);

        colAttr.setXYZW(vIdx, r, g, b, alpha * 0.3);
        colAttr.setXYZW(vIdx + 1, r, g, b, alpha);
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    };

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      elapsed += 0.016;

      const t = flyState.progress;
      const isMobile = window.innerWidth < 768;

      const pos2D = cubicBezier(t);
      const deriv2D = cubicBezierDeriv(t);
      const zNow = depthAt(t);
      const worldPos = normToWorld(pos2D.x, pos2D.y, zNow);
      plane.position.copy(worldPos);

      const baseScale = isMobile ? 0.52 : 0.78;
      const depthScale = 0.74 + Math.sin(t * Math.PI) * 0.32;
      plane.scale.setScalar(baseScale * depthScale);

      const dist = camera.position.z - zNow;
      const vHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * dist;
      const vWidth = vHeight * camera.aspect;
      const dzdt = Math.PI * Math.cos(t * Math.PI) * 2.2;

      const forward = new THREE.Vector3(
        deriv2D.x * vWidth,
        -deriv2D.y * vHeight,
        dzdt
      ).normalize();

      const right = new THREE.Vector3().crossVectors(forward, worldUp).normalize();
      const up = new THREE.Vector3().crossVectors(right, forward).normalize();
      basisMat.makeBasis(forward, up, right);
      targetQuat.setFromRotationMatrix(basisMat);

      // Gentle 3/4 commercial aviation banking along the left-to-right arc
      const turnBanking = Math.sin(t * Math.PI);
      const bankAngle = -0.32 * turnBanking - 0.14;
      bankQuat.setFromAxisAngle(localForward, bankAngle);
      yawQuat.setFromAxisAngle(worldUp, -0.08);
      targetQuat.multiply(bankQuat).multiply(yawQuat);

      if (t < 0.015) {
        plane.quaternion.copy(targetQuat);
      } else {
        plane.quaternion.slerp(targetQuat, 0.18);
      }

      const flex = Math.sin(elapsed * 2.4) * 0.015 + turnBanking * 0.025;
      rightWingGroup.rotation.x = flex;
      leftWingGroup.rotation.x = -flex;

      // Seamless fade at far-left entry & far-right exit
      const fadeIn = THREE.MathUtils.smoothstep(t, 0.0, 0.08);
      const fadeOut = 1 - THREE.MathUtils.smoothstep(t, 0.92, 1.0);
      const visibilityAlpha = fadeIn * fadeOut;

      planeFadeMaterials.forEach((m) => {
        m.opacity = visibilityAlpha;
      });

      const landingGlow = (0.45 + 0.45 * turnBanking) * visibilityAlpha;
      noseFlare.mat.opacity = landingGlow;
      wingFlareR.mat.opacity = landingGlow * 0.65;
      wingFlareL.mat.opacity = landingGlow * 0.65;

      fanGroups.forEach((f) => {
        f.rotation.x += 0.58;
      });
      exhaustGlowMats.forEach((mat) => {
        mat.opacity = (0.65 + Math.sin(elapsed * 7) * 0.18) * visibilityAlpha;
      });

      plane.updateMatrixWorld(true);
      updateTrailGeometry(leftTrail, exhaustAnchors[0], visibilityAlpha);
      updateTrailGeometry(rightTrail, exhaustAnchors[1], visibilityAlpha);

      cloudSprites.forEach((c) => {
        c.sprite.position.x = c.baseX + Math.sin(elapsed * c.speed) * 0.45;
      });

      // Update Indian Railways Passenger Train along elevated coastal track (z = -1.8, ny = 0.885)
      const trainZ = -1.8;
      const trainNy = 0.885;
      const trainScale = isMobile ? 0.42 : 0.6;
      const trackCenter = normToWorld(0.5, trainNy, trainZ);
      const trackLeftEdge = normToWorld(-0.06, trainNy, trainZ).x;
      const trackRightEdge = normToWorld(1.06, trainNy, trainZ).x;

      indianTrain.trackGroup.position.set(0, trackCenter.y, trainZ);
      indianTrain.trackGroup.scale.setScalar(trainScale);

      const trainStartX = trackLeftEdge - 1.35 * trainScale;
      const trainEndX = trackRightEdge + (indianTrain.trainLength - 0.45) * trainScale;
      const curTrainX = THREE.MathUtils.lerp(trainStartX, trainEndX, trainState.progress);
      const trainRailTopWorld = trackCenter.y + 0.084 * trainScale;
      const railVibe = Math.sin(elapsed * 11) * 0.002;

      indianTrain.trainGroup.scale.setScalar(trainScale);
      indianTrain.trainGroup.position.set(curTrainX, trainRailTopWorld + railVibe, trainZ);

      const dTrainX = curTrainX - prevTrainX;
      if (dTrainX > 0 && dTrainX < 1.5) {
        const rot = dTrainX / (0.065 * trainScale);
        indianTrain.wheels.forEach((w) => {
          w.rotation.z -= rot;
        });
      }
      prevTrainX = curTrainX;

      // Update Indian Luxury Intercity Bus along foreground highway road (z = 0.6, ny = 0.955)
      const busZ = 0.6;
      const busNy = 0.955;
      const busScale = isMobile ? 0.44 : 0.65;
      const roadCenter = normToWorld(0.5, busNy, busZ);
      const roadLeftEdge = normToWorld(-0.06, busNy, busZ).x;
      const roadRightEdge = normToWorld(1.06, busNy, busZ).x;

      indianBus.roadGroup.position.set(0, roadCenter.y, busZ);
      indianBus.roadGroup.scale.setScalar(busScale);

      const busStartX = roadLeftEdge - 1.45 * busScale;
      const busEndX = roadRightEdge + 1.45 * busScale;
      const curBusX = THREE.MathUtils.lerp(busStartX, busEndX, busState.progress);
      const roadTopWorld = roadCenter.y + 0.028 * busScale;
      const roadSuspension = Math.sin(elapsed * 6.5) * 0.0018;

      indianBus.busGroup.scale.setScalar(busScale);
      indianBus.busGroup.position.set(curBusX, roadTopWorld + roadSuspension, busZ);

      const dBusX = curBusX - prevBusX;
      if (dBusX > 0 && dBusX < 1.5) {
        const rot = dBusX / (0.122 * busScale);
        indianBus.wheels.forEach((w) => {
          w.rotation.z -= rot;
        });
      }
      prevBusX = curBusX;

      const beamPulse = 0.72 + Math.sin(elapsed * 5.2) * 0.1;
      indianTrain.headlightFlares.forEach((m) => {
        m.opacity = beamPulse;
      });
      indianBus.headlightFlares.forEach((m) => {
        m.opacity = beamPulse;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = Math.max(canvas.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      ctx.revert();
      livTex.dispose();
      spiralTex.dispose();
      flareTex.dispose();
      cloudTex.dispose();
      leftTrail.geo.dispose();
      leftTrail.mat.dispose();
      rightTrail.geo.dispose();
      rightTrail.mat.dispose();
      shadowTex.dispose();
      trainShadowGeo.dispose();
      trainShadowMat.dispose();
      busShadowGeo.dispose();
      busShadowMat.dispose();
      indianTrain.dispose();
      indianBus.dispose();
      disposeEnv();
      renderer.dispose();
    };
  }, [triggerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Realistic 3D commercial aircraft, Indian Railways passenger train, and Indian luxury bus moving left to right"
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
    />
  );
}
