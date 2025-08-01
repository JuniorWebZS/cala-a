const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const stars = [];
const shootingStars = [];

const phrases = [
  "Te Amo",
  "Eres mi universo",
  "Mi Calaña",
  "Me encantas",
  "Eres preciosa",
  "Amor de mi vida",
  "Amarte es viajar sin fin"
];
const images = [
    "img1.png.jpg",
    "img2.png.jpg",
    "img3.png.jpg",
    "img4.png.jpg",
    "img5.png.jpg"
    
  ];
const container = document.getElementById("phrases-container");

function launchImage() {
    const img = document.createElement("img");
    img.classList.add("floating-image");
    img.src = images[Math.floor(Math.random() * images.length)];
  
    // Posición aleatoria
    img.style.top = `${Math.random() * 100}%`;
    img.style.left = `${Math.random() * 100}%`;
  
    container.appendChild(img);
  
    setTimeout(() => {
      img.remove();
    }, 3000);
  }

// Crear estrellas de fondo
function createStars() {
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5,
      alpha: Math.random(),
      delta: 0.01 + Math.random() * 0.02
    });
  }
}

// Crear estrellas fugaces
function createShootingStar() {
  shootingStars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height / 2,
    length: Math.random() * 80 + 40,
    speed: Math.random() * 10 + 6,
    alpha: 1
  });
}

// Dibujar estrellas
function drawStars() {
  stars.forEach(star => {
    star.alpha += star.delta;
    if (star.alpha <= 0 || star.alpha >= 1) star.delta *= -1;

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
    ctx.fill();
  });
}

// Dibujar estrellas fugaces
function drawShootingStars() {
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const s = shootingStars[i];
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - s.length, s.y + s.length / 2);
    ctx.strokeStyle = `rgba(255,255,255,${s.alpha})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    s.x += s.speed;
    s.y -= s.speed / 2;
    s.alpha -= 0.03;

    if (s.alpha <= 0) shootingStars.splice(i, 1);
  }
}

// Animar espacio
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawStars();
  drawShootingStars();
  requestAnimationFrame(animate);
}

// Frases que se acercan desde el fondo
function launchPhrase() {
    const phrase = document.createElement("div");
    phrase.classList.add("phrase");
    phrase.textContent = phrases[Math.floor(Math.random() * phrases.length)];
  
    // Posición aleatoria más libre en todo el espacio
    const top = Math.random() * 100;
    const left = Math.random() * 100;
    phrase.style.top = `${top}%`;
    phrase.style.left = `${left}%`;
  
    container.appendChild(phrase);
  
    setTimeout(() => {
      phrase.remove();
    }, 3000);
  }

  function toggleMusic() {
    const music = document.getElementById("bg-music");
    if (music.paused) {
      music.play();
    } else {
      music.pause();
    }
  }

// Iniciar universo
createStars();
animate();
setInterval(() => createShootingStar(), 2000);
setInterval(() => launchPhrase(), 300); // una frase cada 0.3 segundos
setInterval(() => launchImage(), 1200); // una imagen cada 1.2 segundos