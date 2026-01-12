const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const year = new Date().getFullYear();
document.querySelector("footer p").innerText = `© ${year} Arbab Hassan`;
