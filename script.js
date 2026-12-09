const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('lead-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    'Olá, VPrime! Gostaria de solicitar uma avaliação.',
    '',
    `Nome: ${data.get('nome')}`,
    `Telefone: ${data.get('telefone')}`,
    `Tipo de imóvel: ${data.get('imovel')}`,
    `Solução de interesse: ${data.get('solucao')}`,
    `Mais detalhes: ${data.get('mensagem') || 'Não informado'}`
  ].join('\n');
  window.open(`https://wa.me/5511974244547?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
