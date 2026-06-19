import * as THREE from 'three';


//Services;;

export function setupLighting(ctx) {

  const { scene } = ctx; // cira a constate sceene apartir do contexto 

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  // Cria uma luz direcional (semelhante ao sol).
  // Parâmetros de THREE.DirectionalLight:
  //   0xfff4e0 -> cor da luz (tom amarelo suave, como luz solar) hexadecimal (a cor )
  //   1.2      -> intensidade da luz (quanto maior, mais forte a iluminação)
  const sun = new THREE.DirectionalLight(0xfff4e0, 1.2);

  // Define a posição da luz direcional no espaço 3D (x, y, z) 
  // (200, 300, 100) deixa a luz "vindo de cima e de lado", criando sombras realistas.
  sun.position.set(200, 300, 100);

  // Adiciona a luz criada à cena para que ela ilumine os objetos do ambiente.
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0x9bbcff, 0.4);
  fill.position.set(-150, 80, -150);
  scene.add(fill);


  
}
