import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { applyStudioEnvironment } from './studioEnv';

export function MapCompassScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      canvas.clientWidth / Math.max(canvas.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 3.6, 5.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    const disposeEnv = applyStudioEnvironment(renderer, scene);

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const light = new THREE.DirectionalLight(0xfff8e7, 1.3);
    light.position.set(4, 7, 5);
    scene.add(light);

    const group = new THREE.Group();
    scene.add(group);

    // Painted Topographic Map CanvasTexture
    const mCanvas = document.createElement('canvas');
    mCanvas.width = 512;
    mCanvas.height = 384;
    const mctx = mCanvas.getContext('2d');
    if (mctx) {
      mctx.fillStyle = '#dceefb';
      mctx.fillRect(0, 0, 512, 384);
      mctx.fillStyle = '#e6f3d8';
      mctx.beginPath();
      mctx.ellipse(170, 190, 130, 110, 0.3, 0, Math.PI * 2);
      mctx.fill();
      mctx.beginPath();
      mctx.ellipse(370, 175, 115, 95, -0.2, 0, Math.PI * 2);
      mctx.fill();
      mctx.strokeStyle = 'rgba(15,23,42,0.1)';
      for (let x = 0; x < 512; x += 64) {
        mctx.beginPath();
        mctx.moveTo(x, 0);
        mctx.lineTo(x, 384);
        mctx.stroke();
      }
    }
    const mapTex = new THREE.CanvasTexture(mCanvas);
    mapTex.colorSpace = THREE.SRGBColorSpace;

    // 4-Panel Accordion Folded Map
    const panelW = 1.05;
    for (let i = 0; i < 4; i++) {
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(panelW, 0.04, 2.8),
        new THREE.MeshStandardMaterial({ map: mapTex, roughness: 0.75 })
      );
      panel.position.x = (i - 1.5) * (panelW - 0.03);
      panel.position.y = i % 2 === 0 ? 0.05 : -0.05;
      panel.rotation.z = i % 2 === 0 ? 0.1 : -0.1;
      group.add(panel);
    }

    // Elevated 3D Route Curve + Waypoint Pins
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.3, 0.12, 0.6),
      new THREE.Vector3(-0.3, 0.65, -0.2),
      new THREE.Vector3(0.7, 0.48, 0.35),
      new THREE.Vector3(1.4, 0.12, -0.5),
    ]);
    const routeGeo = new THREE.TubeGeometry(curve, 48, 0.035, 12, false);
    const routeMat = new THREE.MeshStandardMaterial({
      color: 0xff6b2b,
      emissive: 0xff6b2b,
      emissiveIntensity: 0.35,
      roughness: 0.3,
    });
    group.add(new THREE.Mesh(routeGeo, routeMat));

    [
      [-1.3, 0.15, 0.6, 0x063b47],
      [1.4, 0.15, -0.5, 0xff6b2b],
    ].forEach(([px, py, pz, col]) => {
      const pin = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 16, 16),
        new THREE.MeshStandardMaterial({ color: col as number, roughness: 0.3 })
      );
      pin.position.set(px as number, py as number, pz as number);
      group.add(pin);
    });

    // Machined Brass Compass
    const compass = new THREE.Group();
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.9,
      roughness: 0.2,
    });
    const caseMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 0.2, 36),
      brassMat
    );

    const dialCanvas = document.createElement('canvas');
    dialCanvas.width = 256;
    dialCanvas.height = 256;
    const dctx = dialCanvas.getContext('2d');
    if (dctx) {
      dctx.fillStyle = '#0f172a';
      dctx.fillRect(0, 0, 256, 256);
      dctx.strokeStyle = '#d4af37';
      dctx.lineWidth = 4;
      dctx.beginPath();
      dctx.arc(128, 128, 110, 0, Math.PI * 2);
      dctx.stroke();
      dctx.fillStyle = '#f8fafc';
      dctx.font = 'bold 24px sans-serif';
      dctx.textAlign = 'center';
      dctx.fillText('N', 128, 46);
      dctx.fillText('S', 128, 226);
      dctx.fillText('E', 216, 136);
      dctx.fillText('W', 40, 136);
    }
    const dialTex = new THREE.CanvasTexture(dialCanvas);
    dialTex.colorSpace = THREE.SRGBColorSpace;
    const dialMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 0.21, 32),
      new THREE.MeshStandardMaterial({ map: dialTex })
    );

    const needle = new THREE.Group();
    const nNorth = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.42, 4),
      new THREE.MeshStandardMaterial({ color: 0xef4444 })
    );
    nNorth.rotation.x = -Math.PI / 2;
    nNorth.position.z = -0.21;
    const nSouth = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.42, 4),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc })
    );
    nSouth.rotation.x = Math.PI / 2;
    nSouth.position.z = 0.21;
    needle.add(nNorth, nSouth);
    needle.position.y = 0.14;

    const crystal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.6, 0.02, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.25,
        roughness: 0.05,
        clearcoat: 1,
      })
    );
    crystal.position.y = 0.17;

    compass.add(caseMesh, dialMesh, needle, crystal);
    compass.position.set(1.25, 0.22, 0.95);
    group.add(compass);

    // Drag to inspect map & compass
    let dragging = false;
    let prevX = 0;
    let dragRot = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      dragRot += (e.clientX - prevX) * 0.008;
      prevX = e.clientX;
    };
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove);

    let frameId = 0;
    let t = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.025;
      needle.rotation.y = Math.sin(t) * 0.45;
      group.rotation.y = dragRot + Math.sin(t * 0.4) * 0.18;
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
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
      mapTex.dispose();
      dialTex.dispose();
      disposeEnv();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D folded terrain map, route arc, and brass compass"
      className="w-full h-full cursor-grab active:cursor-grabbing"
    />
  );
}
