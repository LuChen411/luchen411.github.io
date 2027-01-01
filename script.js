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

// 隨機顏文字
const randomFace = document.querySelector("#randomFace");
if (randomFace) {
  const faces = [
    "(｡･ω･｡)", "(≧▽≦)", "( •̀ ω •́ )✧", "(๑˃ᴗ˂)ﻭ",
    "(￣▽￣)", "(¬‿¬)", "(づ｡◕‿‿◕｡)づ", "(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧",
    "( •̀ᴗ•́ )و", "(ᵔ◡ᵔ)", "(╹ڡ╹ )", "(｡•̀ᴗ-)✧",
    "(つ≧▽≦)つ", "(๑•̀ㅂ•́)و✧", "(˶ᵔ ᵕ ᵔ˶)", "(o_O)"
  ];
  randomFace.textContent = faces[Math.floor(Math.random() * faces.length)];
}

// 無連結的專案卡片不觸發跳轉
document.querySelectorAll(".project[href='#']").forEach((project) => {
  project.addEventListener("click", (event) => event.preventDefault());
});

// 由 friends.js 的 JSON-style 資料產生友站卡片
const friendsGrid = document.querySelector("#friendsGrid");
if (friendsGrid) {
  const friends = Array.isArray(window.FRIENDS) ? window.FRIENDS : [];
  if (!friends.length) {
    friendsGrid.innerHTML = '<p class="friends-empty">友站名單正在整理中，敬請期待。</p>';
  } else {
    friendsGrid.innerHTML = friends.map((friend, index) => {
      const safe = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      })[char]);
      const avatar = safe(friend.avatar);
      const name = safe(friend.name);
      const discord = safe(friend.discord);
      const description = safe(friend.description);
      const website = safe(friend.website);
      const buttonText = safe(friend.buttonText || "認識我");
      return `
        <article class="friend-card">
          <div class="friend-card-top">
            <img class="friend-avatar" src="${avatar}" alt="${name} 的頭像" loading="lazy"
                 onerror="this.onerror=null;this.src='https://placehold.co/96x96/20251a/c8f169?text=:)';">
            <span class="friend-index">${String(index + 1).padStart(2, "0")}</span>
          </div>
          <h3>${name}</h3>
          <p class="friend-discord"><span>DISCORD</span> ${discord || "未提供"}</p>
          <p class="friend-description">${description}</p>
          <a class="friend-button" href="${website}" target="_blank" rel="noopener noreferrer">${buttonText}<span>↗</span></a>
        </article>`;
    }).join("");
  }
}
