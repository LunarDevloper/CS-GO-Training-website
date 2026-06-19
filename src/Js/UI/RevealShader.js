//MainFrame;;

const module = {};

module._back = {};

module._isRevealed = false;


module._position = {
  currentX: window.innerWidth / 2,
  currentY: window.innerHeight / 2,
  targetX: window.innerWidth / 2,
  targetY: window.innerHeight / 2,
};

module._back.setRevealPosition = function(x, y) {
  module._position.targetX = x;
  module._position.targetY = y;
};

module._back.setRevealToButton = function(button) {
  const rect = button.getBoundingClientRect();
  const x = rect.left + (rect.width / 2);
  const y = rect.top + (rect.height / 2);
  module._back.setRevealPosition(x, y);
};

// anima posição e aplica nas variáveis CSS que são animadas usando o @property
module._back.renderRevealPosition = function() {
  const pos = module._position;
  pos.currentX += (pos.targetX - pos.currentX) * 0.12;
  pos.currentY += (pos.targetY - pos.currentY) * 0.12;
  document.documentElement.style.setProperty('--shader-reveal-x', `${pos.currentX}px`);
  document.documentElement.style.setProperty('--shader-reveal-y', `${pos.currentY}px`);
  requestAnimationFrame(module._back.renderRevealPosition);
};

// mostra efeito de shader
module._back.peek = function(button) {
  if (module._isRevealed) return;
  module._back.setRevealToButton(button);
  document.body.classList.add('shader-peek');
};

// esconde efeito de shader
module._back.closePeek = function() {
  if (module._isRevealed) return;
  document.body.classList.remove('shader-peek');
};

// revela tudo, efeito permanente
module._back.revealAll = function() {
  module._isRevealed = true;
  document.body.classList.remove('shader-peek');
  document.body.classList.add('shader-revealed');
};

// conecta eventos do botão
module._back.bindConnections = function() {
  const MiddleButton = document.querySelector('.btn-slot');
  if (!MiddleButton) return;
  module._back.setRevealToButton(MiddleButton);

  // hover
  MiddleButton.addEventListener('mouseenter', () => {
    module._back.peek(MiddleButton);
  });

  // move (só se ele estiver visivel)
  MiddleButton.addEventListener('mousemove', (event) => {
    if (module._isRevealed) return;
    module._back.setRevealPosition(event.clientX, event.clientY);
  });

  // fecha a shader quando o mouse sai do botão
  MiddleButton.addEventListener('mouseleave', () => {
    module._back.closePeek();
  });

  // click revela tudo
  MiddleButton.addEventListener('click', (event) => {
    event.preventDefault();//evita o comportamento padrão do botão ent tipo se tiver href ele nao vai ativar
    module._back.revealAll();
  });
};

// inicia animação e eventos
module.init = function() {
  module._back.renderRevealPosition();
  module._back.bindConnections();
};

export default module;
