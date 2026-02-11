let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };
    });
}

// sticky navbar
let header = document.querySelector('header');

window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > 100);
});

// toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// scroll reveal
ScrollReveal({ 
    // reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });

// typed js
const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'Angular Developer', 'React Developer', 'Next.js Developer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});



// ===== CONTACT FORM EMAIL =====

(function () {
  emailjs.init("Js0-o5AwzMPuQcVyG");
})();

const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  statusText.textContent = "Sending...";
  statusText.style.color = "#22d3ee";

  emailjs.sendForm(
   "service_0b9e4s6",
    "template_dtvqiqq",
    this
  ).then(() => {
      statusText.textContent = "Message sent successfully ✅";
      statusText.style.color = "lightgreen";
      form.reset();
    },
    (error) => {
      statusText.textContent = "Failed to send message ❌";
      statusText.style.color = "red";
      console.error(error);
    });
});


// skill section
const skills = document.querySelectorAll(".skill");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target.querySelector(".skill-bar span");
      bar.style.width = entry.target.dataset.width;
    }
  });
}, { threshold: 0.5 });

skills.forEach(skill => observer.observe(skill));





