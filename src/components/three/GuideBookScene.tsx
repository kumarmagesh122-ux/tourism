import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function GuideBookScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      canvas.clientWidth / Math.max(canvas.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.15, 5.1);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

    scene.add(new THREE.AmbientLight(0xffffff, 0.92));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
    dirLight.position.set(3, 5, 5);
    scene.add(dirLight);

    // Crisp Illustrated Cover Texture via Canvas2D
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 512;
    texCanvas.height = 700;
    const ctx = texCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 700);
      grad.addColorStop(0, '#38bdf8');
      grad.addColorStop(0.5, '#0369a1');
      grad.addColorStop(1, '#042932');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 700);

      // Sun circle on cover
      ctx.fillStyle = 'rgba(255, 226, 138, 0.88)';
      ctx.beginPath();
      ctx.arc(385, 195, 56, 0, Math.PI * 2);
      ctx.fill();

      // Layered mountain silhouettes
      ctx.fillStyle = '#075985';
      ctx.beginPath();
      ctx.moveTo(0, 560);
      ctx.lineTo(120, 410);
      ctx.lineTo(245, 520);
      ctx.lineTo(395, 360);
      ctx.lineTo(512, 480);
      ctx.lineTo(512, 700);
      ctx.lineTo(0, 700);
      ctx.fill();

      ctx.fillStyle = '#042932';
      ctx.beginPath();
      ctx.moveTo(0, 620);
      ctx.lineTo(155, 455);
      ctx.lineTo(285, 575);
      ctx.lineTo(415, 415);
      ctx.lineTo(512, 590);
      ctx.lineTo(512, 700);
      ctx.lineTo(0, 700);
      ctx.fill();

      // Typography
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 54px Georgia, serif';
      ctx.fillText('Explore', 48, 128);
      ctx.fillText('the World', 48, 190);

      ctx.fillStyle = '#FF6B2B';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('WHERETO • 2027 EDITION', 48, 245);

      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '500 18px sans-serif';
      ctx.fillText('48 Hidden Places & Packing Maps', 48, 645);
    }

    const coverTex = new THREE.CanvasTexture(texCanvas);
    coverTex.colorSpace = THREE.SRGBColorSpace;

    const coverMat = new THREE.MeshStandardMaterial({
      map: coverTex,
      roughness: 0.34,
      metalness: 0.08,
    });
    const pagesMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.72,
    });
    const spineMat = new THREE.MeshStandardMaterial({
      color: 0x042932,
      roughness: 0.45,
    });

    const book = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 2.9, 0.34),
      [pagesMat, spineMat, pagesMat, pagesMat, coverMat, spineMat]
    );
    book.rotation.set(0.14, -0.42, -0.07);
    scene.add(book);

    let targetX = -0.42;
    let targetY = 0.14;
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      targetX = -0.42 + nx * 0.9;
      targetY = 0.14 + ny * 0.5;
    };
    canvas.addEventListener('mousemove', onMove);

    let frameId = 0;
    let t = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.02;
      book.position.y = Math.sin(t) * 0.05;
      book.rotation.y += (targetX - book.rotation.y) * 0.08;
      book.rotation.x += (targetY - book.rotation.x) * 0.08;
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
      canvas.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', handleResize);
      coverTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D 2027 Whereto Travel Guide hardcover book"
      className="w-full h-full cursor-pointer"
    />
  );
}
