// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Dica: para alterar o WhatsApp facilmente em um só lugar, troque o número abaixo (DDI + DDD + número)
const WHATSAPP_NUMBER = '5555937447720';
const whatsappLink = document.getElementById('whatsappLink');

if (whatsappLink && WHATSAPP_NUMBER) {
  const message = encodeURIComponent(
    'Olá, gostaria de informações sobre atendimento com o Dr. Fábio Moro na Raimed.'
  );
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
