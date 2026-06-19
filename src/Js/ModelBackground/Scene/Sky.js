import * as THREE from 'three';


//Services;;

export function applySky(ctx) {
  // Extrai as configs de cor do céu do objeto de contexto
  const { CONFIG, scene } = ctx;
  // topColor: cor do topo do céu, horizonColor: cor do horizonte, fogColor: cor da neblina
  const { topColor, horizonColor, fogColor } = CONFIG.sky;

  // o canvas é 512 x 2 pq o gradiente é vertical ent tanto faz a altura da textura pq o three js vai esticar na hora de aplicar dps 
  const canvas = document.createElement('canvas');
  canvas.width = 2;
  canvas.height = 512;

  // Obtém o contexto 2D do canvas para desenhar o gradiente
  const context = canvas.getContext('2d');
  
  // Cria um gradiente linear vertical (de cima para baixo)

  //site pra estudar criação de gradiente https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/createLinearGradient
 
 
  // Cria um gradiente linear no canvas.
  // Parâmetros: (x0, y0, x1, y1)
  // x0, y0: coordenadas do ponto inicial do gradiente (0, 0) = topo do canvas
  // x1, y1: coordenadas do ponto final do gradiente (0, 512) = base do canvas
  // Isso significa que o gradiente será desenhado de cima para baixo (vertical).
  const gradient = context.createLinearGradient(0, 0, 0, 512);

  // Define a cor no topo (posição 0) do gradiente usando o valor de topColor
  gradient.addColorStop(0, `#${topColor.toString(16).padStart(6, '0')}`);
  // Define a cor no final (posição 1) do gradiente usando o valor de horizonColor
  gradient.addColorStop(1, `#${horizonColor.toString(16).padStart(6, '0')}`);

  // Preenche o canvas inteiro com o gradiente criado
  context.fillStyle = gradient;
  context.fillRect(0, 0, 2, 512);

  // Cria uma textura do Three.js a partir do canvas com gradiente
  const texture = new THREE.CanvasTexture(canvas);
  // Garante que a textura use o espaço de cor sRGB (cores corretas nos monitores)
  texture.colorSpace = THREE.SRGBColorSpace;

  // Define o background da cena para o gradiente criado (céu estilizado)
  scene.background = texture;


  // Cria a neblina (fog) na cena.
  // Parâmetros do THREE.Fog:
  //   fogColor: cor da neblina, definida nas configs (CONFIG.sky.fogColor)
  //   100: distância inicial da neblina (objetos mais próximos que isso não são afetados)
  //   0: distância máxima da neblina (objetos a partir deste valor estão totalmente cobertos)
  scene.fog = new THREE.Fog(fogColor, 100, 0);
}
