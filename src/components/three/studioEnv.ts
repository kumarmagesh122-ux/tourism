import * as THREE from 'three';

/**
 * Generates an equirectangular studio reflection map with high-contrast softbox
 * highlights and rich dark-slate/golden horizon bands so metallic aluminum,
 * clearcoated polycarbonate, and glass lenses show crisp commercial speculars.
 */
export function applyStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  variant: 'sunset' | 'luxury-studio' = 'sunset'
): () => void {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = variant === 'luxury-studio' ? 1.05 : 1.12;

  const envCanvas = document.createElement('canvas');
  envCanvas.width = 512;
  envCanvas.height = 256;
  const ctx = envCanvas.getContext('2d');
  if (ctx) {
    if (variant === 'luxury-studio') {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(0.28, '#334155');
      grad.addColorStop(0.48, '#f8fafc');
      grad.addColorStop(0.56, '#fde6ba');
      grad.addColorStop(0.75, '#1e293b');
      grad.addColorStop(1, '#0b1120');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 256);

      // Crisp overhead softbox strip
      ctx.fillStyle = 'rgba(255, 255, 255, 0.98)';
      ctx.fillRect(80, 18, 220, 36);

      // Warm golden rim softbox on right
      const warmBox = ctx.createRadialGradient(410, 115, 6, 410, 115, 85);
      warmBox.addColorStop(0, 'rgba(255, 214, 145, 1)');
      warmBox.addColorStop(0.45, 'rgba(255, 178, 92, 0.65)');
      warmBox.addColorStop(1, 'rgba(255, 178, 92, 0)');
      ctx.fillStyle = warmBox;
      ctx.fillRect(300, 20, 212, 200);
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.35, '#9fd8ff');
      grad.addColorStop(0.55, '#fff3d1');
      grad.addColorStop(0.72, '#d8e6f0');
      grad.addColorStop(1, '#304352');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 256);

      const sun = ctx.createRadialGradient(380, 75, 4, 380, 75, 72);
      sun.addColorStop(0, 'rgba(255,255,255,1)');
      sun.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, 512, 256);
    }
  }

  const tex = new THREE.CanvasTexture(envCanvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromEquirectangular(tex);
  scene.environment = envTarget.texture;

  tex.dispose();
  pmrem.dispose();

  return () => {
    envTarget.dispose();
  };
}
