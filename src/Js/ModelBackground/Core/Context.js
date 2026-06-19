import * as THREE from 'three';

import { CONFIG } from '../Config/Config.js';


//Types;;

export function createContext() {

  return {
    CONFIG,

    container: document.getElementById('scene-background'),

    scene: null,
    camera: null,
    renderer: null,
    clock: null,
    mapPivot: null,

    mapLoaded: false,
    mapMetrics: null,

    tourState: {
      currentIndex: 0,
      nextIndex: 0,
      progress: 0,
      phase: 'pause',
      pauseTimer: 0,
      ghostIntensity: 0,
    },

    baseFogNear: { value: 100 },
    baseFogFar: { value: 1200 },

    // Posição do objeto no mundo (coordenadas globais)
    // Ex: onde a câmera ou objeto está na cena inteira
    _worldPos: new THREE.Vector3(),

    // Direção ou ponto que o objeto está olhando no espaço global
    // Normalmente usado para "lookAt"
    _worldLook: new THREE.Vector3(),

    // Posição do objeto no espaço local (relativo ao pai)
    // Útil quando o objeto está dentro de um grupo ou outro objeto
    _localPos: new THREE.Vector3(),

    // Direção de olhar no espaço local
    // Antes de aplicar transformações do pai
    _localLook: new THREE.Vector3(),

    // Quaternion de origem (rotação atual)
    // Representa a rotação inicial antes de uma interpolação
    _fromQuat: new THREE.Quaternion(),

    _toQuat: new THREE.Quaternion(),


    _nextQuat: new THREE.Quaternion(),

    
    _lookMatrix: new THREE.Matrix4(),

    cameraBase: {
      position: new THREE.Vector3(),
      quaternion: new THREE.Quaternion(),
    },

    mouseState: {
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
    },

    heroParallax: document.querySelector('.hero-parallax'),

    ghostOverlay: null,
  };
}
