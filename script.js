// Portfolio website JavaScript

console.log("Portfolio website loaded successfully.");

// Add fade-in animation to major sections
const sections = document.querySelectorAll(
  "section, .project-card, .skill-card, .experience-card"
);

sections.forEach((section) => {
  section.classList.add("fade-in");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

sections.forEach((section) => {
  observer.observe(section);
});

// Simple recruiter-friendly alert for empty demo links
const projectLinks = document.querySelectorAll(".project-buttons a");

projectLinks.forEach((link) => {
  link.addEventListener("click", function (event) {
    const href = this.getAttribute("href");

    if (href === "#") {
      event.preventDefault();
      alert("Project link will be added soon.");
    }
  });
});