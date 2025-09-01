// Toggle menu mobile
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// Animation au scroll optimisée
const sections = document.querySelectorAll(
  ".section, .hero, .section.alt, .service-card, .info-box, .section-title, .contact-text h2, .valeurs-img, .valeurs-quote, .real-card"
);

function showOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      section.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
showOnScroll(); // exécuter au chargement

// Thème sombre
const themeToggle = document.getElementById("theme-toggle");

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Changer l’icône 🌙 ↔ ☀️
  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});

// Charger le thème sauvegardé
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

// Progress bar scroll
const scrollProgress = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  scrollProgress.style.width = progress + "%";
});

// Bouton retour en haut
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () =>{
  if (window.scrollY > 300){
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop?.addEventListener("click", () =>{
  window.scrollTo({top: 0, behavior: "smooth"});
});

// Envoi du formulaire avec EmailJS
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm("service_6zr9rms", "template_pyojypg", this, "ueT3yUdXknnPlVBq9")
      .then(() => {
        formStatus.textContent = "✅ Message envoyé avec succès !";
        formStatus.style.color = "green";
        contactForm.reset();
      }, (error) => {
        formStatus.textContent = "❌ Une erreur est survenue, réessayez.";
        formStatus.style.color = "red";
        console.error("Erreur EmailJS:", error);
      });
  });
}
