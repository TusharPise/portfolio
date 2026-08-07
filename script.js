const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - 250) {
      current = section.getAttribute("id");
    }
  });

  // Bottom of page = Contact
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 10) {
    current = "contact";
  }

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// Scroll Reveal

const hiddenElements = document.querySelectorAll(
  ".about, .skills, .projects, .contact",
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

hiddenElements.forEach((el) => {
  el.classList.add("hidden");

  observer.observe(el);
});
