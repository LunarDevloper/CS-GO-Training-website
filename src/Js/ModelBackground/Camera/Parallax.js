import { applyCameraFromBase } from './Tour.js';


//Services;;

export function updateMouseParallax(ctx, delta) {

  const { CONFIG, mouseState, heroParallax } = ctx;

  if (!CONFIG.mouseParallax.enabled) return;

  const smoothness = CONFIG.mouseParallax.smoothness;
  const lerpFactor = 1 - Math.exp(-smoothness * delta);

  mouseState.currentX += (mouseState.targetX - mouseState.currentX) * lerpFactor;
  mouseState.currentY += (mouseState.targetY - mouseState.currentY) * lerpFactor;

  applyCameraFromBase(ctx);

  if (!heroParallax) return;

  const mp = CONFIG.mouseParallax;
  const tiltX = mouseState.currentX * mp.heroTiltX;
  const tiltY = -mouseState.currentY * mp.heroTiltY;

  heroParallax.style.setProperty('--tilt-x', `${tiltX}deg`);
  heroParallax.style.setProperty('--tilt-y', `${tiltY}deg`);
}


export function bindMouseParallax(ctx) {

  window.addEventListener('mousemove', (event) => {
    ctx.mouseState.targetX = (event.clientX / window.innerWidth) * 2 - 1;
    ctx.mouseState.targetY = (event.clientY / window.innerHeight) * 2 - 1;
  });
}
