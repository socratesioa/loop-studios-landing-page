document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
});

const openBtn = document.getElementById("menu-toggle-open");
const closeBtn = document.getElementById("menu-toggle-close");
const nav = document.querySelector(".main-navigation");

openBtn.addEventListener("click", () => {
  nav.classList.add("active");
  openBtn.setAttribute("aria-expanded", "true");
  closeBtn.setAttribute("aria-expanded", "true");
});

closeBtn.addEventListener("click", () => {
  nav.classList.remove("active");
  openBtn.setAttribute("aria-expanded", "false");
  closeBtn.setAttribute("aria-expanded", "false");
});
