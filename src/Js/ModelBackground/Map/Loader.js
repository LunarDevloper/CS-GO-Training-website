import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { getMapMetrics, applyCameraSettings } from './Metrics.js';
import { initCameraTour } from '../Camera/Tour.js';


//Services;;

export function setupMapCamera(ctx, object) {

  ctx.mapMetrics = getMapMetrics(ctx, object);
  applyCameraSettings(ctx);
  initCameraTour(ctx);
}


export function onModelLoaded(ctx, gltf) {

  const { CONFIG, mapPivot } = ctx;
  const object = gltf.scene;
  const scale = CONFIG.model.scale;

  object.scale.set(scale, scale, scale);

  setupMapCamera(ctx, object);

  mapPivot.add(object);

  ctx.mapLoaded = true;
}


export function loadMap(ctx) {

  const { CONFIG } = ctx;
  const gltfLoader = new GLTFLoader();

  gltfLoader.load(
    CONFIG.model.path,
    (gltf) => {
      window.dispatchEvent(new CustomEvent('map-loaded'));
      onModelLoaded(ctx, gltf);
    },
    (xhr) => {
      if (!xhr.total) return;

      const percent = (xhr.loaded / xhr.total) * 100;

      window.dispatchEvent(new CustomEvent('map-load-progress', {
        detail: { percent },
      }));
    },
    (error) => {
      console.error('Erro ao carregar modelo:', error);
      window.dispatchEvent(new CustomEvent('map-loaded'));
    }
  );
}
