// ===== Typing Effect =====
const typingText = document.getElementById("typing");
const words = ["Frontend Developer", "Web Designer", "JavaScript Developer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const word = words[wordIndex];
  typingText.textContent = word.slice(0, charIndex);

  if (!isDeleting && charIndex < word.length) {
    charIndex++;
    setTimeout(type, 120);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, 80);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, 800);
  }
}
type();

// ===== Theme Toggle =====
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.innerHTML = document.body.classList.contains("dark")
    ? '<i class="ri-moon-fill"></i>'
    : '<i class="ri-sun-line"></i>';
});

// ===== Animate on Scroll =====
const animatedElements = document.querySelectorAll("[data-animate]");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
});
animatedElements.forEach(el => observer.observe(el));

// ===== Contact Form Alert =====
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your message has been sent successfully 😊");
  form.reset();
});

