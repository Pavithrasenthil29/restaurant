// Hero animation
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('hero-heading').classList.add('show');
  document.getElementById('hero-btn').classList.add('show');
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Reservation modal logic
const reserveBtn = document.getElementById('reserveBtn');
const modal = document.getElementById('reservationModal');
const closeModal = document.getElementById('closeModal');

reserveBtn.addEventListener('click', (e) => {
  e.preventDefault();
  modal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target == modal) {
    modal.style.display = 'none';
  }
});

// Scroll animation for About Us
const aboutSection = document.querySelector('.about-section');

function revealOnScroll() {
  const sectionTop = aboutSection.getBoundingClientRect().top;
  const screenPosition = window.innerHeight / 1.3;

  if (sectionTop < screenPosition) {
    aboutSection.classList.add('visible');
  }
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', revealOnScroll);

// Testimonial Slider Logic
let currentIndex = 0;
const testimonialContainer = document.getElementById('testimonialContainer');
const testimonials = document.querySelectorAll('.testimonial');
const totalTestimonials = testimonials.length;

function showSlide(index) {
  if (index >= totalTestimonials) currentIndex = 0;
  else if (index < 0) currentIndex = totalTestimonials - 1;
  else currentIndex = index;

  testimonialContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
}

document.querySelector('.prev').addEventListener('click', () => {
  showSlide(currentIndex - 1);
});

document.querySelector('.next').addEventListener('click', () => {
  showSlide(currentIndex + 1);
});

// Auto slide every 5 seconds
setInterval(() => {
  showSlide(currentIndex + 1);
}, 5000);


const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const category = button.dataset.category;

    menuCards.forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


// Animate specials on scroll
const fadeInCards = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.1
});

fadeInCards.forEach(card => {
  observer.observe(card);
});

// Lightbox functionality
const galleryImages = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');

galleryImages.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'block';
    lightboxImg.src = img.src;
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
  if (e.target !== lightboxImg) {
    lightbox.style.display = 'none';
  }
});



const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Thank you! We'll get back to you soon.");
  contactForm.reset();
});

const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Thanks for subscribing to our newsletter!");
  newsletterForm.reset();
});
