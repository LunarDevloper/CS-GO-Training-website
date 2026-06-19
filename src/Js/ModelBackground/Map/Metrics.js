import * as THREE from 'three';


//Services;;

export function sizeFogNear(ctx) {

  const { CONFIG, mapMetrics, baseFogNear } = ctx;

  return mapMetrics
    ? mapMetrics.size.y * CONFIG.fog.nearMultiplier
    : baseFogNear.value;
}


export function sizeFogFar(ctx) {

  const { CONFIG, mapMetrics, baseFogFar } = ctx;

  return mapMetrics
    ? mapMetrics.size.z * CONFIG.fog.farMultiplier
    : baseFogFar.value;
}


export function getMapMetrics(ctx, object) {

  const { CONFIG } = ctx;

  const box = new THREE.Box3().setFromObject(object);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());

  object.position.sub(center);
  object.updateMatrixWorld(true);

  const centeredBox = new THREE.Box3().setFromObject(object);

  return {
    size,
    floorY: centeredBox.min.y,
    eyeBaseY: centeredBox.min.y + (size.y * CONFIG.camera.eyeHeightRatio),
  };
}


export function applyCameraSettings(ctx) {

  const { CONFIG, mapMetrics, camera, scene } = ctx;

  if (!mapMetrics) return;

  const { size } = mapMetrics;

  camera.near = CONFIG.camera.near;
  camera.far = size.z * CONFIG.camera.farMultiplier;
  camera.updateProjectionMatrix();

  scene.fog.near = sizeFogNear(ctx);
  scene.fog.far = sizeFogFar(ctx);
  scene.fog.color.setHex(CONFIG.sky.fogColor);
}
