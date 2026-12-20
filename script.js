document.addEventListener("DOMContentLoaded", () => {

  // Automatic Copyright Year
  const yearElement = document.getElementById("copyright-year");

  if (yearElement) {
    yearElement.textContent =
      `© ${new Date().getFullYear()} GOONNET PREMIUM • All rights reserved.`;
  }

  // Smooth Navigation
  document.querySelectorAll(
    '.nav-links a, .hero-actions a, .topbar-btn'
  ).forEach(link => {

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
