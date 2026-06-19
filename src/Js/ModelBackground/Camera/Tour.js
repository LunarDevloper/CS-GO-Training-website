import * as THREE from 'three';

import { easeInOut, getGhostIntensity } from '../Utils/Utils.js';
import { setGhostEffect } from '../Effects/Ghost.js';


//Services;;

export function shotToWorld(ctx, shot) {

  const { mapPivot, _worldPos, _worldLook } = ctx;

  _worldPos.set(shot.position.x, shot.position.y, shot.position.z);

  _worldLook.set(shot.lookAt.x, shot.lookAt.y, shot.lookAt.z);

  mapPivot.localToWorld(_worldPos);
  mapPivot.localToWorld(_worldLook);

  return {
    position: _worldPos.clone(),
    lookAt: _worldLook.clone(),
  };
}


export function getShotQuaternion(ctx, worldPosition, worldLookAt, target) {

   const { camera, _lookMatrix } = ctx;

  _lookMatrix.lookAt(worldPosition, worldLookAt, camera.up);


  return target.setFromRotationMatrix(_lookMatrix);
}


export function applyCameraTransform(ctx, worldPosition, quaternion) {

   const { cameraBase } = ctx;

  cameraBase.position.copy(worldPosition);

   cameraBase.quaternion.copy(quaternion);

  applyCameraFromBase(ctx);
}


export function getParallaxStrength(ctx) {

  const { tourState } = ctx;

  if (tourState.phase === 'moving') {
    return 1 - tourState.ghostIntensity * 0.85;
  }

  return 1;
}


export function applyCameraFromBase(ctx) {

  const { CONFIG, camera, cameraBase, mouseState } = ctx;

   camera.position.copy(cameraBase.position);
  camera.quaternion.copy(cameraBase.quaternion);

   if (!CONFIG.mouseParallax.enabled) return;



  const mp = CONFIG.mouseParallax;

   const strength = getParallaxStrength(ctx);

   camera.rotateY(mouseState.currentX * mp.cameraRotateY * strength);
  camera.rotateX(-mouseState.currentY * mp.cameraRotateX * strength);
}


export function applyShot(ctx, shot) {

  const { _nextQuat } = ctx;
   const world = shotToWorld(ctx, shot);

  getShotQuaternion(ctx, world.position, world.lookAt, _nextQuat);
   applyCameraTransform(ctx, world.position, _nextQuat);
}


export function initCameraTour(ctx) {

  const { CONFIG, tourState } = ctx;
    const { shots } = CONFIG.cameraTour;

  if (!shots.length) return;

   tourState.currentIndex = 0;
   tourState.nextIndex = shots.length > 1 ? 1 : 0;
  tourState.progress = 0;
  tourState.phase = 'pause';
   tourState.pauseTimer = 0;
  tourState.ghostIntensity = 0;

  setGhostEffect(ctx, 0);
  applyShot(ctx, shots[0]);
}


export function updateCameraTour(ctx, delta) {

  const { CONFIG, mapLoaded, tourState, _fromQuat, _toQuat, _nextQuat } = ctx;

  if (!CONFIG.cameraTour.enabled || !mapLoaded) return;

  
  const tour = CONFIG.cameraTour;
  const { shots } = tour;

  if (shots.length === 0) return;

  if (shots.length === 1) {
    applyShot(ctx, shots[0]);

    return;
  }

  if (tourState.phase === 'pause') {

    setGhostEffect(ctx, 0);

    tourState.pauseTimer += delta;

    if (tourState.pauseTimer >= tour.pauseAtShot) {
      tourState.phase = 'moving';
       tourState.progress = 0;


       tourState.pauseTimer = 0;
    }

    return;
  }

  tourState.progress += delta / tour.transitionDuration;
   const t = Math.min(tourState.progress, 1);

   setGhostEffect(ctx, getGhostIntensity(t));


   const from = shots[tourState.currentIndex];

  const to = shots[tourState.nextIndex];


   const fromWorld = shotToWorld(ctx, from);
  const toWorld = shotToWorld(ctx, to);



  getShotQuaternion(ctx, fromWorld.position, fromWorld.lookAt, _fromQuat);


  getShotQuaternion(ctx, toWorld.position, toWorld.lookAt, _toQuat);


  if (tour.snapTransition) {
    const rotateT = easeInOut(t);

    _nextQuat.slerpQuaternions(_fromQuat, _toQuat, rotateT);



    const pos = t < 0.5 ? fromWorld.position : toWorld.position;
    applyCameraTransform(ctx, pos, _nextQuat);


  } else {
    

    const lookT = easeInOut(Math.min(t / tour.lookBlendStart, 1));
     const moveT = t <= tour.moveBlendStart
      ? 0
      : easeInOut((t - tour.moveBlendStart) / (1 - tour.moveBlendStart));


     const nextPos = fromWorld.position.clone();


    if (moveT > 0) {
      nextPos.x = THREE.MathUtils.lerp(fromWorld.position.x, toWorld.position.x, moveT);
      nextPos.z = THREE.MathUtils.lerp(fromWorld.position.z, toWorld.position.z, moveT);
      nextPos.y = THREE.MathUtils.lerp(fromWorld.position.y, toWorld.position.y, moveT);
    }


     _nextQuat.slerpQuaternions(_fromQuat, _toQuat, lookT + (moveT * (1 - lookT)));
    applyCameraTransform(ctx, nextPos, _nextQuat);
  }

  if (tourState.progress >= 1) {

    applyShot(ctx, to);

    setGhostEffect(ctx, 0);

    tourState.currentIndex = tourState.nextIndex;
    tourState.nextIndex = (tourState.nextIndex + 1) % shots.length;

    
    tourState.phase = 'pause';
    tourState.progress = 0;
  }
}
