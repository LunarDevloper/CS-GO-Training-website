const PopUpFrame = document.querySelector('.intro-warn');
const AcceptButton = PopUpFrame?.querySelector('.warn-button-accept');
const RejectButton = PopUpFrame?.querySelector('.warn-button-reject');

const COOKIE_CONSENT_KEY = 'csgo-cookie-consent';


/*
Eventos de mouse (além do click):

dblclick → clique duplo
mousedown → quando o botão do mouse é pressionado
mouseup → quando solta o botão
mouseenter → mouse entra no elemento (não propaga)
mouseleave → mouse sai do elemento
mouseover → parecido com mouseenter, mas propaga
mouseout → parecido com mouseleave
mousemove → mouse se movendo sobre o elemento

*/

/*
 === siginifa igualdade estrita

*/


//MainFrame;;

const module = {};

module._back = {};



function hidePopUp() {
  if (!PopUpFrame) return;
 
  PopUpFrame.style.display = 'none';
}


function CheckCookieConsent() {

  if (localStorage.getItem(COOKIE_CONSENT_KEY) !== null) {
    hidePopUp();
    return true;
  }
  
  return false;
}


function onConsent(value) {

  localStorage.setItem(COOKIE_CONSENT_KEY, value);
  CheckCookieConsent();
}


module._back.bindConnections = function() {

  // Este 'if' verifica se uma das variáveis AcceptButton ou RejectButton é "falsy" (ou seja, undefined, null, 0, '', false ou NaN).
  // Se qualquer uma delas NÃO estiver definida (por exemplo, se o elemento não foi encontrado na DOM), a função simplesmente retorna,
  // evitando erro ao tentar acessar métodos/propriedades de elementos inexistentes.
  // A sintaxe '!AcceptButton || !RejectButton' significa:
  //  - Se AcceptButton NÃO existir (negado pelo !), OU se RejectButton NÃO existir, então retorna.


  // || = or 

  //verifique se as variaveis sao validas
  if (!AcceptButton || !RejectButton) return;

  AcceptButton.addEventListener('click', () => {
    onConsent('true');
  });

  RejectButton.addEventListener('click', () => {
    onConsent('false');
  });
};


module.init = function() {

  if (!PopUpFrame) return;

  if (CheckCookieConsent()) return;

  module._back.bindConnections();
};


export default module;
