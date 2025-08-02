const sound = document.getElementById('popsound');
const nyanCat = document.getElementById('nyan-cat');
const meow = document.getElementById('meosound');

nyanCat.addEventListener('click', () => {
  meow.play();
});

nyanCat.addEventListener('touchstart', () => {
  meow.play();
});

const messages = [
  "VIC_PERSI💕", "Te quiero 🤗", "I Love You 🥰", "Eres muy hermosa", "programador",
  "Que seas feliz 💫", "❤️VIC_PERSI❤️", "Siempre sonríe 😊", "💙Vic_Persi💙",
  "Te amo 3000 💖", "Gracias por todo 🌸",
  "VIC_PERSI🎁", "Este corazón es tuyo 💘",
  "Ejemplo de VIC_PERSI💐", "Te amo en cada universo", "🔥Diseñador🔥", "💜VIC_PERSI💜",
  "Eres única 💞", "VIC_PERSI❤️",
  "Te extraño🌈", "Eres mi todo 🫶",
  "Te amo sin razón 🏡", "Eres la razón de mi sonrisa 😘",
  "Te amo por ser tú ✨"
];

function showRandomMessage(event) {
  sound.play();
  const msg = document.createElement("div");
  msg.className = "message";
  msg.textContent = messages[Math.floor(Math.random() * messages.length)];

  const directions = [0, Math.PI/4, Math.PI/2, 3*Math.PI/4, Math.PI, 5*Math.PI/4, 3*Math.PI/2, 7*Math.PI/4];
  const angle = directions[Math.floor(Math.random() * directions.length)];
  const distance = 200;
  const dx = Math.cos(angle) * distance + "px";
  const dy = Math.sin(angle) * distance + "px";
  msg.style.setProperty('--dx', dx);
  msg.style.setProperty('--dy', dy);

  const rect = event.currentTarget.getBoundingClientRect();
  msg.style.left = rect.left + rect.width / 2 + "px";
  msg.style.top = rect.top + rect.height / 2 + "px";
  msg.style.transform = "translate(-50%, -50%)";
  msg.style.position = "fixed";

  document.body.appendChild(msg);

  setTimeout(() => msg.remove(), 3000);
}