import { createContext } from './Core/Context.js';
import { setupScene } from './Scene/Setup.js';
import { applySky } from './Scene/Sky.js';
import { setupLighting } from './Scene/Lighting.js';
import { createGhostOverlay } from './Effects/Ghost.js';
import { bindMouseParallax, updateMouseParallax } from './Camera/Parallax.js';
import { updateCameraTour } from './Camera/Tour.js';
import { loadMap } from './Map/Loader.js';

//importar os modulos (deixei o codigo dividido pra organizar)

//MainFrame;;

const module = {};

module._ctx = null;
module._back = {};
module._running = false;


module._back.onResize = function() {

  const ctx = module._ctx;
  const { camera, renderer } = ctx;


  const w = window.innerWidth // basicamente o vw do css ;
  const h = window.innerHeight // basicamente o vh do css;

  camera.aspect = w / h // aspect ratio do css;
  camera.updateProjectionMatrix(); // atualiza a matriz de projeção da camera;

  renderer.setSize(w, h); // define o tamanho do renderer;
};


module._back.animate = function() {
  if (!module._running) return; // verifica se a animacao j

  requestAnimationFrame(module._back.animate);

  const ctx = module._ctx;
  const { CONFIG, clock, mapPivot, renderer, scene, camera } = ctx;
  const delta = clock.getDelta();

  updateCameraTour(ctx, delta);
  updateMouseParallax(ctx, delta);

  if (ctx.mapLoaded && CONFIG.map.rotationEnabled && !CONFIG.cameraTour.enabled) {
    mapPivot.rotation.y += CONFIG.map.rotationSpeed;
  }

  renderer.render(scene, camera);
};


module._back.bindConnections = function() {

  const ctx = module._ctx;

  window.addEventListener('resize', module._back.onResize);

  bindMouseParallax(ctx);
};


module._back.setupScene = function() {

  const ctx = module._ctx;

  setupScene(ctx);
  applySky(ctx);
  setupLighting(ctx);

  ctx.ghostOverlay = createGhostOverlay();
};


module.init = function() {

  if (module._running) return;

  module._ctx = createContext();
  module._back.setupScene();
  module._back.bindConnections();

  loadMap(module._ctx);

  module._running = true;
  module._back.animate();
};


module.destroy = function() {

  module._running = false;
  module._ctx = null;
};


export default module;
