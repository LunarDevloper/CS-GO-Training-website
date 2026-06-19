//Config;;

export const CONFIG = {

  model: {
    path: './src/Assets/de_dust2_-_cs_map.glb',
    scale: 1.5,
  },

  camera: {
    fov: 90,
    near: 0.1,
    farMultiplier: 2,
    eyeHeightRatio: 0.1,
  },

  cameraTour: {
    enabled: true,
    pauseAtShot: 2.5,
    transitionDuration: 5,
    lookBlendStart: 0.35,
    moveBlendStart: 0.35,
    snapTransition: true,

    ghostEffect: {
      enabled: true,
      maxOpacity: 0.6,
      blurPx: 20,
      saturate: 0.55,
      brightness: 1.18,
      fogPulse: 0.45,
    },

    shots: [
      {
        position: { x: -24.69, y: 2.63, z: 27.54 },
        lookAt: { x: -171.79, y: -110.38, z: -436.78 },
      },
      {
        position: { x: -21.65, y: 1.95, z: -31.32 },
        lookAt: { x: -397.33, y: -185.37, z: 240.30 },
      },
      {
        position: { x: 8.32, y: -0.01, z: 16.05 },
        lookAt: { x: -229.81, y: 46.93, z: -421.09 },
      },
    ],
  },

  fog: {
    nearMultiplier: 0.5,
    farMultiplier: 0.6,
  },

  sky: {
    topColor: 0x5a9fd4,
    horizonColor: 0xf0d9a8,
    fogColor: 0xf0d9a8,
  },

  map: {
    rotationSpeed: 0.00025,
    rotationEnabled: true,
  },

  mouseParallax: {
    enabled: true,
    smoothness: 5,
    cameraRotateX: 0.06,
    cameraRotateY: 0.09,
    heroTiltX: 11,
    heroTiltY: 8,
  },

};
