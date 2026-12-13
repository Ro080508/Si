/* =====================================================
   CONFIGURACIÓN: edita aquí tus textos y fotos
   ===================================================== */
const CONFIG = {
  nombre: "Antonio",

  // Fecha desde que se conocen (formato AAAA-MM-DD). Déjala vacía "" si no quieres contador.
  fechaInicio: "",

  fotos: [
    { src: "foto1.jpg", leyenda: "Haciendo caras sin vergüenza 😝" },
    { src: "foto2.jpg", leyenda: "Hasta en el ascensor somos nosotros 🛗" },
    { src: "foto3.jpg", leyenda: "Selfies de espejo, como siempre 🪞" },
    { src: "foto4.jpg", leyenda: "Contigo hasta el descanso es mejor 🤍" }
  ],

  mensaje:
    "Antonio, contigo hasta los momentos más simples se vuelven mis favoritos. " +
    "Me encanta reírme contigo, ser yo mismo y sentir que a tu lado todo es más fácil. " +
    "Cuando nadie ve, soy más feliz contigo.",

  textoFinal:
    "Gracias por decir que sí. Prometo cuidarte, hacerte reír y seguir creando " +
    "momentos como estos contigo. Te quiero mucho 💕"
};

/* =====================================================
   UTILIDADES
   ===================================================== */
const $ = (id) => document.getElementById(id);

function irA(idPantalla) {
  document.querySelectorAll(".pantalla").forEach((p) => p.classList.remove("activa"));
  $(idPantalla).classList.add("activa");
  window.scrollTo(0, 0);
}

function escribir(elemento, texto, velocidad, alTerminar) {
  elemento.textContent = "";
  let i = 0;
  const intervalo = setInterval(() => {
    elemento.textContent += texto.charAt(i);
    i++;
    if (i >= texto.length) {
      clearInterval(intervalo);
      if (alTerminar) alTerminar();
    }
  }, velocidad);
}

/* =====================================================
   NOMBRE EN LOS TÍTULOS
   ===================================================== */
document.querySelectorAll(".nombre").forEach((el) => (el.textContent = CONFIG.nombre));
document.title = "Para " + CONFIG.nombre + " 💕";

/* =====================================================
   CORAZONES DE FONDO
   ===================================================== */
const contenedorCorazones = $("hearts");
const emojisCorazon = ["❤️", "💗", "💖", "💕", "🤍"];

function crearCorazon() {
  const c = document.createElement("span");
  c.className = "corazon";
  c.textContent = emojisCorazon[Math.floor(Math.random() * emojisCorazon.length)];
  c.style.left = Math.random() * 100 + "vw";
  c.style.fontSize = 14 + Math.random() * 22 + "px";
  c.style.setProperty("--dx", Math.random() * 120 - 60 + "px");
  const duracion = 6 + Math.random() * 6;
  c.style.animationDuration = duracion + "s";
  contenedorCorazones.appendChild(c);
  setTimeout(() => c.remove(), duracion * 1000);
}
setInterval(crearCorazon, 700);

/* =====================================================
   MÚSICA
   ===================================================== */
const musica = $("musica");
const btnMusica = $("btnMusica");
const textoMusica = $("musicaTexto");

function estadoMusica(texto, pausada) {
  textoMusica.textContent = texto;
  btnMusica.classList.toggle("pausada", pausada);
}

musica.addEventListener("playing", () => estadoMusica("Sonando 🎶", false));
musica.addEventListener("pause", () => estadoMusica("Pausada", true));
musica.addEventListener("error", () => estadoMusica("Falta cancion.mp3", true));

function iniciarMusica() {
  musica.volume = 0.6;
  btnMusica.classList.remove("oculto");
  musica.play().catch(() => {
    /* Si no existe cancion.mp3 o el navegador la bloquea, la página sigue funcionando */
    if (!musica.error) estadoMusica("Toca para activar", true);
  });
}

btnMusica.addEventListener("click", () => {
  if (musica.paused) musica.play().catch(() => {});
  else musica.pause();
});

/* =====================================================
   1. BIENVENIDA
   ===================================================== */
$("btnAbrir").addEventListener("click", () => {
  iniciarMusica();
  irA("galeria");
  iniciarGaleria();
});

/* =====================================================
   2. GALERÍA
   ===================================================== */
let indice = 0;
let temporizador = null;
const foto = $("fotoActual");
const marco = foto.closest(".polaroid");
const leyenda = $("leyenda");
const contenedorPuntos = $("puntos");

CONFIG.fotos.forEach(() => contenedorPuntos.appendChild(document.createElement("span")));

function mostrarFoto(i) {
  indice = (i + CONFIG.fotos.length) % CONFIG.fotos.length;
  marco.classList.add("fuera");
  setTimeout(() => {
    foto.src = CONFIG.fotos[indice].src;
    leyenda.textContent = CONFIG.fotos[indice].leyenda;
    marco.classList.remove("fuera");
  }, 280);
  [...contenedorPuntos.children].forEach((p, n) => p.classList.toggle("activo", n === indice));
}

function reiniciarTemporizador() {
  clearInterval(temporizador);
  temporizador = setInterval(() => mostrarFoto(indice + 1), 4500);
}

$("btnPrev").addEventListener("click", () => { mostrarFoto(indice - 1); reiniciarTemporizador(); });
$("btnNext").addEventListener("click", () => { mostrarFoto(indice + 1); reiniciarTemporizador(); });

