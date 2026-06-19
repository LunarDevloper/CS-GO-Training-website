const LoadingScreen = document.querySelector('.loading-screen');
const LoadingBarFill = document.querySelector('.loading-bar-fill');
const LoadingPercent = document.querySelector('.loading-percent');
const LoadingLabel = document.querySelector('.loading-label');


//MainFrame;;

const module = {};

module._back = {};
module._isDone = false;
module._mapLoaded = false;
module._progress = 0;
module._targetProgress = 0;
module._simulatedProgress = 0;


//usar o math.clamp pra decidir a % do loading
module._back.clampProgress = function(value) {

  return Math.min(100, Math.max(0, value));
};


module._back.setTargetProgress = function(value) {

  module._targetProgress = module._back.clampProgress(value);
};


module._back.renderProgress = function() {
  if (!LoadingBarFill || !LoadingPercent) return;

  //module._progress 'e um numero de 0 a 100, ai o parent da barra , tem o  tamanho inteiro , ai por exemplo 50% e so clocar 50% de tamanho pra sincronizar a barra
  LoadingBarFill.style.width = `${module._progress}%`;

  //arrendonda o numero antes de exibir para evitar varias casas decimais
  LoadingPercent.textContent = `${Math.round(module._progress)}%`;
};


//chamado a cada frame durante o carregamento
module._back.tick = function() {
  // Se o loading foi finalizado, não faz mais nada.
  if (module._isDone) return;

  // Se o mapa não terminou de carregar, simula o progresso até 88%.
  if (!module._mapLoaded) {
    module._simulatedProgress = Math.min(88, module._simulatedProgress + 0.35);
  }

  // Define o objetivo do progresso: 100% se carregou, senão o maior entre o progresso real e o simulado.
  const goal = module._mapLoaded
    ? 100
    : Math.max(module._targetProgress, module._simulatedProgress);

  // Aproxima o progresso atual do objetivo, suavizando a animação.
  module._progress += (goal - module._progress) * 0.12;

  // Se carregou e já está acima de 99.5%, marca como 100%, renderiza e termina.
  if (module._mapLoaded && module._progress >= 99.5) {
    module._progress = 100;
    module._back.renderProgress();
    module._back.finish();
    return;
  }

  // Atualiza a barra de progresso e agenda a próxima atualização para o próximo frame.
  module._back.renderProgress();
  requestAnimationFrame(module._back.tick);
};


module._back.finish = function() {

  if (module._isDone || !LoadingScreen) return;

  module._isDone = true;

  if (LoadingLabel) {
    LoadingLabel.textContent = 'Pronto';
  }

  window.setTimeout(() => {
    LoadingScreen.classList.add('loading-screen--hidden');
    LoadingScreen.setAttribute('aria-busy', 'false');
  }, 420);
};


module._back.onMapProgress = function(event) {

  const percent = event.detail?.percent ?? 0;

  module._back.setTargetProgress(percent);
};


module._back.onMapLoaded = function() {

  module._mapLoaded = true;
  module._back.setTargetProgress(100);
};


module._back.bindConnections = function() {

  window.addEventListener('map-load-progress', module._back.onMapProgress);
  window.addEventListener('map-loaded', module._back.onMapLoaded);
};


module.init = function() {

  if (!LoadingScreen) return;

  module._back.bindConnections();
  module._back.renderProgress();
  module._back.tick();
};


export default module;
