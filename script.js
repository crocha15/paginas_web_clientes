// ========================================
// C&Q S.A.S - JavaScript
// ========================================

// Navbar scroll effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenuBtn.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuBtn.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Image modal functionality
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');

function openModal(src, title) {
  modal.classList.add('active');
  modalImage.src = src;
  modalImage.alt = title;
  modalCaption.textContent = title;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on backdrop click
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});

/*
// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get('name');
  const email = formData.get('email');
  const phone = formData.get('phone') || 'No proporcionado';
  const company = formData.get('company') || 'No proporcionada';
  const message = formData.get('message');

  // Construct WhatsApp message
  const whatsappMessage = `¡Hola! Soy ${name}.

📧 Email: ${email}
📞 Teléfono: ${phone}
🏢 Empresa: ${company}

📝 Mensaje:
${message}`;

  // Open WhatsApp with pre-filled message
  const whatsappUrl = `https://wa.me/573001234567?text=${encodeURIComponent(whatsappMessage)}`;
  window.open(whatsappUrl, '_blank');

  // Show success message
  alert('¡Gracias por contactarnos! Te redirigiremos a WhatsApp para completar tu mensaje.');

  // Reset form
  contactForm.reset();
});
*/

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Animate elements on scroll
document.querySelectorAll('.service-card, .feature-card, .stat-card, .gallery-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});


// Carrusel de imágenes para proyectos

let currentProject = 0;
let currentIndex = 0;

// Carruseles por proyecto — aquí agregas tus fotos reales
const carousels = {
  1: ["images/proyecto1_1.jpg", "images/proyecto1_2.jpg", "images/proyecto1_3.jpg"],
  2: ["img/proyecto2_1.jpg", "img/proyecto2_2.jpg"],
  3: ["img/proyecto3_1.jpg", "img/proyecto3_2.jpg", "img/proyecto3_3.jpg", "img/proyecto3_4.jpg"],
  4: ["img/proyecto4_1.jpg"]
};

function openCarousel(project) {
  currentProject = project;
  currentIndex = 0;
  document.getElementById("carouselImage").src = carousels[project][0];
  document.getElementById("carouselModal").style.display = "flex";
}

function closeCarousel() {
  document.getElementById("carouselModal").style.display = "none";
}

function nextImage() {
  currentIndex = (currentIndex + 1) % carousels[currentProject].length;
  document.getElementById("carouselImage").src = carousels[currentProject][currentIndex];
}

function prevImage() {
  currentIndex = (currentIndex - 1 + carousels[currentProject].length)
    % carousels[currentProject].length;
  document.getElementById("carouselImage").src = carousels[currentProject][currentIndex];
}


// Carrusel infinito de logos de clientes

// JavaScript opcional para ajustar la animación según el ancho del contenido y permitir cambiar sentido dinámicamente.
(function () {
    const track = document.getElementById('track');
    // Si quieres invertir la dirección (derecha->izquierda), cambia keyframes o escala negativa.
    // Aquí calculamos la duración recomendada en base al ancho total para mantener velocidad uniforme.
    function adaptarVelocidad() {
        const vw = window.innerWidth;
        const contentWidth = track.scrollWidth / 2; // ancho de una copia
        // speed en segundos = base * factor
        const base = 0.01; // ajuste fino: menor = más rápido
        const seconds = Math.max(8, Math.ceil(contentWidth * base));
        track.style.animationDuration = seconds + 's';
    }

    window.addEventListener('load', adaptarVelocidad);
    window.addEventListener('resize', adaptarVelocidad);
    adaptarVelocidad();


    // Accesibilidad simple: pausa/reanuda con espacio cuando el foco esté en el carrusel
    track.setAttribute('tabindex', '0');
    track.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            const state = getComputedStyle(track).animationPlayState;
            track.style.animationPlayState = state === 'paused' ? 'running' : 'paused';
            e.preventDefault();
        }
    });
})();
