import { applyCameraSettings } from '../Map/Metrics.js';


//Services;;

export function createGhostOverlay() {

  const ghostOverlay = document.createElement('div');
  ghostOverlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    opacity: 0;
    background:
      radial-gradient(circle at 50% 45%, rgba(235, 245, 255, 0.42), rgba(15, 22, 40, 0.08) 55%, rgba(15, 22, 40, 0.35) 100%);
    mix-blend-mode: screen;
    will-change: opacity, backdrop-filter;
  `;

  document.body.appendChild(ghostOverlay);

  return ghostOverlay;
}


export function setGhostEffect(ctx, intensity) {

  const { CONFIG, tourState, ghostOverlay, renderer, mapMetrics, scene } = ctx;

  tourState.ghostIntensity = intensity;

  const ghost = CONFIG.cameraTour.ghostEffect;

  if (!ghost.enabled || intensity <= 0.001) {
    ghostOverlay.style.opacity = '0';
    ghostOverlay.style.backdropFilter = 'blur(0px)';
    renderer.domElement.style.filter = '';
    applyCameraSettings(ctx);
    return;
  }

  const blur = intensity * ghost.blurPx;

  ghostOverlay.style.opacity = String(intensity * ghost.maxOpacity);
  ghostOverlay.style.backdropFilter = `blur(${blur}px)`;

  renderer.domElement.style.filter = [
    `blur(${blur * 0.35}px)`,
    `saturate(${1 - ((1 - ghost.saturate) * intensity)})`,
    `brightness(${1 + ((ghost.brightness - 1) * intensity)})`,
  ].join(' ');

  if (mapMetrics && scene.fog) {
    const fogNear = sizeFogNearFromCtx(ctx);
    const fogFar = sizeFogFarFromCtx(ctx);

    scene.fog.near = fogNear * (1 - intensity * ghost.fogPulse);
    scene.fog.far = fogFar * (1 - intensity * ghost.fogPulse * 0.35);
  }
}


function sizeFogNearFromCtx(ctx) {
  const { CONFIG, mapMetrics, baseFogNear } = ctx;
  return mapMetrics
    ? mapMetrics.size.y * CONFIG.fog.nearMultiplier
    : baseFogNear.value;
}


function sizeFogFarFromCtx(ctx) {
  const { CONFIG, mapMetrics, baseFogFar } = ctx;
  return mapMetrics
    ? mapMetrics.size.z * CONFIG.fog.farMultiplier
    : baseFogFar.value;
}
