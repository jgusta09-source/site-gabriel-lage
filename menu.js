// Abre e fecha o menu no celular.
document.addEventListener('DOMContentLoaded', () => {
  const botao = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  if (!botao || !menu) return;

  const definir = (aberto) => {
    menu.classList.toggle('aberto', aberto);
    botao.setAttribute('aria-expanded', String(aberto));
  };

  botao.addEventListener('click', () => definir(!menu.classList.contains('aberto')));
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) definir(false);
  });
});