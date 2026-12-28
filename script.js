/*
 * KONFIGURASI RYZE STORE
 * Ganti nomor di bawah dengan nomor WhatsApp admin.
 * Gunakan format internasional tanpa tanda +, spasi, atau strip.
 * Contoh Indonesia: 6281234567890
 */
const RYZEE_CONFIG = {
  whatsappNumber: "6285111771508",
  businessName: "RYZE STORE"
};

function createWhatsAppLink(message) {
  const number = RYZEE_CONFIG.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("[data-package]").forEach((button) => {
  const packageName = button.dataset.package;
  const message = `Halo ${RYZEE_CONFIG.businessName}, saya tertarik dengan paket jadibot WhatsApp ${packageName}. Boleh minta informasi fitur, harga, dan cara pemesanannya?`;
  button.href = createWhatsAppLink(message);
  button.target = "_blank";
  button.rel = "noopener noreferrer";
});

const mainWhatsapp = document.getElementById("mainWhatsapp");
if (mainWhatsapp) {
  mainWhatsapp.href = createWhatsAppLink("Halo RYZE STORE, saya ingin konsultasi layanan robot jadibot WhatsApp.");
  mainWhatsapp.target = "_blank";
  mainWhatsapp.rel = "noopener noreferrer";
}

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
