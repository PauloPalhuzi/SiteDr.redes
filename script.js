// ========== MENU MOBILE ==========
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    menu.classList.toggle('menu-active'); // Mostra/oculta o menu
    menuToggle.classList.toggle('active'); // Animação do botão hamburguer
  });

  // Fecha o menu ao clicar em qualquer link
  document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('menu-active');
      menuToggle.classList.remove('active');
    });
  });
}

// ========== FORMULÁRIO COM EMAILJS ==========
const contatoForm = document.getElementById('contato-form');

if (contatoForm) {
  contatoForm.addEventListener('submit', function (e) {
    e.preventDefault();

    emailjs.sendForm('SEU_SERVICE_ID', 'SEU_TEMPLATE_ID', this)
      .then(() => {
        alert('Mensagem enviada com sucesso!');
        contatoForm.reset();
      })
      .catch((error) => {
        alert('Erro ao enviar. Tente novamente.');
        console.error('Erro no envio:', error);
      });
  });
}

// ========== CARROSSEL AUTOMÁTICO DE IMAGENS ==========
const carouselImages = document.querySelectorAll('.carousel-image');
let currentIndex = 0;
const intervalTime = 4000; // Tempo em milissegundos

function showNextImage() {
  if (carouselImages.length === 0) return;

  carouselImages[currentIndex].classList.remove('active');
  currentIndex = (currentIndex + 1) % carouselImages.length;
  carouselImages[currentIndex].classList.add('active');
}

setInterval(showNextImage, intervalTime);

// ========== BOTÃO WHATSAPP ==========
const whatsappBtn = document.querySelector('.whatsapp-btn');

if (whatsappBtn) {
  whatsappBtn.addEventListener('click', function () {
    alert('Você será redirecionado para o WhatsApp!');
    // Dica: pode remover o alert se quiser deixar só o link funcionando direto.
  });
}

// ========== (OPCIONAL) SWIPER ==========
/*
// Ative este bloco se for usar Swiper.js e tiver o HTML correto
const swiper = new Swiper('.mySwiper', {
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});
*/
