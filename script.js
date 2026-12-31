const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Pick a different kaomoji for the hero's AwA spot on every page load.
const randomFace = document.querySelector("#randomFace");
if (randomFace) {
  const faces = [
    "(｡･ω･｡)", "(≧▽≦)", "( •̀ ω •́ )✧", "(๑˃ᴗ˂)ﻭ",
    "(￣▽￣)", "(¬‿¬)", "(づ｡◕‿‿◕｡)づ", "(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧",
    "( •̀ᴗ•́ )و", "(ᵔ◡ᵔ)", "(╹ڡ╹ )", "(｡•̀ᴗ-)✧",
    "(つ≧▽≦)つ", "(๑•̀ㅂ•́)و✧", "(˶ᵔ ᵕ ᵔ˶)", "(o_O)"
  ];
  const randomIndex = Math.floor(Math.random() * faces.length);
  randomFace.textContent = faces[randomIndex];
}

// Project links are placeholders. Replace href="#" with each project's URL.
document.querySelectorAll(".project[href='#']").forEach((project) => {
  project.addEventListener("click", (event) => event.preventDefault());
});


// Accessible FAQ accordion: allow multiple answers to stay open.
document.querySelectorAll(".qa-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".qa-item");
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});
