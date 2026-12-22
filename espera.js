// Endereço do "App da Web" do Google Apps Script que grava na planilha.
// Veja o passo a passo no arquivo COMO-LIGAR-A-PLANILHA.txt e cole o endereço aqui.
const URL_PLANILHA = 'https://script.google.com/macros/s/AKfycbzZ2VvdDsiYtP2jnQGnRXp-qVjxd5Zcn4BAxM6AhwTnmZ9ALJ3oNQf2lmKH7L5cBPId/exec';

const form = document.getElementById('form-espera');
const msg = document.getElementById('msg');
const botao = form.querySelector('button');

function mostrar(tipo, texto) {
  msg.className = 'msg ' + tipo;
  msg.textContent = texto;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const dados = new FormData(form);
  const nome = dados.get('nome').trim();
  const celular = dados.get('celular').trim();
  const email = dados.get('email').trim();

  if (!nome || !celular || !email) return mostrar('erro', 'Preencha nome, celular e e-mail.');
  if (celular.replace(/\D/g, '').length < 10) return mostrar('erro', 'Digite o celular com DDD.');
  if (!form.email.checkValidity()) return mostrar('erro', 'Confira o e-mail digitado.');
  if (dados.get('site')) return mostrar('ok', 'Pronto! Você está na lista de espera.');
  if (!URL_PLANILHA) return mostrar('erro', 'O formulário ainda não está ligado à planilha. Fale com o Gabriel pelo WhatsApp.');

  botao.disabled = true;
  botao.textContent = 'Enviando...';
  try {
    await fetch(URL_PLANILHA, {
      method: 'POST',
      mode: 'no-cors',
      body: new URLSearchParams({ nome, celular, email, produto: dados.get('produto') })
    });
    form.reset();
    mostrar('ok', 'Pronto, ' + nome.split(' ')[0] + '! Você está na lista de espera. Vamos te avisar pelo celular ou e-mail.');
  } catch (err) {
    mostrar('erro', 'Não foi possível enviar agora. Verifique sua internet e tente de novo.');
  } finally {
    botao.disabled = false;
    botao.textContent = 'Entrar na lista de espera';
  }
});
