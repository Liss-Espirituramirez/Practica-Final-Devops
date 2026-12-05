
const DATOS = {
  nombre: "Liss Mariet Espiritu Ramirez",
  matricula: "2025-1193",
  materia: "Práctica Final de DevOps",
};

const FRASES = ["¡Hola mundo!", "Bienvenido a mi app", DATOS.materia];
const BESO = `<svg viewBox="0 0 100 64" xmlns="http://www.w3.org/2000/svg">
  <path d="M4 31C18 23 30 7 43 10C47 11 49 14 50 16C51 14 53 11 57 10C70 7 82 23 96 31C80 35 64 36 50 36C36 36 20 35 4 31Z" fill="#9b0a1f"/>
  <path d="M4 31C20 35 36 36 50 36C64 36 80 35 96 31C89 48 71 60 50 60C29 60 11 48 4 31Z" fill="#d41f3a"/>
  <path d="M8 31C22 34 36 35 50 35C64 35 78 34 92 31" fill="none" stroke="#5c0612" stroke-width="2" stroke-linecap="round" opacity=".55"/>
  <ellipse cx="50" cy="46" rx="15" ry="4.5" fill="#fff" opacity=".35"/>
</svg>`;

// ---------- Datos en pantalla ----------
document.getElementById("nombre").textContent = DATOS.nombre;
document.getElementById("matricula").textContent = DATOS.matricula;
document.getElementById("materia").textContent = DATOS.materia;

// ---------- Efecto de escritura ----------
const saludo = document.getElementById("saludo");
let fraseIdx = 0;
let letraIdx = 0;
let borrando = false;

function escribir() {
  const frase = FRASES[fraseIdx];
  saludo.textContent = frase.slice(0, letraIdx);

  let espera = borrando ? 40 : 90;

  if (!borrando && letraIdx === frase.length) {
    borrando = true;
    espera = 1600;
  } else if (borrando && letraIdx === 0) {
    borrando = false;
    fraseIdx = (fraseIdx + 1) % FRASES.length;
    espera = 400;
  } else {
    letraIdx += borrando ? -1 : 1;
  }
  setTimeout(escribir, espera);
}
escribir();


// ---------- Corazones flotando ----------
const contenedor = document.getElementById("corazones");
const azar = (min, max) => Math.random() * (max - min) + min;

function crearCorazon() {
  const el = document.createElement("span");
  el.className = "corazon";
  el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  el.style.left = azar(0, 100) + "vw";
  el.style.fontSize = azar(16, 38) + "px";
  el.style.animationDuration = azar(6, 12) + "s";
  el.style.setProperty("--x", azar(-80, 80) + "px");
  el.style.setProperty("--r", azar(-40, 40) + "deg");
  contenedor.appendChild(el);
  el.addEventListener("animationend", () => el.remove());
}


// ---------- Explosión de corazones ----------
function estallar(x, y, cantidad = 14) {
  for (let i = 0; i < cantidad; i++) {
    const el = document.createElement("span");
    el.className = "estallido";
    el.innerHTML = BESO;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.width = azar(28, 54) + "px";
    el.firstElementChild.style.transform = `rotate(${azar(-35, 35)}deg)`;
    const ang = azar(0, Math.PI * 2);
    const dist = azar(70, 170);
    el.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    el.style.setProperty("--dy", Math.sin(ang) * dist + "px");
    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }
}

// ---------- Clic en la imagen ----------
const foto = document.getElementById("foto");
foto.addEventListener("click", (e) => {
  foto.classList.remove("rebote");
  void foto.offsetWidth; // reinicia la animación
  foto.classList.add("rebote");
  estallar(e.clientX, e.clientY);
});


// ---------- Inclinación 3D con el mouse ----------
document.addEventListener("mousemove", (e) => {
  const rx = (e.clientY / window.innerHeight - 0.5) * -8;
  const ry = (e.clientX / window.innerWidth - 0.5) * 8;
  tarjeta.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
});
document.addEventListener("mouseleave", () => {
  tarjeta.style.transform = "";
});