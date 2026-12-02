// Footer dates
const yearSpan = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

yearSpan.textContent = `${new Date().getFullYear()}`;
lastModified.textContent = `Last Modified: ${document.lastModified}`;

// this is for hte navbar menu hamburger thing
const menuButton = document.querySelector("#menu");
const nav = document.querySelector("#nav");

function toggleMenu() {
  nav.classList.toggle("open");
  menuButton.classList.toggle("open");
  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", `${isOpen}`);
}

menuButton.addEventListener("click", toggleMenu);
