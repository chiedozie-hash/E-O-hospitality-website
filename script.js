
// E&O HOSPITALITY WEBSITE

// Mobile navigation and menu functionality
document.addEventListener("DOMContentLoaded", function () {
  console.log("E&O Hospitality website loaded successfully.");

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(
        this.getAttribute("href")
      );

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });
});

// WhatsApp contact function
function contactOnWhatsApp() {
  window.open(
    "https://wa.me/2349124165959",
    "_blank"
  );
}
