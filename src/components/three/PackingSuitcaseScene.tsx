import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyStudioEnvironment } from './studioEnv';

gsap.registerPlugin(ScrollTrigger);

interface PackingSuitcaseSceneProps {
  triggerRef: React.RefObject<HTMLElement | null>;
  checkedIds: string[];
  destinationImage: string;
  secondaryImage: string;
  destinationName: string;
}

export function PackingSuitcaseScene({
  triggerRef,
  checkedIds,
  destinationImage,
  secondaryImage,
  destinationName,
}: PackingSuitcaseSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const checkedRef = useRef<string[]>(checkedIds);
  const leftPhotoMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const rightPhotoMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    checkedRef.current = checkedIds;
  }, [checkedIds]);

  // Dynamically update left Polaroid when active destination changes
  useEffect(() => {
    const mat = leftPhotoMatRef.current;
    if (!mat) return;

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    loader.load(
      destinationImage,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        if (mat.map && mat.map.userData?.isDynamic) {
          mat.map.dispose();
        }
        tex.userData = { isDynamic: true };
        mat.map = tex;
        mat.needsUpdate = true;
      },
      undefined,
      () => {
        // Keep coastal fallback canvas if remote CORS fails
      }
    );
  }, [destinationImage, destinationName]);

  // Update right Polaroid with secondary destination scenery
  useEffect(() => {
    const mat = rightPhotoMatRef.current;
    if (!mat) return;

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    loader.load(
      secondaryImage,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        if (mat.map && mat.map.userData?.isDynamic) {
          mat.map.dispose();
        }
        tex.userData = { isDynamic: true };
        mat.map = tex;
        mat.needsUpdate = true;
      },
      undefined,
      () => {
        // Keep skyline fallback canvas if remote CORS fails
      }
    );
  }, [secondaryImage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const triggerEl = triggerRef.current;
    if (!canvas || !triggerEl) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      canvas.clientWidth / Math.max(canvas.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.25, 9.35);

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
    const disposeEnv = applyStudioEnvironment(renderer, scene, 'luxury-studio');

    // ---------------------------------------------------------
    // STUDIO & SUNLIGHT RIG
    // ---------------------------------------------------------
    scene.add(new THREE.AmbientLight(0xf8fafc, 0.5));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.15);
    keyLight.position.set(-4.5, 8.5, 7.5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const sunRim = new THREE.DirectionalLight(0xffd089, 2.1);
    sunRim.position.set(6, 4.5, -3);
    scene.add(sunRim);

    const skyFill = new THREE.DirectionalLight(0x88ccff, 0.85);
    skyFill.position.set(-6, 1, 4);
    scene.add(skyFill);

    const root = new THREE.Group();
    scene.add(root);

    // ---------------------------------------------------------
    // PROCEDURAL TEXTURES (Polaroid Fallbacks, World Map, Passport, Straw)
    // ---------------------------------------------------------
    const makeBeachPolaroid = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      if (ctx) {
        const g = ctx.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, '#38bdf8');
        g.addColorStop(0.5, '#7dd3fc');
        g.addColorStop(0.55, '#0284c7');
        g.addColorStop(0.82, '#67e8f9');
        g.addColorStop(1, '#f3d19c');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.moveTo(15, 200);
        ctx.quadraticCurveTo(55, 110, 95, 75);
        ctx.lineTo(102, 82);
        ctx.quadraticCurveTo(64, 120, 28, 202);
        ctx.fill();
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };

    const makeCityPolaroid = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      if (ctx) {
        const g = ctx.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, '#3b82f6');
        g.addColorStop(0.65, '#bae6fd');
        g.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(128, 34);
        ctx.lineTo(154, 210);
        ctx.lineTo(102, 210);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(114, 118, 28, 12);
        ctx.fillRect(108, 162, 40, 12);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };

    const fallbackLeftTex = makeBeachPolaroid();
    const fallbackRightTex = makeCityPolaroid();

    // Colorful Folded Travel Map Texture
    const worldCanvas = document.createElement('canvas');
    worldCanvas.width = 512;
    worldCanvas.height = 384;
    const wctx = worldCanvas.getContext('2d');
    if (wctx) {
      wctx.fillStyle = '#dcf2fc';
      wctx.fillRect(0, 0, 512, 384);
      // Continents & roads
      wctx.fillStyle = '#b4df9a';
      wctx.beginPath();
      wctx.ellipse(140, 150, 110, 75, 0.25, 0, Math.PI * 2);
      wctx.fill();
      wctx.fillStyle = '#f3d896';
      wctx.beginPath();
      wctx.ellipse(355, 165, 115, 78, -0.2, 0, Math.PI * 2);
      wctx.fill();
      wctx.fillStyle = '#9cd184';
      wctx.beginPath();
      wctx.ellipse(260, 280, 95, 55, 0.1, 0, Math.PI * 2);
      wctx.fill();
      wctx.strokeStyle = '#ffffff';
      wctx.lineWidth = 4;
      wctx.beginPath();
      wctx.moveTo(0, 120);
      wctx.lineTo(512, 250);
      wctx.moveTo(140, 0);
      wctx.lineTo(310, 384);
      wctx.stroke();
    }
    const worldTex = new THREE.CanvasTexture(worldCanvas);
    worldTex.colorSpace = THREE.SRGBColorSpace;

    // Navy-Blue Passport with Gold Embossed Lettering & Globe
    const passCanvas = document.createElement('canvas');
    passCanvas.width = 256;
    passCanvas.height = 360;
    const pctx = passCanvas.getContext('2d');
    if (pctx) {
      pctx.fillStyle = '#112545';
      pctx.fillRect(0, 0, 256, 360);
      pctx.strokeStyle = '#e7bd63';
      pctx.lineWidth = 4;
      pctx.strokeRect(18, 18, 220, 324);
      pctx.fillStyle = '#e7bd63';
      pctx.font = 'bold 26px sans-serif';
      pctx.textAlign = 'center';
      pctx.fillText('PASSPORT', 128, 90);
      pctx.beginPath();
      pctx.arc(128, 182, 42, 0, Math.PI * 2);
      pctx.stroke();
      pctx.beginPath();
      pctx.ellipse(128, 182, 20, 42, 0, 0, Math.PI * 2);
      pctx.stroke();
      pctx.moveTo(86, 182);
      pctx.lineTo(170, 182);
      pctx.stroke();
      pctx.fillRect(108, 254, 40, 22);
      pctx.font = 'bold 13px sans-serif';
      pctx.fillText('WHERETO GLOBAL', 128, 305);
    }
    const passTex = new THREE.CanvasTexture(passCanvas);
    passTex.colorSpace = THREE.SRGBColorSpace;

    // Woven Straw Sunhat Texture
    const strawCanvas = document.createElement('canvas');
    strawCanvas.width = 128;
    strawCanvas.height = 128;
    const sctx = strawCanvas.getContext('2d');
    if (sctx) {
      sctx.fillStyle = '#ecd09b';
      sctx.fillRect(0, 0, 128, 128);
      sctx.strokeStyle = '#c9a05b';
      for (let i = 0; i < 128; i += 5) {
        sctx.beginPath();
        sctx.moveTo(0, i);
        sctx.lineTo(128, i);
        sctx.stroke();
      }
    }
    const strawTex = new THREE.CanvasTexture(strawCanvas);
    strawTex.colorSpace = THREE.SRGBColorSpace;

    // ---------------------------------------------------------
    // PURE WHITE CIRCULAR DISPLAY PLATFORM + GOLDEN LED RING
    // ---------------------------------------------------------
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.set(0, -1.68, 0);
    root.add(pedestalGroup);

    const whitePlatformMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.25,
      metalness: 0.04,
      clearcoat: 0.6,
    });
    const topTier = new THREE.Mesh(
      new THREE.CylinderGeometry(1.52, 1.58, 0.16, 56),
      whitePlatformMat
    );
    topTier.position.y = 0.08;
    topTier.receiveShadow = true;

    const baseTier = new THREE.Mesh(
      new THREE.CylinderGeometry(1.94, 2.04, 0.16, 56),
      whitePlatformMat
    );
    baseTier.position.y = -0.08;
    baseTier.receiveShadow = true;

    const ledRingMat = new THREE.MeshStandardMaterial({
      color: 0xffe2a3,
      emissive: 0xffb84d,
      emissiveIntensity: 1.6,
      roughness: 0.15,
    });
    const ledRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.024, 16, 72),
      ledRingMat
    );
    ledRing.rotation.x = Math.PI / 2;
    ledRing.position.y = 0.165;

    pedestalGroup.add(topTier, baseTier, ledRing);

    // ---------------------------------------------------------
    // TROPICAL GREEN LEAVES AROUND LOWER CORNERS OF PLATFORM
    // ---------------------------------------------------------
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x3b8e3c,
      roughness: 0.45,
      side: THREE.DoubleSide,
    });
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.quadraticCurveTo(0.24, 0.55, 0, 1.32);
    leafShape.quadraticCurveTo(-0.24, 0.55, 0, 0);
    const leafGeo = new THREE.ShapeGeometry(leafShape);

    const leafPlacements: [number, number, number, number, number][] = [
      [-1.38, -1.52, -0.35, 0.55, 0.9],
      [-1.55, -1.56, -0.25, 0.85, 0.82],
      [-1.18, -1.58, -0.15, 0.35, 0.72],
      [1.38, -1.52, -0.35, -0.58, 0.9],
      [1.55, -1.56, -0.25, -0.88, 0.8],
      [1.18, -1.58, -0.15, -0.35, 0.72],
    ];
    leafPlacements.forEach(([lx, ly, lz, rz, sc]) => {
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.position.set(lx, ly, lz);
      leaf.rotation.set(-0.25, 0, rz);
      leaf.scale.setScalar(sc);
      root.add(leaf);
    });

    // ---------------------------------------------------------
    // LARGE ROYAL-BLUE HARDSHELL SUITCASE (CENTERPIECE)
    // ---------------------------------------------------------
    const suitcase = new THREE.Group();
    suitcase.position.set(0, -0.04, 0);
    suitcase.rotation.set(0.05, -0.18, 0);
    root.add(suitcase);

    const royalBlueMat = new THREE.MeshPhysicalMaterial({
      color: 0x1362cf,
      roughness: 0.18,
      metalness: 0.22,
      clearcoat: 0.95,
      clearcoatRoughness: 0.12,
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xdfe6ee,
      metalness: 0.9,
      roughness: 0.18,
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.7,
    });
    const champagneMat = new THREE.MeshStandardMaterial({
      color: 0xd9c2a3,
      metalness: 0.82,
      roughness: 0.24,
    });

    const shellShape = new THREE.Shape();
    const sw = 0.94;
    const sh = 1.25;
    const sr = 0.18;
    shellShape.moveTo(-sw + sr, -sh);
    shellShape.lineTo(sw - sr, -sh);
    shellShape.quadraticCurveTo(sw, -sh, sw, -sh + sr);
    shellShape.lineTo(sw, sh - sr);
    shellShape.quadraticCurveTo(sw, sh, sw - sr, sh);
    shellShape.lineTo(-sw + sr, sh);
    shellShape.quadraticCurveTo(-sw, sh, -sw, sh - sr);
    shellShape.lineTo(-sw, -sh + sr);
    shellShape.quadraticCurveTo(-sw, -sh, -sw + sr, -sh);

    const bodyGeo = new THREE.ExtrudeGeometry(shellShape, {
      depth: 0.76,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 5,
    });
    bodyGeo.center();
    const bodyMesh = new THREE.Mesh(bodyGeo, royalBlueMat);
    bodyMesh.castShadow = true;
    suitcase.add(bodyMesh);

    // Crisp Vertical Embossed Ridges
    for (let x = -0.7; x <= 0.7; x += 0.175) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 2.26, 0.98),
        royalBlueMat
      );
      rib.position.x = x;
      suitcase.add(rib);
    }

    // Perimeter Seam & TSA Latch
    const seam = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 2.66, 0.07),
      darkTrimMat
    );
    suitcase.add(seam);

    const latch = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.34, 0.16),
      champagneMat
    );
    latch.position.set(1.01, 0.25, 0);
    suitcase.add(latch);

    // Side Handle
    const sideHandle = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.042, 12, 24, Math.PI),
      darkTrimMat
    );
    sideHandle.rotation.z = -Math.PI / 2;
    sideHandle.position.set(0.99, -0.1, 0);
    suitcase.add(sideHandle);

    // Metallic Corner Protectors
    [
      [-0.87, 1.19, 0.42],
      [0.87, 1.19, 0.42],
      [-0.87, -1.19, 0.42],
      [0.87, -1.19, 0.42],
      [-0.87, 1.19, -0.42],
      [0.87, 1.19, -0.42],
      [-0.87, -1.19, -0.42],
      [0.87, -1.19, -0.42],
    ].forEach(([cx, cy, cz]) => {
      const guard = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.26, 0.18),
        champagneMat
      );
      guard.position.set(cx, cy, cz);
      suitcase.add(guard);
    });

    // Telescopic Handle
    [-0.32, 0.32].forEach((px) => {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.036, 1.0, 16),
        silverMat
      );
      pole.position.set(px, 1.66, -0.12);
      suitcase.add(pole);
    });
    const grip = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.11, 0.13),
      darkTrimMat
    );
    grip.position.set(0, 2.18, -0.12);
    suitcase.add(grip);

    // 4 Realistic Spinner Wheels
    [
      [-0.68, -0.25],
      [0.68, -0.25],
      [-0.68, 0.25],
      [0.68, 0.25],
    ].forEach(([wx, wz]) => {
      const fork = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.095, 0.14, 16),
        silverMat
      );
      fork.position.set(wx, -1.35, wz);
      suitcase.add(fork);

      [-0.065, 0.065].forEach((dwz) => {
        const wheel = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.11, 0.045, 20),
          darkTrimMat
        );
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, -1.46, wz + dwz);
        const hub = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, 0.052, 14),
          silverMat
        );
        hub.rotation.x = Math.PI / 2;
        hub.position.set(wx, -1.46, wz + dwz);
        suitcase.add(wheel, hub);
      });
    });

    // ---------------------------------------------------------
    // FLOATING TRAVEL ACCESSORIES
    // ---------------------------------------------------------
    // 1. Vintage Black & Silver DSLR Camera (Upper-Left)
    const camGroup = new THREE.Group();
    const camBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.48, 0.3),
      darkTrimMat
    );
    const camTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.79, 0.11, 0.29),
      silverMat
    );
    camTop.position.y = 0.22;
    const camFinder = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.14, 0.28),
      silverMat
    );
    camFinder.position.y = 0.32;
    const camBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.23, 0.34, 28),
      darkTrimMat
    );
    camBarrel.rotation.x = Math.PI / 2;
    camBarrel.position.set(0.03, -0.02, 0.26);
    const camRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.07, 28),
      silverMat
    );
    camRing.rotation.x = Math.PI / 2;
    camRing.position.set(0.03, -0.02, 0.33);
    const camGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 24, 16, 0, Math.PI * 2, 0, Math.PI / 3),
      new THREE.MeshPhysicalMaterial({
        color: 0x0c4a6e,
        metalness: 0.25,
        roughness: 0.02,
        clearcoat: 1.0,
      })
    );
    camGlass.rotation.x = Math.PI / 2;
    camGlass.position.set(0.03, -0.02, 0.31);
    camGroup.add(camBody, camTop, camFinder, camBarrel, camRing, camGlass);
    camGroup.position.set(-1.38, 1.08, 0.52);
    camGroup.rotation.set(0.16, 0.38, -0.1);
    root.add(camGroup);

    // 2. Beige Woven Straw Hat with Black Ribbon (Upper-Right)
    const hatGroup = new THREE.Group();
    const hatPts = [
      new THREE.Vector2(0.01, 0.38),
      new THREE.Vector2(0.28, 0.37),
      new THREE.Vector2(0.38, 0.14),
      new THREE.Vector2(0.43, 0.02),
      new THREE.Vector2(0.88, -0.05),
    ];
    const hatMesh = new THREE.Mesh(
      new THREE.LatheGeometry(hatPts, 36),
      new THREE.MeshStandardMaterial({
        map: strawTex,
        roughness: 0.85,
        side: THREE.DoubleSide,
      })
    );
    const hatRibbon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.41, 0.43, 0.085, 32),
      darkTrimMat
    );
    hatRibbon.position.y = 0.08;
    hatGroup.add(hatMesh, hatRibbon);
    hatGroup.position.set(0.86, 1.12, 0.32);
    hatGroup.rotation.set(0.4, -0.3, -0.34);
    root.add(hatGroup);

    // 3. Stylish Brown Sunglasses Hanging on Suitcase
    const shadesGroup = new THREE.Group();
    const brownFrameMat = new THREE.MeshPhysicalMaterial({
      color: 0x6b3e1f,
      roughness: 0.2,
      clearcoat: 0.92,
    });
    const darkLensMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a1410,
      roughness: 0.03,
      metalness: 0.35,
      clearcoat: 1.0,
    });
    [-0.18, 0.18].forEach((lx) => {
      const rim = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.2, 0.04),
        brownFrameMat
      );
      rim.position.x = lx;
      const lens = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.14, 0.045),
        darkLensMat
      );
      lens.position.x = lx;
      shadesGroup.add(rim, lens);
    });
    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.032, 0.032),
      champagneMat
    );
    bridge.position.y = 0.05;
    shadesGroup.add(bridge);
    shadesGroup.position.set(-0.08, 0.56, 0.66);
    shadesGroup.rotation.set(0.08, -0.18, 1.4);
    root.add(shadesGroup);

    // 4. Left Polaroid Photograph (Bali / Active Destination)
    const leftPolaroid = new THREE.Group();
    const polaroidBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.92, 0.025),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 })
    );
    const leftPhotoMat = new THREE.MeshStandardMaterial({
      map: fallbackLeftTex,
      roughness: 0.35,
    });
    leftPhotoMatRef.current = leftPhotoMat;
    const leftPhotoFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.66, 0.66),
      leftPhotoMat
    );
    leftPhotoFace.position.set(0, 0.06, 0.014);
    leftPolaroid.add(polaroidBase, leftPhotoFace);
    leftPolaroid.position.set(-1.46, 0.12, 0.5);
    leftPolaroid.rotation.set(0.06, 0.22, 0.15);
    root.add(leftPolaroid);

    // 5. Right Polaroid Photograph (Tokyo / Secondary Scenery)
    const rightPolaroid = new THREE.Group();
    const rightPhotoMat = new THREE.MeshStandardMaterial({
      map: fallbackRightTex,
      roughness: 0.35,
    });
    rightPhotoMatRef.current = rightPhotoMat;
    const rightPhotoFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.66, 0.66),
      rightPhotoMat
    );
    rightPhotoFace.position.set(0, 0.06, 0.014);
    rightPolaroid.add(polaroidBase.clone(), rightPhotoFace);
    rightPolaroid.position.set(1.48, 0.08, 0.42);
    rightPolaroid.rotation.set(0.06, -0.24, -0.16);
    root.add(rightPolaroid);

    // 6. Navy-Blue Passport with Gold Lettering (Lower-Left)
    const passportMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.8, 0.048),
      [
        new THREE.MeshStandardMaterial({ color: 0xf8fafc }),
        new THREE.MeshStandardMaterial({ color: 0x112545 }),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc }),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc }),
        new THREE.MeshStandardMaterial({ map: passTex, roughness: 0.4 }),
        new THREE.MeshStandardMaterial({ color: 0x112545 }),
      ]
    );
    passportMesh.position.set(-1.28, -0.8, 0.64);
    passportMesh.rotation.set(0.1, 0.28, 0.24);
    root.add(passportMesh);

    // 7. Folded Colorful Travel Map with Dimensional Red Location Pin (Lower-Right)
    const mapGroup = new THREE.Group();
    const mapMat = new THREE.MeshStandardMaterial({
      map: worldTex,
      roughness: 0.65,
    });
    for (let i = 0; i < 3; i++) {
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.94, 0.022),
        mapMat
      );
      panel.position.x = (i - 1) * 0.38;
      panel.rotation.y = i === 1 ? 0 : i === 0 ? 0.24 : -0.24;
      mapGroup.add(panel);
    }
    // 3D Red Location Pin rising cleanly from center of folded map
    const redPinMat = new THREE.MeshPhysicalMaterial({
      color: 0xe11d48,
      roughness: 0.2,
      clearcoat: 0.9,
    });
    const pinHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 20, 20),
      redPinMat
    );
    pinHead.position.set(0, 0.1, 0.18);
    const pinHole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.16, 16),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    pinHole.rotation.x = Math.PI / 2;
    pinHole.position.set(0, 0.1, 0.22);
    const pinTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.105, 0.22, 18),
      redPinMat
    );
    pinTip.rotation.z = Math.PI;
    pinTip.position.set(0, -0.04, 0.15);
    mapGroup.add(pinHead, pinHole, pinTip);

    mapGroup.position.set(1.32, -0.78, 0.56);
    mapGroup.rotation.set(0.08, -0.25, -0.12);
    root.add(mapGroup);

    // ---------------------------------------------------------
    // SCROLL CHOREOGRAPHY
    // ---------------------------------------------------------
    const ctx = gsap.context(() => {
      gsap.from(suitcase.scale, {
        x: 0.86,
        y: 0.86,
        z: 0.86,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.to(suitcase.rotation, {
        y: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    });

    // ---------------------------------------------------------
    // DRAG-TO-ROTATE + FLOATING ACCESSORIES
    // ---------------------------------------------------------
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotY = 0;
    let dragRotX = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      dragRotY += (e.clientX - prevX) * 0.008;
      dragRotX = Math.max(
        -0.3,
        Math.min(0.3, dragRotX + (e.clientY - prevY) * 0.005)
      );
      prevX = e.clientX;
      prevY = e.clientY;
    };

    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove);

    let frameId = 0;
    let t = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.022;

      const hasCam = checkedRef.current.includes('camera');
      const hasHat = checkedRef.current.includes('sunhat');
      const hasPass = checkedRef.current.includes('passport');
      const hasMap = checkedRef.current.includes('map-compass');

      camGroup.scale.setScalar(
        THREE.MathUtils.lerp(camGroup.scale.x, hasCam ? 1 : 0.35, 0.1)
      );
      hatGroup.scale.setScalar(
        THREE.MathUtils.lerp(hatGroup.scale.x, hasHat ? 1 : 0.35, 0.1)
      );
      shadesGroup.scale.setScalar(
        THREE.MathUtils.lerp(shadesGroup.scale.x, hasHat ? 1 : 0.35, 0.1)
      );
      passportMesh.scale.setScalar(
        THREE.MathUtils.lerp(passportMesh.scale.x, hasPass ? 1 : 0.35, 0.1)
      );
      mapGroup.scale.setScalar(
        THREE.MathUtils.lerp(mapGroup.scale.x, hasMap ? 1 : 0.35, 0.1)
      );

      camGroup.position.y = 1.08 + Math.sin(t) * 0.06;
      hatGroup.position.y = 1.12 + Math.sin(t + 1.0) * 0.045;
      shadesGroup.position.y = 0.56 + Math.sin(t + 1.5) * 0.035;
      leftPolaroid.position.y = 0.12 + Math.sin(t + 2.0) * 0.055;
      rightPolaroid.position.y = 0.08 + Math.sin(t + 2.6) * 0.055;
      passportMesh.position.y = -0.8 + Math.sin(t + 3.2) * 0.05;
      mapGroup.position.y = -0.78 + Math.sin(t + 4.0) * 0.05;

      ledRingMat.emissiveIntensity = 1.45 + Math.sin(t * 1.8) * 0.25;

      root.rotation.y += (dragRotY - root.rotation.y) * 0.08;
      root.rotation.x += (dragRotX - root.rotation.x) * 0.08;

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
      ctx.revert();
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
      fallbackLeftTex.dispose();
      fallbackRightTex.dispose();
      worldTex.dispose();
      passTex.dispose();
      strawTex.dispose();
      disposeEnv();
      renderer.dispose();
    };
  }, [triggerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`Interactive 3D royal-blue suitcase with floating travel essentials for ${destinationName}`}
      className="w-full h-full cursor-grab active:cursor-grabbing"
    />
  );
}
