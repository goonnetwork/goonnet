
document.addEventListener("DOMContentLoaded", () => {

  // Automatic Copyright Year
  const yearElement = document.getElementById("copyright-year");

  if (yearElement) {
    const currentYear = new Date().getFullYear();

    yearElement.textContent =
      `© ${currentYear} GOON NETWORK • Community Directory & Information. All rights reserved.`;
  }

  // Smooth Navigation
  document.querySelectorAll('.nav-links a, .hero-actions a').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        
document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("copyright-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  document.querySelectorAll('.nav-links a, .hero-actions a, .topbar-btn').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (targetId && targetId.startsWith("#")) {
        const target = document.querySelector(targetId);

        if (target) {
          event.preventDefault();
          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }
    });
  });
});
        ;

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

});

