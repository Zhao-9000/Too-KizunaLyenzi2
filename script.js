const pesanCinta = [
  "Kamu adalah alasan senyumku setiap hari 😊",
  "Cintaku padamu lebih dalam dari samudra 🌊❤️",
  "Kalau aku punya bunga setiap kali memikirkanmu, taman ini takkan muat 🌸",
  "Kamu seperti napas bagiku, tanpa kamu aku kehilangan hidup 💞",
  "Setiap detik bersamamu adalah hadiah dari semesta 🎁"
];

function tampilkanPesan() {
  const randomIndex = Math.floor(Math.random() * pesanCinta.length);
  const pesanElement = document.getElementById("pesan");
  pesanElement.textContent = pesanCinta[randomIndex];
}

function playMusic() {
  const iframe = document.getElementById("youtubeMusic");
  iframe.src += "&autoplay=1";
}