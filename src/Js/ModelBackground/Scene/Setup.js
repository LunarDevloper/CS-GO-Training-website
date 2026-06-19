import * as THREE from 'three';


//Services;;

export function setupScene(ctx) {

  const { CONFIG, container } = ctx;

  const scene = new THREE.Scene();
  // Cria uma nova câmera em perspectiva.
  // Parâmetros:
  // CONFIG.camera.fov         -> Field of View (campo de visão em graus) da câmera.
  // window.innerWidth / window.innerHeight -> Aspect Ratio (proporção largura/altura da tela).
  // CONFIG.camera.near        -> Distância do plano mais próximo visível pela câmera.
  // 8000                      -> Distância do plano mais distante visível pela câmera.
  const camera = new THREE.PerspectiveCamera(
    CONFIG.camera.fov,
    window.innerWidth / window.innerHeight,
    CONFIG.camera.near,
    8000
  );

  // Cria o renderizador WebGL, que será responsável por desenhar a cena 3D na tela.
  // Parâmetros:
  // antialias: true  -> Suaviza as bordas dos objetos (anti-aliasing), deixando a imagem menos serrilhada.
  // alpha: false     -> O fundo do canvas não será transparente, ou seja, será opaco.
  const renderer = new THREE.WebGLRenderer({
    antialias: true, // especie de anti aliasing deixa true fodase ,
    alpha: false, // fundo do canvas nao sera transparente, ou seja, sera opaco.
  });

  // Ajusta a proporção de pixels do renderizador para corresponder ao dispositivo, mas limita para até 2.
  // Isso evita uso excessivo de recursos em telas de alta densidade (como 4K), mantendo boa qualidade visual.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Define o tamanho do canvas de renderização para preencher toda a janela.
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Configura o espaço de cor de saída para SRGB, garantindo que as cores fiquem corretas nos monitores modernos.

  /* 
  Textura de cor vem em sRGB
  O Three.js converte isso pra Linear ( olho humando nao percebe a luz linearmente)
  Faz os cálculos de iluminação
  Converte de volta pra sRGB
  Manda pro monitor

  o meu arquivo gltf vem com textura junto
  */
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  container.appendChild(renderer.domElement); // adiciona o canvas do renderer ao container;

  const clock = new THREE.Clock(); // cria um novo relógio para controlar o tempo de animação;
  const mapPivot = new THREE.Group();

  scene.add(mapPivot);

  ctx.scene = scene;
  ctx.camera = camera;
  ctx.renderer = renderer;
  ctx.clock = clock;
  ctx.mapPivot = mapPivot;
}
