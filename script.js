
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
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

});

