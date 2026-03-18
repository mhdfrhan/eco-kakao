// ===============================
// NAVBAR MOBILE TOGGLE
// ===============================

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileNav = document.getElementById("mobileNav");
const navOverlay = document.getElementById("navOverlay");

function toggleMenu() {
  if (!mobileNav) return;
  mobileNav.classList.toggle("active");
  if (navOverlay) navOverlay.classList.toggle("active");
  document.body.style.overflow = mobileNav.classList.contains("active") ? "hidden" : "";
}

if (menuBtn) menuBtn.addEventListener("click", toggleMenu);
if (closeBtn) closeBtn.addEventListener("click", toggleMenu);
if (navOverlay) navOverlay.addEventListener("click", toggleMenu);

// ===============================
// NAVBAR SCROLL — Dynamic Island
// ===============================

const navbar = document.getElementById("navbar");
const heroProduk = document.querySelector(".hero-produk");

window.addEventListener("scroll", () => {
  // Navbar shrinks on scroll
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Hero banner expands to full width on scroll
  if (heroProduk) {
    if (window.scrollY > 100) {
      heroProduk.classList.add("expanded");
    } else {
      heroProduk.classList.remove("expanded");
    }
  }
});

// ===============================
// PESAN VIA WHATSAPP
// ===============================

function pesanProduk(nama) {
  const nomor = "6283165983611";
  const pesan = `Halo saya ingin memesan ${nama} dari Eco Kakao`;
  const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
}

// ===============================
// CHATBOT
// ===============================

const chatToggle = document.querySelector(".chatbot-toggle");
const chatBox = document.querySelector(".chatbot-box");
const closeChat = document.querySelector(".close-chat");

chatToggle.onclick = () => {
  chatBox.style.display = "flex";
};

closeChat.onclick = () => {
  chatBox.style.display = "none";
};

function kirimPesan() {
  const input = document.getElementById("userInput");
  const chat = document.getElementById("chatMessages");

  const text = input.value.toLowerCase().trim();
  if (!text) return;

  // User message
  const userDiv = document.createElement("div");
  userDiv.className = "user-message";
  userDiv.textContent = input.value;
  chat.appendChild(userDiv);

  // Bot response
  let balasan = "Selamat datang di website Eco Kakao, Ada yang bisa saya bantu?";

  if (text.includes("harga"))
    balasan = "Harga produk Eco Kakao berkisar antara Rp15.000 sampai Rp35.000.";
  else if (text.includes("pesan"))
    balasan = "Silakan klik tombol 'Pesan Sekarang' pada produk yang ingin Anda beli.";
  else if (text.includes("produk"))
    balasan = "Kami memiliki Pakao Healthy Chocolate, Kerupuk Kulit Kakao, dan Handycraft Kakao.";
  else if (text.includes("pengiriman"))
    balasan = "Kami melayani pengiriman melalui ekspedisi dan pemesanan WhatsApp.";

  setTimeout(() => {
    const botDiv = document.createElement("div");
    botDiv.className = "bot-message";
    botDiv.textContent = balasan;
    chat.appendChild(botDiv);
    chat.scrollTop = chat.scrollHeight;
  }, 500);

  input.value = "";
}

// Send on Enter key
document.getElementById("userInput")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    kirimPesan();
  }
});