function iniciarGaleria() {
  foto.src = CONFIG.fotos[0].src;
  leyenda.textContent = CONFIG.fotos[0].leyenda;
  [...contenedorPuntos.children].forEach((p, n) => p.classList.toggle("activo", n === 0));
  indice = 0;
  reiniciarTemporizador();

  // Contador de días (opcional)
  if (CONFIG.fechaInicio) {
    const dias = Math.floor((Date.now() - new Date(CONFIG.fechaInicio + "T00:00:00")) / 86400000);
    if (dias >= 0) {
      $("contador").textContent = "Llevamos " + dias + " días conociéndonos 💞";
      $("contador").classList.remove("oculto");
    }
  }

  escribir($("mensaje"), CONFIG.mensaje, 38, () => $("btnContinuar").classList.remove("oculto"));
}

$("btnContinuar").addEventListener("click", () => {
  clearInterval(temporizador);
  irA("pregunta");
});

/* =====================================================
   3. LA PREGUNTA (el botón "No" huye)
   ===================================================== */
const btnSi = $("btnSi");
const btnNo = $("btnNo");
const frasesNo = ["No", "¿Seguro? 🥺", "Piénsalo bien…", "Ese botón está roto 😏", "Mejor di que sí 💕", "Última oportunidad 😅"];
let intentos = 0;

function huir(e) {
  if (e) e.preventDefault();
  intentos++;
  btnNo.textContent = frasesNo[Math.min(intentos, frasesNo.length - 1)];

  // El botón "Sí" crece cada vez más
  btnSi.style.transform = "scale(" + Math.min(1 + intentos * 0.12, 1.7) + ")";

  btnNo.style.position = "fixed";
  const margen = 12;
  const maxX = window.innerWidth - btnNo.offsetWidth - margen;
  const maxY = window.innerHeight - btnNo.offsetHeight - margen;
  btnNo.style.left = margen + Math.random() * Math.max(maxX - margen, 0) + "px";
  btnNo.style.top = margen + Math.random() * Math.max(maxY - margen, 0) + "px";
}

btnNo.addEventListener("mouseenter", huir);
btnNo.addEventListener("touchstart", huir, { passive: false });
btnNo.addEventListener("click", huir);
btnNo.addEventListener("focus", huir);

btnSi.addEventListener("click", () => {
  irA("final");
  lanzarConfeti();
  escribir($("textoFinal"), CONFIG.textoFinal, 35);
});

$("btnOtraVez").addEventListener("click", lanzarConfeti);

/* =====================================================
   4. CONFETI (sin librerías externas)
   ===================================================== */
const lienzo = $("confetti");
const ctx = lienzo.getContext("2d");
let particulas = [];
let animando = false;
const colores = ["#ff4d79", "#ff8fab", "#ffd166", "#ffffff", "#c77dff", "#ffb3c9"];

function ajustarLienzo() {
  lienzo.width = window.innerWidth;
  lienzo.height = window.innerHeight;
}
window.addEventListener("resize", ajustarLienzo);
ajustarLienzo();

function crearParticulas(cantidad, desdeCentro) {
  for (let i = 0; i < cantidad; i++) {
    const x = desdeCentro ? lienzo.width / 2 : Math.random() * lienzo.width;
    const y = desdeCentro ? lienzo.height * 0.4 : -20 - Math.random() * lienzo.height * 0.4;
    const angulo = Math.random() * Math.PI * 2;
    const fuerza = desdeCentro ? 4 + Math.random() * 9 : 0;
    particulas.push({
      x, y,
      vx: desdeCentro ? Math.cos(angulo) * fuerza : (Math.random() - 0.5) * 3,
      vy: desdeCentro ? Math.sin(angulo) * fuerza - 4 : 2 + Math.random() * 4,
      tamano: 7 + Math.random() * 9,
      color: colores[Math.floor(Math.random() * colores.length)],
      rotacion: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.3,
      corazon: Math.random() < 0.3
    });
  }
}

function dibujarCorazon(p) {
  const s = p.tamano / 2;
  ctx.beginPath();
  ctx.moveTo(0, s);
  ctx.bezierCurveTo(-s * 2, -s * 0.5, -s * 0.6, -s * 1.8, 0, -s * 0.6);
  ctx.bezierCurveTo(s * 0.6, -s * 1.8, s * 2, -s * 0.5, 0, s);
  ctx.fill();
}

function animar() {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);

  particulas.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;       // gravedad suave
    p.vx *= 0.995;
    p.rotacion += p.vrot;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotacion);
    ctx.fillStyle = p.color;
    if (p.corazon) dibujarCorazon(p);
    else ctx.fillRect(-p.tamano / 2, -p.tamano / 4, p.tamano, p.tamano / 2);
    ctx.restore();
  });

  particulas = particulas.filter((p) => p.y < lienzo.height + 40);

  if (particulas.length > 0) {
    requestAnimationFrame(animar);
  } else {
    animando = false;
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  }
}

function lanzarConfeti() {
  crearParticulas(180, true);
  setTimeout(() => crearParticulas(120, false), 500);
  setTimeout(() => crearParticulas(120, false), 1400);
  setTimeout(() => crearParticulas(100, true), 2200);
  if (!animando) {
    animando = true;
    requestAnimationFrame(animar);
  }
}
