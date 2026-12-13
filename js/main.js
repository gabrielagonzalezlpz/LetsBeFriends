/* =====================================================================
   LET'S BE FRIENDS · main.js
   ---------------------------------------------------------------------
   Aquí está TODO el JavaScript de la web. Secciones:

     0. DATOS          (categorías, personas y planes de ejemplo)
     1. COMÚN          (sesión, cabecera, tarjetas, mapas, avisos)
     2. HOME           (index.html)
     3. DESCUBRIR      (descubrir.html)
     4. DETALLE        (detalle-plan.html)
     5. CREAR UN PLAN  (crear-plan.html)
     6. ACCESO         (acceso.html)
     7. VERIFICACIÓN   (verificacion.html)
     8. MIS PLANES     (mis-planes.html)
     9. PERFIL         (perfil.html)
    10. CONTACTO       (contacto.html)
    11. ARRANQUE       (decide qué código ejecutar según la página)

   IMPORTANTE: esta web es un PROTOTIPO sin servidor. Todo lo "real"
   (registro, verificación, guardar planes, unirse, chat) está SIMULADO
   con datos de ejemplo y con localStorage (la memoria pequeña que guarda
   el propio navegador). Claves que usa:
     lbf_sesion          true/false: ¿hay sesión iniciada?
     lbf_usuario         datos de la persona registrada (nombre, correo, verificado)
     lbf_foto            foto de perfil (la selfie de la verificación)
     lbf_unidos          planes a los que se ha unido
     lbf_guardados       planes guardados con el corazón
     lbf_planes_usuario  planes creados por la persona
     lbf_cancelados      planes cancelados por quien organiza
     lbf_intereses       categorías elegidas
   ===================================================================== */


/* =====================================================================
   SECCIÓN 0 · DATOS
   ===================================================================== */

/* Categorías: nombre, color y mascota. La "clave" (arte, deporte...) la
   usan los planes y el CSS. La mascota es el nombre del archivo en
   img/ilustraciones/ (sin .svg). */
const CATEGORIAS = {
  arte:       { nombre: "Arte",       color: "#FCA2BD", mascota: "garabato", mascotaNombre: "Garabato" },
  deporte:    { nombre: "Deporte",    color: "#407DED", mascota: "catapum",  mascotaNombre: "Catapúm" },
  senderismo: { nombre: "Senderismo", color: "#FD5F5E", mascota: "pasito",   mascotaNombre: "Pasito" },
  juegos:     { nombre: "Juegos",     color: "#FABC1F", mascota: "chispa",   mascotaNombre: "Chispa" },
  cine:       { nombre: "Cine",       color: "#B4D25B", mascota: "cotufa",   mascotaNombre: "Cotufa" },
  musica:     { nombre: "Música",     color: "#C38CF2", mascota: "lalala",   mascotaNombre: "Lalalá" },
  idiomas:    { nombre: "Idiomas",    color: "#67E0DC", mascota: "kusu",     mascotaNombre: "Kusu" }
};

/* Personas de ejemplo (todas con la foto real de los wireframes).
   Los usuarios REALES siempre tienen foto propia: es parte de la verificación. */
const PERSONAS = {
  cami:     { nombre: "Cami Ramírez", corto: "Cami",     foto: "img/personas/cami.jpg",     planes: 12, bio: "Me encanta juntar gente para hacer cosas con las manos. Si hay café, mejor." },
  dani:     { nombre: "Dani",         corto: "Dani",     foto: "img/personas/dani.jpg",     planes: 5,  bio: "Juegos de mesa, cine y planes sin prisa." },
  megan:    { nombre: "Megan",        corto: "Megan",    foto: "img/personas/megan.jpg",    planes: 7,  bio: "Música en vivo y caminatas largas." },
  santi:    { nombre: "Santi",        corto: "Santi",    foto: "img/personas/santi.jpg",    planes: 4,  bio: "Deporte los fines de semana y cervecita después." },
  sofia:    { nombre: "Sofía",        corto: "Sofía",    foto: "img/personas/sofia.jpg",    planes: 6,  bio: "Aprendiendo alemán a base de café y conversación." },
  gabriela: { nombre: "Gabriela",     corto: "Gabriela", foto: "img/personas/gabriela.jpg", planes: 3,  bio: "Diseño, cine y planes en grupos pequeños." }
};

/* Planes de ejemplo. Para añadir uno nuevo, copia un bloque { ... },
   cambia los datos y ponle un id distinto.
   - cat:        clave de categoría
   - foto:       ruta de la imagen (null = usa la mascota de la categoría)
   - en:         días desde HOY (así los planes siempre quedan en el futuro)
   - hora:       "HH:MM"
   - organiza:   clave de PERSONAS
   - asistentes: claves de PERSONAS que irán (máximo 4)
   - total:      plazas totales
   - rec:        texto si es recurrente (o null)
   - lat / lng:  ubicación en el mapa */
const PLANES = [
  { id: "ceramica", cat: "arte", titulo: "Hagamos cerámica juntos!", foto: "img/fotos/ceramica.jpg",
    en: 2, hora: "13:00", lugar: "Potsdamer Platz, Berlín", organiza: "cami", asistentes: ["megan", "sofia", "santi", "dani"],
    total: 6, rec: "Cada mes", lat: 52.5096, lng: 13.3760,
    descripcion: "Nos juntamos a pintar y modelar cerámica en un ambiente tranquilo. No hace falta experiencia: solo ganas de ensuciarse las manos y conocer gente nueva. Los materiales están incluidos." },
  { id: "futbol", cat: "deporte", titulo: "Únete a nuestro team!", foto: "img/fotos/futbol.jpg",
    en: 6, hora: "19:00", lugar: "Alexanderplatz, Berlín", organiza: "santi", asistentes: ["dani", "megan", "cami"],
    total: 9, rec: "Cada semana", lat: 52.5219, lng: 13.4132,
    descripcion: "Partido amistoso de fútbol para todos los niveles. Buscamos completar el equipo para jugar un rato y tomar algo después. Lleva ropa deportiva y botella de agua." },
  { id: "ajedrez", cat: "juegos", titulo: "Juguemos ajedrez este finde", foto: "img/fotos/ajedrez.jpg",
    en: 1, hora: "15:00", lugar: "Weissenburger Str 18, Berlín", organiza: "dani", asistentes: ["sofia", "megan", "cami", "santi"],
    total: 6, rec: null, lat: 52.5430, lng: 13.4180,
    descripcion: "Tarde de ajedrez con café. Hay tableros para todos; si eres principiante, te explicamos. Haremos mini torneo por parejas." },
  { id: "avengers", cat: "cine", titulo: "Veamos juntos Avengers", foto: "img/fotos/avengers.jpg",
    en: 4, hora: "19:00", lugar: "Cinemaxx, Berlín", organiza: "gabriela", asistentes: ["gabriela", "dani", "sofia"],
    total: 4, rec: null, lat: 52.5098, lng: 13.3737,
    descripcion: "Vamos al cine a ver la película y después comentamos con calma tomando algo. Grupo pequeño para poder conversar." },
  { id: "senderismo", cat: "senderismo", titulo: "Subamos la montaña! (2,7k)", foto: "img/fotos/senderismo.jpg",
    en: 7, hora: "10:00", lugar: "El Ávila, Caracas", organiza: "santi", asistentes: ["cami", "megan", "dani", "sofia"],
    total: 6, rec: null, lat: 10.54, lng: -66.87,
    descripcion: "Caminata hasta la cima, ritmo moderado. Salimos temprano, llevamos agua, snacks y buen ánimo. Paramos varias veces para fotos y descanso." },
  { id: "aleman", cat: "idiomas", titulo: "Practiquemos algo de alemán", foto: "img/fotos/aleman.jpg",
    en: 5, hora: "14:00", lugar: "Potsdamer Platz, Berlín", organiza: "sofia", asistentes: ["gabriela", "megan"],
    total: 5, rec: "Cada semana", lat: 52.5096, lng: 13.3760,
    descripcion: "Café y conversación en alemán, sin presión. Todos los niveles bienvenidos; la idea es practicar hablando y ayudarnos entre todos." },
  { id: "disco", cat: "musica", titulo: "Vámonos de disco", foto: "img/fotos/disco.jpg",
    en: 6, hora: "22:00", lugar: "Teatro Kapital, Madrid", organiza: "megan", asistentes: ["cami", "sofia", "dani", "gabriela"],
    total: 7, rec: null, lat: 40.4108, lng: -3.6968,
    descripcion: "Noche de baile con buena música. Quedamos a la entrada para entrar juntas y juntos, y nos cuidamos entre todos." },
  { id: "uno", cat: "juegos", titulo: "Una tarde de UNO", foto: "img/fotos/uno.jpg",
    en: 3, hora: "16:00", lugar: "Tiergarten, Berlín", organiza: "dani", asistentes: ["cami", "santi", "megan", "sofia"],
    total: 6, rec: null, lat: 52.5145, lng: 13.3501,
    descripcion: "Picnic con juegos de cartas. Traemos UNO y algo de comer; tú trae lo que quieras compartir." },
  { id: "correr", cat: "deporte", titulo: "Corramos 10k!", foto: "img/fotos/correr-10k.jpg",
    en: 2, hora: "11:00", lugar: "Tempelhof, Berlín", organiza: "cami", asistentes: ["santi", "megan", "dani"],
    total: 5, rec: "Cada semana", lat: 52.4733, lng: 13.4017,
    descripcion: "Salida de 10 km a ritmo cómodo (unos 6:00 min/km). Si necesitas ir más lento, el grupo se adapta." },
  { id: "feria", cat: "juegos", titulo: "Vamos a la feria de Spandau", foto: "img/fotos/feria.jpg",
    en: 1, hora: "18:00", lugar: "Spandau, Berlín", organiza: "sofia", asistentes: ["cami", "gabriela", "santi"],
    total: 4, rec: null, lat: 52.535, lng: 13.2,
    descripcion: "Una tarde de atracciones, luces y algo dulce. Plan relajado para pasarla bien en grupo pequeño." },
  { id: "ceramica-grupo", cat: "arte", titulo: "Hagamos cerámica en grupo!", foto: "img/fotos/ceramica-grupo.jpg",
    en: 9, hora: "11:00", lugar: "Bettinelli Keramik, Berlín", organiza: "cami", asistentes: ["sofia", "dani"],
    total: 4, rec: null, lat: 52.49, lng: 13.43,
    descripcion: "Taller de pintura de cerámica. Cada persona decora su pieza y se la lleva a casa." },
  { id: "bowling", cat: "juegos", titulo: "Juguemos al bowling", foto: "img/fotos/bowling.jpg",
    en: 5, hora: "20:30", lugar: "Lane7, Berlín", organiza: "santi", asistentes: ["megan", "dani", "cami", "sofia"],
    total: 6, rec: null, lat: 52.523, lng: 13.413,
    descripcion: "Bowling con buena onda: dos partidas y algo para picar. No importa si no sabes jugar." }
];

/* Planes ya realizados (para "Tus planes pasados"). "hace" = días atrás */
const PLANES_PASADOS = [
  { id: "gta",     cat: "juegos", titulo: "Juguemos GTA VI",           foto: "img/fotos/gta.jpg",     hace: 24, grupo: ["dani", "santi", "megan", "sofia", "cami"] },
  { id: "thg",     cat: "cine",   titulo: "Veamos THG",                foto: "img/fotos/thg.jpg",     hace: 22, grupo: ["sofia", "dani", "cami"] },
  { id: "karaoke", cat: "musica", titulo: "Hagamos karaoke juntas!",   foto: "img/fotos/karaoke.jpg", hace: 28, grupo: ["megan", "sofia", "cami", "dani"] },
  { id: "taylor",  cat: "musica", titulo: "Escuchemos a Taylor Swift", foto: "img/fotos/taylor.jpg",  hace: 30, grupo: ["megan", "sofia", "dani"] }
];

/* Persona demo: la que se ve al pulsar el botón "demo" (ya verificada). */
const DEMO = { nombre: "Gabriela", correo: "gabriela@ejemplo.com", verificado: true, demo: true, foto: "img/personas/gabriela.jpg" };

/* Notificaciones de ejemplo */
const NOTIFICACIONES = [
  { nueva: true,  titulo: "Sofía se ha unido a tu plan", texto: "Veamos juntos Avengers · hace 2 h" },
  { nueva: true,  titulo: "Mañana tienes un plan", texto: "Juguemos ajedrez este finde · recordatorio" },
  { nueva: false, titulo: "Tu perfil está verificado", texto: "Ya puedes unirte y publicar planes" }
];


/* =====================================================================
   SECCIÓN 1 · COMÚN (se usa en todas las páginas)
   ===================================================================== */

const DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const ICONOS = {
  corazon: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
  calendario: "M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z",
  pin: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
  personas: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
  check: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
};
function icono(nombre) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONOS[nombre] + '"/></svg>'; }

/* ---- Ayudas pequeñas ---- */

/* Quita tildes y pasa a minúsculas, para buscar "berlin" y encontrar "Berlín" */
function normalizar(texto) {
  return (texto || "").toString().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}
/* Evita que un texto escrito por la persona rompa el HTML */
function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
/* Leer y guardar en localStorage con protección por si el navegador lo bloquea */
function leerLS(clave, porDefecto) {
  try {
    const valor = localStorage.getItem(clave);
    return valor === null ? porDefecto : JSON.parse(valor);
  } catch (e) { return porDefecto; }
}
function guardarLS(clave, valor) {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* sin memoria: no pasa nada */ }
}
function borrarLS(clave) { try { localStorage.removeItem(clave); } catch (e) { } }
/* Parámetros de la URL: en "descubrir.html?cat=arte", leerParametro("cat") da "arte" */
function leerParametro(nombre) { return new URLSearchParams(window.location.search).get(nombre) || ""; }
function $(selector, dentro) { return (dentro || document).querySelector(selector); }
function $$(selector, dentro) { return Array.prototype.slice.call((dentro || document).querySelectorAll(selector)); }
function pad(n) { return (n < 10 ? "0" : "") + n; }

/* ---- Fechas (siempre relativas a HOY, así la demo nunca queda vieja) ---- */
const HOY = (function () { const d = new Date(); d.setHours(0, 0, 0, 0); return d; })();

function fechaDe(plan) {
  let d;
  if (plan.iso) { const p = plan.iso.split("-").map(Number); d = new Date(p[0], p[1] - 1, p[2]); }
  else { d = new Date(HOY); d.setDate(d.getDate() + (plan.en || 0)); }
  const h = (plan.hora || "12:00").split(":").map(Number);
  d.setHours(h[0], h[1], 0, 0);
  return d;
}
function textoFecha(d) { return DIAS[d.getDay()] + " " + d.getDate() + " " + MESES[d.getMonth()] + " · " + pad(d.getHours()) + ":" + pad(d.getMinutes()); }
function isoDe(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }

/* ---- Sesión y usuario ---- */
function sesionActiva() { return leerLS("lbf_sesion", false) === true; }
function usuario() {
  if (!sesionActiva()) return null;
  const u = leerLS("lbf_usuario", null);
  if (!u) return DEMO;
  return Object.assign({ demo: false }, u, { foto: leerLS("lbf_foto", null) });
}
function estaVerificado() { const u = usuario(); return !!(u && u.verificado); }
function iniciarSesionDemo() {
  guardarLS("lbf_sesion", true);
  borrarLS("lbf_usuario"); borrarLS("lbf_foto");
  if (leerLS("lbf_unidos", null) === null) guardarLS("lbf_unidos", ["ajedrez"]);
}
function cerrarSesion() { guardarLS("lbf_sesion", false); }

/* Ir a iniciar sesión y volver después a la página actual */
function irAAcceso(modo) {
  const volver = location.pathname.split("/").pop() + location.search;
  location.href = "acceso.html?" + (modo ? "modo=" + modo + "&" : "") + "volver=" + encodeURIComponent(volver);
}
/* Comprueba que haya sesión y verificación; si no, redirige. Devuelve true si todo está bien. */
function exigirVerificado() {
  if (!sesionActiva()) { irAAcceso(); return false; }
  if (!estaVerificado()) { location.href = "verificacion.html"; return false; }
  return true;
}

/* ---- Personas ---- */
/* "gabriela" en los datos de ejemplo es la persona demo: si estás en la demo, eres tú ("yo") */
function personaDe(id) {
  const u = usuario();
  if (id === "yo" || (id === "gabriela" && u && u.demo)) {
    return { id: "yo", nombre: u ? u.nombre : "Tú", corto: u ? u.nombre.split(" ")[0] : "Tú", foto: u ? u.foto : null, planes: 0, bio: leerLS("lbf_bio", "") };
  }
  const p = PERSONAS[id] || PERSONAS.cami;
  return Object.assign({ id: id }, p);
}
function avatarHTML(persona, clase) {
  const c = "avatar" + (clase ? " " + clase : "");
  if (persona.foto) return '<div class="' + c + '"><img src="' + persona.foto + '" alt="' + escapar(persona.nombre) + '"></div>';
  return '<div class="' + c + ' avatar--inicial" aria-label="' + escapar(persona.nombre) + '">' + escapar((persona.nombre || "?").charAt(0).toUpperCase()) + "</div>";
}

/* ---- Planes ---- */
function planesUsuario() { return leerLS("lbf_planes_usuario", []); }
function cancelados() { return leerLS("lbf_cancelados", []); }
function todosLosPlanes() {
  const canc = cancelados();
  return PLANES.concat(planesUsuario()).filter(function (p) { return canc.indexOf(p.id) === -1; });
}
function buscarPlan(id) { return todosLosPlanes().filter(function (p) { return p.id === id; })[0] || null; }
function unidos() { return leerLS("lbf_unidos", []); }
function guardados() { return leerLS("lbf_guardados", []); }

function esMio(plan) { return personaDe(plan.organiza).id === "yo"; }
/* Lista de quienes irán, incluyendo a la persona si se ha unido */
function asistentesDe(plan) {
  const lista = plan.asistentes.map(function (a) { return personaDe(a).id; });
  const yo = lista.indexOf("yo") !== -1;
  if (!yo && unidos().indexOf(plan.id) !== -1) lista.push("yo");
  return lista;
}
function estaUnido(plan) { return asistentesDe(plan).indexOf("yo") !== -1; }
function ocupadas(plan) { return asistentesDe(plan).length; }
function esFuturo(plan) { return fechaDe(plan).getTime() >= Date.now() - 3600 * 1000; }

function fotoPlan(plan) {
  if (plan.foto) return '<img src="' + plan.foto + '" alt="' + escapar(plan.titulo) + '">';
  return '<img class="ilustracion" src="img/ilustraciones/' + CATEGORIAS[plan.cat].mascota + '.svg" alt="">';
}
function nombreOrganiza(plan) { return personaDe(plan.organiza).corto; }
function urlPlan(plan) { return "detalle-plan.html?id=" + encodeURIComponent(plan.id); }

/* ---- Tarjetas ---- */
function tarjetaPlan(plan, variante) {
  const c = CATEGORIAS[plan.cat];
  const gu = guardados().indexOf(plan.id) !== -1;
  const clase = "tarjeta" + (variante === "horizontal" ? " tarjeta--horizontal" : "");
  return '<article class="' + clase + '" data-cat="' + plan.cat + '">' +
    '<div class="tarjeta__foto">' + fotoPlan(plan) + '<span class="etiqueta">' + c.nombre + "</span></div>" +
    '<button class="corazon" type="button" data-solo="sesion" data-guardar="' + escapar(plan.id) + '" aria-pressed="' + gu + '" aria-label="Guardar plan">' + icono("corazon") + "</button>" +
    '<div class="tarjeta__cuerpo">' +
    '<h3 class="tarjeta__titulo"><a class="tarjeta__enlace" href="' + urlPlan(plan) + '">' + escapar(plan.titulo) + "</a></h3>" +
    '<p class="tarjeta__meta">' + textoFecha(fechaDe(plan)) + "<br>" + escapar(plan.lugar) + "</p>" +
    '<div class="tarjeta__pie"><span>Organiza: ' + escapar(nombreOrganiza(plan)) + "</span><span>" + ocupadas(plan) + "/" + plan.total + " plazas</span></div>" +
    "</div></article>";
}
function tarjetaPasado(p) {
  const c = CATEGORIAS[p.cat];
  const d = new Date(HOY); d.setDate(d.getDate() - p.hace);
  return '<article class="tarjeta tarjeta--pasado" data-cat="' + p.cat + '">' +
    '<div class="tarjeta__foto"><img src="' + p.foto + '" alt="' + escapar(p.titulo) + '"><span class="etiqueta">' + c.nombre + "</span></div>" +
    '<div class="tarjeta__cuerpo"><h3 class="tarjeta__titulo">' + escapar(p.titulo) + "</h3>" +
    '<p class="tarjeta__meta">' + d.getDate() + " " + MESES[d.getMonth()] + " · " + (p.grupo.length + 1) + " personas</p>" +
    '<div class="tarjeta__pie"><a href="crear-plan.html?repetir=' + p.id + '">Repetir plan →</a>' +
    '<a href="#" data-grupo="' + p.id + '">Ver grupo</a></div></div></article>';
}
function pintarPlanes(contenedor, planes, variante) {
  if (!contenedor) return;
  contenedor.innerHTML = planes.length ? planes.map(function (p) { return tarjetaPlan(p, variante); }).join("") :
    '<p class="sin-resultados">No hay planes que mostrar todavía.</p>';
}

/* Corazón de guardar y "Ver grupo" (funcionan también en tarjetas pintadas después) */
function activarClicsGlobales() {
  document.addEventListener("click", function (e) {
    const b = e.target.closest("[data-guardar]");
    if (b) {
      e.preventDefault();
      const id = b.getAttribute("data-guardar");
      let lista = guardados();
      if (lista.indexOf(id) === -1) lista.push(id); else lista = lista.filter(function (x) { return x !== id; });
      guardarLS("lbf_guardados", lista);
      $$('[data-guardar="' + id + '"]').forEach(function (x) { x.setAttribute("aria-pressed", lista.indexOf(id) !== -1); });
      return;
    }
    const g = e.target.closest("[data-grupo]");
    if (g) { e.preventDefault(); verGrupo(g.getAttribute("data-grupo")); }
  });
}

/* ---- Avisos y ventanas ---- */
function aviso(texto) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = texto; t.classList.add("visible");
  clearTimeout(aviso._t); aviso._t = setTimeout(function () { t.classList.remove("visible"); }, 3200);
}
function abrirModal(html) {
  cerrarModal();
  const m = document.createElement("div");
  m.className = "modal"; m.id = "modal";
  m.innerHTML = '<div class="modal__caja" role="dialog" aria-modal="true">' + html + "</div>";
  m.addEventListener("click", function (e) { if (e.target === m || e.target.closest("[data-cerrar]")) cerrarModal(); });
  document.body.appendChild(m);
  return m;
}
function cerrarModal() { const m = $("#modal"); if (m) m.remove(); }
function confirmar(titulo, texto, textoBoton, alAceptar) {
  const m = abrirModal("<h2>" + escapar(titulo) + "</h2><p>" + escapar(texto) + '</p><div class="modal__botones"><button class="boton boton--contorno" data-cerrar>Volver</button><button class="boton" id="modal-ok">' + escapar(textoBoton) + "</button></div>");
  $("#modal-ok", m).addEventListener("click", function () { cerrarModal(); alAceptar(); });
}
function verGrupo(id) {
  const p = PLANES_PASADOS.filter(function (x) { return x.id === id; })[0];
  if (!p) return;
  const gente = p.grupo.map(function (g) {
    const per = personaDe(g);
    return '<a class="avatar-item" href="perfil.html?u=' + g + '">' + avatarHTML(per) + "<span>" + escapar(per.corto) + "</span></a>";
  }).join("");
  abrirModal("<h2>Tu grupo en «" + escapar(p.titulo) + "»</h2><p>Estas personas coincidieron contigo en este plan.</p>" +
    '<div class="avatares">' + gente + '</div><div class="modal__botones"><button class="boton" data-cerrar>Cerrar</button></div>');
}

/* ---- Cabecera ---- */
function iniciarCabecera() {
  const u = usuario();
  /* Estado visitante / sesión: el CSS muestra u oculta según este atributo */
  document.documentElement.setAttribute("data-sesion", u ? "si" : "no");

  /* Foto en la cabecera */
  const foto = $(".perfil__foto");
  if (foto && u) foto.innerHTML = avatarHTML({ nombre: u.nombre, foto: u.foto });

  /* Opción del menú actual */
  const actual = location.pathname.split("/").pop() || "index.html";
  $$(".nav a").forEach(function (a) { if (a.getAttribute("href") === actual) a.classList.add("activo"); });

  /* Menú móvil */
  const header = $(".header"), btn = $(".menu-btn");
  if (btn) btn.addEventListener("click", function () {
    const abierto = header.classList.toggle("abierto");
    btn.setAttribute("aria-expanded", abierto);
  });

  /* Menú del perfil */
  const perfil = $(".perfil");
  if (perfil) {
    $(".perfil__btn", perfil).addEventListener("click", function (e) { e.stopPropagation(); perfil.classList.toggle("abierto"); });
    document.addEventListener("click", function () { perfil.classList.remove("abierto"); });
  }
  const salir = $("[data-accion='salir']");
  if (salir) salir.addEventListener("click", function () { cerrarSesion(); location.href = "index.html"; });

  /* "Descargar app" (todavía no existe la app) */
  const descarga = $("[data-accion='app']");
  if (descarga) descarga.addEventListener("click", function () { aviso("La app estará disponible muy pronto en App Store y Google Play."); });

  /* Franja de "termina tu verificación" */
  if (u && !u.verificado && actual !== "verificacion.html" && header) {
    const f = document.createElement("div");
    f.className = "franja-verificar";
    f.innerHTML = 'Para unirte a planes o publicar los tuyos, primero verifica tu identidad.<a href="verificacion.html">Verificar ahora</a>';
    header.parentNode.insertBefore(f, header.nextSibling);
  }
}

/* ---- Botón demo (borrar este bloque y el botón en el HTML al publicar la web real) ---- */
function iniciarBotonDemo() {
  const b = $(".demo-sesion");
  if (!b) return;
  b.textContent = usuario() ? "Demo: cerrar sesión" : "Demo: iniciar sesión (Gabriela)";
  b.addEventListener("click", function () {
    if (usuario()) cerrarSesion(); else iniciarSesionDemo();
    location.reload();
  });
}

/* ---- Mapas (Leaflet + OpenStreetMap en blanco y negro) ----
   Si Leaflet no carga (sin internet), se usa uno de los mapas estáticos
   en blanco y negro de img/mapas/. */
function mapaEstatico(el, imagen, texto) {
  el.classList.add("mapa", "mapa--estatico");
  el.style.backgroundImage = "url('" + imagen + "')";
  if (texto) { const a = document.createElement("div"); a.className = "mapa__aviso"; a.textContent = texto; el.appendChild(a); }
}
function crearMapa(id, centro, zoom, imagenEstatica) {
  const el = document.getElementById(id);
  if (!el) return null;
  el.classList.add("mapa");
  if (!window.L) { mapaEstatico(el, imagenEstatica || "img/mapas/berlin.png", "Mapa de ejemplo (el mapa interactivo necesita conexión)"); return null; }
  const m = L.map(el, { scrollWheelZoom: false }).setView(centro, zoom);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(m);
  return m;
}
/* Pin: anillo del color de la categoría con el centro blanco */
function pinCategoria(destino, lat, lng, cat) {
  return L.circleMarker([lat, lng], { radius: 8, weight: 6, color: CATEGORIAS[cat].color, fillColor: "#ffffff", fillOpacity: 1 }).addTo(destino);
}
/* Buscar una dirección o ciudad (Nominatim, el buscador gratuito de OpenStreetMap) */
function geocodificar(texto) {
  if (!texto || !window.fetch) return Promise.resolve(null);
  return fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(texto))
    .then(function (r) { return r.json(); })
    .then(function (a) { return a && a[0] ? { lat: parseFloat(a[0].lat), lng: parseFloat(a[0].lon) } : null; })
    .catch(function () { return null; });
}

/* ---- Imágenes subidas: se reducen para que quepan en localStorage ---- */
function reducirImagen(fuente, maximo) {
  return new Promise(function (resolver, rechazar) {
    const img = new Image();
    img.onerror = rechazar;
    img.onload = function () {
      try {
        const k = Math.min(1, maximo / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolver(c.toDataURL("image/jpeg", 0.8));
      } catch (e) {
        /* Si se abre el archivo directamente (file://) el navegador bloquea el canvas: usamos la imagen tal cual */
        resolver(fuente);
      }
    };
    img.src = fuente;
  });
}
function leerImagen(archivo, maximo) {
  return new Promise(function (resolver, rechazar) {
    const lector = new FileReader();
    lector.onerror = rechazar;
    lector.onload = function () { reducirImagen(lector.result, maximo).then(resolver, rechazar); };
    lector.readAsDataURL(archivo);
  });
}
/* Imagen de relleno para la demo (documento de ejemplo) */
function imagenEjemplo(texto) {
  const c = document.createElement("canvas"); c.width = 480; c.height = 300;
  const x = c.getContext("2d");
  x.fillStyle = "#e5e7eb"; x.fillRect(0, 0, 480, 300);
  x.fillStyle = "#9ca3af"; x.fillRect(30, 40, 110, 140);
  x.fillRect(170, 50, 250, 18); x.fillRect(170, 90, 200, 14); x.fillRect(170, 120, 230, 14); x.fillRect(30, 220, 420, 14);
  x.fillStyle = "#6b7280"; x.font = "16px sans-serif"; x.fillText(texto, 30, 275);
  return c.toDataURL("image/png");
}

/* ---- Buscador de tres campos (Home) ---- */
function iniciarBuscador() {
  const f = $("#form-buscador");
  if (!f || f.hasAttribute("data-local")) return;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    const p = new URLSearchParams();
    ["q", "lugar", "fecha"].forEach(function (n) { const v = f.elements[n].value.trim(); if (v) p.set(n, v); });
    location.href = "descubrir.html" + (p.toString() ? "?" + p.toString() : "");
  });
}


/* =====================================================================
   SECCIÓN 2 · HOME
   ===================================================================== */
function iniciarHome() {
  const proximos = todosLosPlanes().filter(esFuturo).sort(function (a, b) { return fechaDe(a) - fechaDe(b); });
  /* Destacados: los que están más llenos (más movimiento) */
  const destacados = proximos.slice().sort(function (a, b) { return ocupadas(b) / b.total - ocupadas(a) / a.total; }).slice(0, 4);
  const u = usuario();

  if (u) {
    $$("[data-nombre]").forEach(function (n) { n.textContent = u.nombre.split(" ")[0]; });
    pintarPlanes($('[data-lista="destacados-s"]'), destacados, "horizontal");
    /* Te podría interesar: por categorías elegidas (o variadas si no hay) */
    const gustos = leerLS("lbf_intereses", ["juegos", "cine", "musica"]);
    const ids = destacados.map(function (p) { return p.id; });
    let sugeridos = proximos.filter(function (p) { return ids.indexOf(p.id) === -1 && gustos.indexOf(p.cat) !== -1 && !estaUnido(p); });
    if (sugeridos.length < 4) sugeridos = sugeridos.concat(proximos.filter(function (p) { return ids.indexOf(p.id) === -1 && sugeridos.indexOf(p) === -1 && !estaUnido(p); }));
    pintarPlanes($('[data-lista="interesa"]'), sugeridos.slice(0, 4));
    const pas = $('[data-lista="pasados"]');
    if (pas) pas.innerHTML = PLANES_PASADOS.map(tarjetaPasado).join("");
  } else {
    pintarPlanes($('[data-lista="destacados"]'), destacados);
  }
}


/* =====================================================================
   SECCIÓN 3 · DESCUBRIR
   ===================================================================== */
function iniciarDescubrir() {
  const f = $("#form-buscador");
  const estado = {
    q: leerParametro("q"), lugar: leerParametro("lugar"), fecha: leerParametro("fecha"),
    cats: leerParametro("cat") ? leerParametro("cat").split(",") : [], orden: "proximos", vista: "lista", visibles: 9,
    libres: false, recurrentes: false, semana: false
  };
  f.elements.q.value = estado.q; f.elements.lugar.value = estado.lugar; f.elements.fecha.value = estado.fecha;
  f.elements.fecha.min = isoDe(HOY);

  /* Chips de categoría */
  const chips = $("#chips");
  chips.innerHTML = '<button type="button" class="chip" data-cat-filtro="" style="--cat:var(--azul)">Todos</button>' +
    Object.keys(CATEGORIAS).map(function (k) { return '<button type="button" class="chip" data-cat="' + k + '" data-cat-filtro="' + k + '">' + CATEGORIAS[k].nombre + "</button>"; }).join("");

  let mapa = null, capa = null;

  function filtrar() {
    const q = normalizar(estado.q), l = normalizar(estado.lugar);
    const lista = todosLosPlanes().filter(esFuturo).filter(function (p) {
      if (estado.cats.length && estado.cats.indexOf(p.cat) === -1) return false;
      if (q && normalizar(p.titulo + " " + p.descripcion + " " + CATEGORIAS[p.cat].nombre).indexOf(q) === -1) return false;
      if (l && normalizar(p.lugar).indexOf(l) === -1) return false;
      if (estado.fecha && isoDe(fechaDe(p)) !== estado.fecha) return false;
      if (estado.libres && ocupadas(p) >= p.total) return false;
      if (estado.recurrentes && !p.rec) return false;
      if (estado.semana && (fechaDe(p) - Date.now()) > 7 * 86400000) return false;
      return true;
    });
    lista.sort(function (a, b) {
      if (estado.orden === "libres") return (b.total - ocupadas(b)) - (a.total - ocupadas(a));
      if (estado.orden === "populares") return ocupadas(b) - ocupadas(a);
      return fechaDe(a) - fechaDe(b);
    });
    return lista;
  }

  function pintar() {
    const lista = filtrar();
    $$("[data-cat-filtro]", chips).forEach(function (b) { const k = b.getAttribute("data-cat-filtro"); const on = k === "" ? estado.cats.length === 0 : estado.cats.indexOf(k) !== -1; b.classList.toggle("activo", on); b.setAttribute("aria-pressed", on); });
    $("#resultados-info").textContent = lista.length + (lista.length === 1 ? " plan encontrado" : " planes encontrados");
    const cuerpo = $("#cuerpo");
    const modoMapa = estado.vista === "mapa";
    cuerpo.classList.toggle("modo-mapa", modoMapa);
    const visibles = modoMapa ? lista : lista.slice(0, estado.visibles);
    const cont = $("#lista-planes");
    cont.innerHTML = visibles.map(function (p) { return tarjetaPlan(p); }).join("");
    $("#sin-resultados").hidden = lista.length > 0;
    $("#ver-mas").hidden = modoMapa || lista.length <= estado.visibles;
    cont.classList.toggle("rejilla--3", !modoMapa);
    if (modoMapa) pintarMapa(lista);
  }

  function pintarMapa(lista) {
    const cont = $("#mapa-descubrir");
    if (!mapa && !cont.classList.contains("mapa--estatico")) mapa = crearMapa("mapa-descubrir", [52.5163, 13.3777], 11, "img/mapas/berlin.png");
    if (!mapa) return;
    if (capa) capa.remove();
    capa = L.layerGroup().addTo(mapa);
    lista.forEach(function (p) {
      if (typeof p.lat !== "number") return;
      pinCategoria(capa, p.lat, p.lng, p.cat).bindPopup('<a href="' + urlPlan(p) + '"><strong>' + escapar(p.titulo) + "</strong></a><br>" + textoFecha(fechaDe(p)));
    });
    setTimeout(function () { mapa.invalidateSize(); }, 50);
  }

  /* Buscar */
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    estado.q = f.elements.q.value.trim(); estado.lugar = f.elements.lugar.value.trim(); estado.fecha = f.elements.fecha.value;
    estado.visibles = 9; pintar();
    /* Si hay mapa y se escribió una ciudad, centrarlo ahí */
    if (estado.lugar) geocodificar(estado.lugar).then(function (g) {
      if (g && mapa) mapa.flyTo([g.lat, g.lng], 12);
    });
  });
  f.elements.fecha.addEventListener("change", function () { estado.fecha = f.elements.fecha.value; pintar(); });

  chips.addEventListener("click", function (e) {
    const b = e.target.closest("[data-cat-filtro]"); if (!b) return;
    const k = b.getAttribute("data-cat-filtro");
    /* "Todos" borra la selección; cada categoría se activa o desactiva por separado */
    if (k === "") estado.cats = [];
    else if (estado.cats.indexOf(k) === -1) estado.cats.push(k);
    else estado.cats = estado.cats.filter(function (x) { return x !== k; });
    estado.visibles = 9; pintar();
  });

  /* Menús desplegables */
  $$(".desplegable").forEach(function (d) {
    $(".desplegable__boton", d).addEventListener("click", function (e) {
      e.stopPropagation();
      const abierto = d.classList.contains("abierto");
      $$(".desplegable").forEach(function (x) { x.classList.remove("abierto"); });
      if (!abierto) d.classList.add("abierto");
    });
    $(".desplegable__panel", d).addEventListener("click", function (e) { e.stopPropagation(); });
  });
  document.addEventListener("click", function () { $$(".desplegable").forEach(function (x) { x.classList.remove("abierto"); }); });
  $$("[data-extra]").forEach(function (c) {
    c.addEventListener("change", function () { estado[c.getAttribute("data-extra")] = c.checked; estado.visibles = 9; pintar(); });
  });
  $$("[data-orden]").forEach(function (b) {
    b.addEventListener("click", function () {
      estado.orden = b.getAttribute("data-orden");
      $$("[data-orden]").forEach(function (x) { x.classList.toggle("activo", x === b); });
      $("#btn-orden").textContent = "Ordenar: " + b.textContent + " ▾";
      $$(".desplegable").forEach(function (x) { x.classList.remove("abierto"); });
      pintar();
    });
  });

  /* Lista | Mapa */
  $$("[data-vista]").forEach(function (b) {
    b.addEventListener("click", function () {
      estado.vista = b.getAttribute("data-vista");
      $$("[data-vista]").forEach(function (x) { x.classList.toggle("activo", x === b); x.setAttribute("aria-pressed", x === b); });
      pintar();
    });
  });
  $("#ver-mas button").addEventListener("click", function () { estado.visibles += 9; pintar(); });
  pintar();
}


/* =====================================================================
   SECCIÓN 4 · DETALLE DEL PLAN
   ===================================================================== */
function iniciarDetalle() {
  const app = $("#detalle");
  const plan = buscarPlan(leerParametro("id"));
  if (!plan) {
    app.innerHTML = '<div class="sin-resultados"><h2>No encontramos este plan</h2><p>Puede que ya haya terminado o que se haya cancelado.</p><a class="boton" href="descubrir.html">Ver otros planes</a></div>';
    return;
  }
  document.title = plan.titulo + " · Let's Be Friends";
  const c = CATEGORIAS[plan.cat];
  const claveChat = "lbf_chat_" + plan.id;

  function mensajesIniciales() {
    const org = personaDe(plan.organiza);
    const otros = plan.asistentes.map(function (a) { return personaDe(a); }).filter(function (p) { return p.id !== org.id && p.id !== "yo"; });
    const m = [{ de: org.id, nombre: org.corto, t: "Hola a todos! Qué ganas de conocerlos. Cualquier duda me escriben por aquí." }];
    if (otros[0]) m.push({ de: otros[0].id, nombre: otros[0].corto, t: "Hola! Allí nos vemos :)" });
    return m;
  }

  function pintar() {
    const mio = esMio(plan), unido = estaUnido(plan);
    const lista = asistentesDe(plan);
    const n = lista.length, libres = Math.max(0, plan.total - n);
    const d = fechaDe(plan);
    const org = personaDe(plan.organiza);
    const gu = guardados().indexOf(plan.id) !== -1;
    const pct = Math.min(100, Math.round(n / plan.total * 100));
    const lleno = n >= plan.total;

    /* Quién irá */
    let av = lista.map(function (id) {
      const p = personaDe(id);
      return '<a class="avatar-item" href="perfil.html' + (id === "yo" ? "" : "?u=" + id) + '">' + avatarHTML(p) + "<span>" + escapar(id === "yo" ? "Tú" : p.corto) + "</span></a>";
    }).join("");
    for (let i = 0; i < Math.min(libres, 2); i++) av += '<div class="avatar-item avatar-item--libre"><div class="avatar avatar--vacio"></div><span>Libre</span></div>';
    if (libres > 2) av += '<div class="avatar-item avatar-item--libre"><span>+' + (libres - 2) + " libres</span></div>";

    /* Chat */
    let chat;
    if (unido || mio) {
      const msgs = leerLS(claveChat, null) || mensajesIniciales();
      chat = '<div class="chat"><div class="chat__mensajes" id="chat-msgs">' + msgs.map(function (m) {
        return '<div class="mensaje' + (m.de === "yo" ? " mensaje--mio" : "") + '"><small>' + escapar(m.de === "yo" ? "Tú" : m.nombre) + "</small>" + escapar(m.t) + "</div>";
      }).join("") + '</div><form class="chat__form" id="chat-form"><input type="text" id="chat-input" placeholder="Escribe un mensaje..." aria-label="Mensaje" autocomplete="off"><button class="boton boton--pequeno" type="submit">Enviar</button></form></div>';
    } else {
      chat = '<div class="chat"><div class="chat__bloqueado"><strong>El chat se activa al unirte al plan</strong><div class="chat__esqueleto"><span></span><span></span></div></div></div>';
    }

    /* Botones de la tarjeta lateral */
    let botones;
    if (mio) {
      botones = '<p class="caja__nota" style="font-size:14px;color:var(--texto)">Eres quien organiza este plan.</p>' +
        '<a class="boton boton--bloque" href="crear-plan.html?duplicar=' + encodeURIComponent(plan.id) + '">Duplicar plan</a>' +
        '<button class="boton boton--contorno boton--bloque" id="btn-cancelar-plan" type="button">Cancelar plan</button>';
    } else if (unido) {
      botones = '<button class="boton boton--bloque" type="button" disabled>Ya estás en este plan ✓</button>' +
        '<button class="boton boton--contorno boton--bloque" id="btn-salir" type="button">Salir del plan</button>';
    } else {
      botones = '<button class="boton boton--bloque' + (lleno ? " desactivado" : "") + '" id="btn-unirme" type="button"' + (lleno ? " disabled" : "") + ">" + (lleno ? "Plan completo" : "Unirme al plan") + "</button>" +
        '<button class="boton boton--contorno boton--bloque" id="btn-guardar" type="button">' + (gu ? "Guardado ✓" : "Guardar") + "</button>";
    }

    app.innerHTML =
      '<nav class="migas" aria-label="Migas de pan"><a href="descubrir.html">Descubrir</a> / <strong>Detalle del plan</strong></nav>' +
      '<div class="detalle__grid" data-cat="' + plan.cat + '"><div>' +
      '<div class="detalle__foto">' + fotoPlan(plan) + "</div>" +
      '<div class="detalle__titulo"><h1>' + escapar(plan.titulo) + "</h1></div>" +
      '<div class="detalle__etiquetas"><span class="pastilla pastilla--cat">' + c.nombre + "</span>" + (plan.rec ? '<span class="pastilla">Recurrente · ' + escapar(plan.rec.toLowerCase()) + "</span>" : "") + "</div>" +
      '<ul class="datos"><li><span class="datos__icono" style="background:var(--cine)">' + icono("calendario") + "</span><div><small>Fecha y hora</small><strong>" + textoFecha(d) + (plan.duracion ? " · " + escapar(plan.duracion) : "") + "</strong></div></li>" +
      '<li><span class="datos__icono" style="background:var(--juegos)">' + icono("pin") + "</span><div><small>Lugar</small><strong>" + escapar(plan.lugar) + "</strong></div></li>" +
      '<li><span class="datos__icono" style="background:var(--arte)">' + icono("personas") + "</span><div><small>Plazas</small><strong>Máx. " + plan.total + " personas</strong></div></li></ul>" +
      '<section class="detalle__bloque"><h2>Descripción</h2><p>' + escapar(plan.descripcion) + "</p></section>" +
      '<section class="detalle__bloque"><h2>Cómo llegar</h2><div class="mapa" id="mapa-detalle"></div></section>' +
      '<section class="detalle__bloque" id="quien"><h2>Quién irá (' + n + "/" + plan.total + ')</h2><div class="avatares">' + av + "</div></section>" +
      '<section class="detalle__bloque"><h2>Chat del plan</h2>' + chat + "</section></div>" +
      '<aside class="detalle__lateral"><div class="caja"><div class="caja__fecha">' + textoFecha(d) + '</div><p class="caja__lugar">' + escapar(plan.lugar) + "</p>" +
      '<div class="barra"><span style="width:' + pct + '%"></span></div><p class="caja__plazas">' + n + " de " + plan.total + " plazas ocupadas</p>" + botones +
      '<p class="caja__nota">Cancelación gratuita hasta 24 h antes</p></div>' +
      '<div class="caja"><h3>Organiza</h3><div class="organizador">' + avatarHTML(org) + "<div><strong>" + escapar(org.nombre) + '</strong><span class="verificado">' + icono("check") + 'Perfil verificado</span></div></div>' +
      '<div class="caja__pie"><span>' + (mio ? "Tú" : (org.planes || 1) + " planes organizados") + '</span><a href="perfil.html' + (org.id === "yo" ? "" : "?u=" + org.id) + '">Ver perfil →</a></div></div></aside></div>';

    /* Mapa */
    const potsdam = normalizar(plan.lugar).indexOf("potsdamer") !== -1;
    if (typeof plan.lat === "number") {
      const m = crearMapa("mapa-detalle", [plan.lat, plan.lng], 14, potsdam ? "img/mapas/potsdamerplatz.png" : "img/mapas/berlin.png");
      if (m) pinCategoria(m, plan.lat, plan.lng, plan.cat);
    } else {
      mapaEstatico($("#mapa-detalle"), "img/mapas/berlin.png", "Ubicación aproximada: " + plan.lugar);
    }

    /* Acciones */
    const bu = $("#btn-unirme");
    if (bu && !bu.disabled) bu.addEventListener("click", function () {
      if (!sesionActiva()) return irAAcceso();
      if (!estaVerificado()) { aviso("Primero verifica tu identidad."); setTimeout(function () { location.href = "verificacion.html"; }, 900); return; }
      guardarLS("lbf_unidos", unidos().concat([plan.id]));
      aviso("Te uniste al plan. Ya puedes usar el chat."); pintar();
    });
    const bs = $("#btn-salir");
    if (bs) bs.addEventListener("click", function () {
      confirmar("¿Salir del plan?", "Liberarás tu plaza para otra persona.", "Salir del plan", function () {
        guardarLS("lbf_unidos", unidos().filter(function (x) { return x !== plan.id; })); pintar();
      });
    });
    const bg = $("#btn-guardar");
    if (bg) bg.addEventListener("click", function () {
      if (!sesionActiva()) return irAAcceso();
      let l = guardados();
      if (l.indexOf(plan.id) === -1) l.push(plan.id); else l = l.filter(function (x) { return x !== plan.id; });
      guardarLS("lbf_guardados", l); pintar();
    });
    const bc = $("#btn-cancelar-plan");
    if (bc) bc.addEventListener("click", function () { cancelarPlan(plan, function () { location.href = "mis-planes.html"; }); });
    const cf = $("#chat-form");
    if (cf) cf.addEventListener("submit", function (e) {
      e.preventDefault();
      const t = $("#chat-input").value.trim(); if (!t) return;
      const msgs = leerLS(claveChat, null) || mensajesIniciales();
      msgs.push({ de: "yo", nombre: "Tú", t: t });
      guardarLS(claveChat, msgs); pintar();
      const caja = $("#chat-msgs"); caja.scrollTop = caja.scrollHeight;
    });
  }
  pintar();
  if (location.hash === "#quien") { const q = $("#quien"); if (q) q.scrollIntoView(); }
}

/* Cancelar un plan que organizo (se usa en Detalle y en Mis planes) */
function cancelarPlan(plan, despues) {
  confirmar("¿Cancelar este plan?", "Se avisará a las personas apuntadas. Esta acción no se puede deshacer.", "Cancelar plan", function () {
    if (plan.organiza === "yo") {
      guardarLS("lbf_planes_usuario", planesUsuario().filter(function (p) { return p.id !== plan.id; }));
    } else {
      guardarLS("lbf_cancelados", cancelados().concat([plan.id]));
    }
    aviso("Plan cancelado."); if (despues) despues();
  });
}


/* =====================================================================
   SECCIÓN 5 · CREAR UN PLAN
   ===================================================================== */
function iniciarCrear() {
  const f = $("#form-crear");
  const el = function (id) { return document.getElementById(id); };
  let maximo = 6, imagen = null, coords = null, mapa = null, marcador = null, editando = null;

  el("f-fecha").min = isoDe(HOY);
  el("f-cat").innerHTML = '<option value="">Selecciona una categoría</option>' + Object.keys(CATEGORIAS).map(function (k) { return '<option value="' + k + '">' + CATEGORIAS[k].nombre + "</option>"; }).join("");

  /* Aviso para visitantes o sin verificar */
  const av = el("aviso-crear");
  if (!sesionActiva()) { av.hidden = false; av.innerHTML = 'Puedes preparar tu plan, pero para publicarlo necesitas <a href="acceso.html?volver=crear-plan.html">iniciar sesión o registrarte</a>.'; }
  else if (!estaVerificado()) { av.hidden = false; av.innerHTML = 'Para publicar un plan primero debes <a href="verificacion.html">verificar tu identidad</a>.'; }

  /* Rellenar desde otro plan (duplicar, repetir, editar) */
  const origenId = leerParametro("duplicar") || leerParametro("repetir") || leerParametro("editar");
  if (origenId) {
    const o = buscarPlan(origenId) || PLANES_PASADOS.filter(function (p) { return p.id === origenId; })[0];
    if (o) {
      el("f-titulo").value = o.titulo; el("f-cat").value = o.cat;
      if (o.descripcion) el("f-desc").value = o.descripcion;
      if (o.lugar) el("f-lugar").value = o.lugar;
      if (o.total) maximo = o.total;
      if (o.foto) imagen = o.foto;
      if (typeof o.lat === "number") coords = { lat: o.lat, lng: o.lng };
      if (o.rec) { el("f-rec").checked = true; el("f-rec-tipo").value = o.rec; }
      if (leerParametro("editar") && o.organiza === "yo") { editando = o; el("f-fecha").value = o.iso; el("f-hora").value = o.hora; el("f-dur").value = o.duracion || ""; }
      $("h1").textContent = leerParametro("editar") ? "Edita tu plan" : (leerParametro("repetir") ? "Repite este plan" : "Duplica este plan");
    }
  }

  /* Contador de personas */
  function pintarMax() { el("f-max").textContent = maximo; vistaPrevia(); }
  el("menos").addEventListener("click", function () { maximo = Math.max(2, maximo - 1); pintarMax(); });
  el("mas").addEventListener("click", function () { maximo = Math.min(20, maximo + 1); pintarMax(); });

  /* Recurrente */
  function pintarRec() { el("f-rec-tipo").disabled = !el("f-rec").checked; vistaPrevia(); }
  el("f-rec").addEventListener("change", pintarRec);

  /* Imagen (clic o arrastrar) */
  const zona = el("zona-imagen");
  function pintarImagen() {
    zona.innerHTML = imagen ? '<img src="' + imagen + '" alt="Imagen del plan"><input type="file" id="f-imagen" accept="image/*" aria-label="Cambiar imagen">' :
      '<div><strong>Arrastra una imagen aquí</strong><br>o haz clic para subirla (opcional)</div><input type="file" id="f-imagen" accept="image/*" aria-label="Subir imagen">';
    el("f-imagen").addEventListener("change", function (e) { if (e.target.files[0]) subir(e.target.files[0]); });
    vistaPrevia();
  }
  function subir(archivo) { leerImagen(archivo, 900).then(function (d) { imagen = d; pintarImagen(); }).catch(function () { aviso("No pudimos leer esa imagen."); }); }
  ["dragenter", "dragover"].forEach(function (ev) { zona.addEventListener(ev, function (e) { e.preventDefault(); zona.classList.add("sobre"); }); });
  ["dragleave", "drop"].forEach(function (ev) { zona.addEventListener(ev, function () { zona.classList.remove("sobre"); }); });
  zona.addEventListener("drop", function (e) { e.preventDefault(); if (e.dataTransfer.files[0]) subir(e.dataTransfer.files[0]); });

  /* Mapa y búsqueda de lugar */
  mapa = crearMapa("mapa-crear", coords ? [coords.lat, coords.lng] : [52.5163, 13.3777], coords ? 14 : 11, "img/mapas/berlin.png");
  function ponerPin(lat, lng) {
    coords = { lat: lat, lng: lng };
    if (!mapa) return;
    if (marcador) marcador.remove();
    marcador = pinCategoria(mapa, lat, lng, el("f-cat").value || "juegos");
  }
  if (mapa) {
    if (coords) ponerPin(coords.lat, coords.lng);
    mapa.on("click", function (e) { ponerPin(e.latlng.lat, e.latlng.lng); });
  }
  function buscarLugar() {
    const t = el("f-lugar").value.trim(); if (!t) return;
    geocodificar(t).then(function (g) {
      if (!g) { aviso("No encontramos ese lugar en el mapa. Puedes tocar el mapa para marcarlo."); return; }
      if (mapa) mapa.flyTo([g.lat, g.lng], 15);
      ponerPin(g.lat, g.lng);
    });
  }
  el("f-lugar").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); buscarLugar(); } });
  el("f-lugar").addEventListener("change", buscarLugar);

  /* Vista previa en vivo */
  function datosFormulario() {
    return {
      id: editando ? editando.id : "u" + Date.now(), cat: el("f-cat").value || "juegos", titulo: el("f-titulo").value.trim() || "Título de tu plan",
      foto: imagen, iso: el("f-fecha").value, hora: el("f-hora").value || "12:00", duracion: el("f-dur").value,
      lugar: el("f-lugar").value.trim() || "Lugar del plan", organiza: "yo", asistentes: ["yo"], total: maximo,
      rec: el("f-rec").checked ? el("f-rec-tipo").value : null,
      lat: coords ? coords.lat : undefined, lng: coords ? coords.lng : undefined, descripcion: el("f-desc").value.trim()
    };
  }
  function vistaPrevia() {
    const p = datosFormulario();
    if (!p.iso) p.en = 7;
    const c = CATEGORIAS[p.cat];
    const u = usuario();
    el("previa-tarjeta").innerHTML = '<article class="tarjeta" data-cat="' + p.cat + '"><div class="tarjeta__foto"' + (p.foto ? "" : ' style="background:var(--crema)"') + ">" +
      fotoPlan(p) + '<span class="etiqueta">' + (el("f-cat").value ? c.nombre : "Categoría") + "</span></div>" +
      '<div class="tarjeta__cuerpo"><h3 class="tarjeta__titulo">' + escapar(p.titulo) + '</h3><p class="tarjeta__meta">' + (p.iso ? textoFecha(fechaDe(p)) : "Fecha y hora") + "<br>" + escapar(p.lugar) + "</p>" +
      '<div class="tarjeta__pie"><span>Organiza: ' + escapar(u ? u.nombre.split(" ")[0] : "Tú") + "</span><span>1/" + maximo + " plazas</span></div></div></article>";
    if (marcador && el("f-cat").value) marcador.setStyle({ color: c.color });
  }
  ["f-titulo", "f-cat", "f-fecha", "f-hora", "f-dur", "f-lugar", "f-rec-tipo", "f-desc"].forEach(function (id) {
    el(id).addEventListener("input", vistaPrevia); el(id).addEventListener("change", vistaPrevia);
  });
  el("btn-previa").addEventListener("click", function () {
    el("previa").scrollIntoView({ behavior: "smooth", block: "center" });
    el("previa").classList.add("resaltada"); setTimeout(function () { el("previa").classList.remove("resaltada"); }, 1200);
  });

  /* Publicar */
  function marcar(idCampo, mal) { const c = el(idCampo).closest(".campo"); if (c) c.classList.toggle("con-error", mal); return mal; }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    const p = datosFormulario();
    const errores = [
      marcar("f-titulo", !el("f-titulo").value.trim()), marcar("f-cat", !el("f-cat").value),
      marcar("f-fecha", !p.iso || p.iso < isoDe(HOY)), marcar("f-hora", !el("f-hora").value),
      marcar("f-lugar", !el("f-lugar").value.trim()), marcar("f-desc", el("f-desc").value.trim().length < 10)
    ];
    if (errores.some(Boolean)) { const m = $(".con-error", f); if (m) m.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    if (!exigirVerificado()) return;
    let lista = planesUsuario();
    if (editando) lista = lista.map(function (x) { return x.id === editando.id ? Object.assign({}, x, p, { asistentes: x.asistentes }) : x; });
    else lista.push(p);
    guardarLS("lbf_planes_usuario", lista);
    f.hidden = true; el("exito").classList.add("visible");
    el("exito-enlace").href = urlPlan(p);
    el("exito").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  pintarMax(); pintarRec(); pintarImagen();
}


/* =====================================================================
   SECCIÓN 6 · ACCESO (iniciar sesión / registrarse)
   ===================================================================== */
function iniciarAcceso() {
  const volver = leerParametro("volver") || "index.html";
  function mostrar(modo) {
    $("#form-login").hidden = modo !== "login"; $("#form-registro").hidden = modo !== "registro";
    $$("[data-modo]").forEach(function (b) { b.classList.toggle("activo", b.getAttribute("data-modo") === modo); b.setAttribute("aria-selected", b.getAttribute("data-modo") === modo); });
  }
  $$("[data-modo]").forEach(function (b) { b.addEventListener("click", function () { mostrar(b.getAttribute("data-modo")); }); });
  mostrar(leerParametro("modo") === "registro" ? "registro" : "login");

  function valida(f) {
    let ok = true;
    $$(".campo", f).forEach(function (c) {
      const i = $("input", c); if (!i) return;
      let mal = false;
      if (i.type === "email") mal = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value);
      else if (i.type === "password") mal = i.value.length < 6;
      else if (i.type === "text") mal = i.value.trim().length < 2;
      c.classList.toggle("con-error", mal); if (mal) ok = false;
    });
    return ok;
  }
  $("#form-login").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!valida(this)) return;
    guardarLS("lbf_sesion", true);
    /* Si no hay una cuenta registrada en este navegador, entra la persona demo */
    if (!leerLS("lbf_usuario", null) && leerLS("lbf_unidos", null) === null) guardarLS("lbf_unidos", ["ajedrez"]);
    location.href = volver;
  });
  $("#form-registro").addEventListener("submit", function (e) {
    e.preventDefault();
    const bien = valida(this);
    const terminos = $("#acepto");
    $("#error-terminos").hidden = terminos.checked;
    if (!bien || !terminos.checked) return;
    guardarLS("lbf_usuario", { nombre: this.elements.nombre.value.trim(), correo: this.elements.correo.value.trim(), verificado: false });
    borrarLS("lbf_foto"); borrarLS("lbf_verif");
    guardarLS("lbf_sesion", true); guardarLS("lbf_unidos", []);
    location.href = "verificacion.html";
  });
}


/* =====================================================================
   SECCIÓN 7 · VERIFICACIÓN DE IDENTIDAD
   Pasos: 0 intro · 1 correo y teléfono · 2 documento · 3 selfie ·
          4 revisión · 5 elegir intereses · 6 ya verificada
   Todo es simulado: cualquier código de 6 dígitos vale y la revisión se
   resuelve con los botones "demo" de la pantalla de revisión.
   La verificación es OBLIGATORIA para unirse a planes y publicarlos.
   ===================================================================== */
function iniciarVerificacion() {
  if (!sesionActiva()) return irAAcceso("registro");
  const app = $("#verif-app");
  const u = usuario();
  let estado = leerLS("lbf_verif", { paso: 0, correo: false, tel: false, doc: "dni", frente: false, dorso: false, selfie: false });
  let enMemoria = { frente: null, dorso: null };
  let error = leerParametro("estado") === "error";
  if (error) estado.paso = 4;
  if (u.verificado && !error && estado.paso < 5) estado.paso = 6;   /* ya verificada */
  function guardar() { guardarLS("lbf_verif", estado); }
  function ir(n) { estado.paso = n; error = false; guardar(); pintar(); window.scrollTo(0, 0); }

  const PASOS = [
    ["Correo y teléfono", "Confirma tus datos de contacto"],
    ["Documento de identidad", "Sube una foto de tu documento"],
    ["Selfie", "Confirma que eres tú"],
    ["Revisión", "La revisamos y te avisamos"]
  ];
  function lateral() {
    const p = estado.paso;
    const items = PASOS.map(function (s, i) {
      const n = i + 1;
      const cls = p === 6 || p > n ? "hecho" : (p === n ? (error && n === 4 ? "error" : "activo") : "");
      return '<li class="' + cls + '"><span class="pasos-verif__num">' + (cls === "hecho" ? "✓" : (cls === "error" ? "!" : n)) + "</span><div><strong>" + s[0] + "</strong><small>" + s[1] + "</small></div></li>";
    }).join("");
    return '<aside><h1 style="font-size:32px">Verifica tu identidad</h1><p class="subtitulo">Todas las personas de la comunidad están verificadas. Así sabemos que detrás de cada perfil hay alguien real.</p>' +
      '<ol class="pasos-verif">' + items + '</ol><div class="verif__privacidad"><strong>Tu privacidad</strong><p>Usamos tu documento y tu selfie solo para comprobar que eres tú. No se muestran a otras personas. Tu selfie será tu foto de perfil.</p></div></aside>';
  }

  function paso0() {
    return '<div class="verif__paso-n">Antes de empezar</div><h2>Para unirte a planes, primero verifícate</h2>' +
      '<p class="verif__intro">Es obligatorio y tarda unos 5 minutos. Así mantenemos la comunidad segura para todas las personas.</p>' +
      '<ul class="beneficios">' +
      '<li><span class="punto">' + icono("check") + '</span><div><strong>Perfiles reales</strong><span class="d">Cada persona demuestra que existe y que su foto es suya.</span></div></li>' +
      '<li><span class="punto">' + icono("personas") + '</span><div><strong>Grupos pequeños y de confianza</strong><span class="d">Solo conocerás a personas que también pasaron por esto.</span></div></li>' +
      '<li><span class="punto">' + icono("pin") + '</span><div><strong>Más seguridad en cada plan</strong><span class="d">Puedes unirte y publicar planes con tranquilidad.</span></div></li></ul>' +
      '<p style="font-weight:700;font-size:14px;margin:0 0 10px">Qué necesitas</p><ul class="requisitos"><li>Tu correo</li><li>Tu teléfono</li><li>Documento de identidad</li><li>Una cámara para el selfie</li></ul>' +
      '<div class="verif__pie"><span></span><div class="derecha"><button class="boton" id="siguiente">Empezar verificación</button></div></div>';
  }
  function bloqueCodigo(clave, etiqueta, valor, tipo, ph) {
    const ok = estado[clave];
    return '<div class="campo"><label for="v-' + clave + '">' + etiqueta + "</label>" +
      (clave === "tel" ? '<div class="telefono"><select aria-label="Prefijo"><option>+49</option><option>+58</option><option>+34</option><option>+1</option></select>' : "") +
      '<div class="campo-boton"><input id="v-' + clave + '" type="' + tipo + '" value="' + escapar(valor) + '" placeholder="' + ph + '"' + (ok ? " disabled" : "") + ">" +
      (ok ? '<span class="ok">' + icono("check") + " Verificado</span>" : '<button class="boton boton--contorno" type="button" data-enviar="' + clave + '">Enviar código</button>') + "</div>" +
      (clave === "tel" ? "</div>" : "") + '<span class="campo__error">Revisa este dato.</span></div>' +
      '<div class="codigo-bloque" id="cod-' + clave + '" hidden><span style="font-weight:700;font-size:14px">Introduce el código de 6 dígitos</span><div class="codigo">' +
      [0, 1, 2, 3, 4, 5].map(function (i) { return '<input inputmode="numeric" maxlength="1" aria-label="Dígito ' + (i + 1) + '" data-d="' + clave + '">'; }).join("") +
      '</div><div class="ayuda-fila"><span>En esta demo sirve cualquier código de 6 dígitos.</span><button type="button" data-confirmar="' + clave + '">Confirmar código</button></div></div>';
  }
  function paso1() {
    const listo = estado.correo && estado.tel;
    return '<div class="verif__paso-n">Paso 1 de 4</div><h2>Correo y teléfono</h2><p class="verif__intro">Te enviaremos un código a cada uno para confirmar que son tuyos.</p>' +
      bloqueCodigo("correo", "Correo electrónico", u.correo || "", "email", "tu@correo.com") + '<hr class="verif__linea">' +
      bloqueCodigo("tel", "Teléfono móvil", "", "tel", "151 2345 6789") +
      '<div class="verif__pie"><button class="boton boton--contorno" id="atras">Atrás</button><div class="derecha"><button class="boton' + (listo ? "" : " desactivado") + '" id="siguiente"' + (listo ? "" : " disabled") + ">Continuar</button></div></div>";
  }
  function paso2() {
    const tipos = [["dni", "DNI / Cédula"], ["pasaporte", "Pasaporte"], ["permiso", "Permiso de residencia"]];
    function sub(lado, t) {
      const img = enMemoria[lado];
      return '<div class="subida" data-lado="' + lado + '">' + (img ? '<img src="' + img + '" alt="' + t + '">' : (estado[lado] ? '<div><div class="mas">✓</div><strong>' + t + "</strong><span>Subida</span></div>" : '<div><div class="mas">+</div><strong>' + t + "</strong><span>JPG o PNG · máx. 10 MB</span></div>")) + '<input type="file" accept="image/*" aria-label="' + t + '"></div>';
    }
    const listo = estado.frente && estado.dorso;
    return '<div class="verif__paso-n">Paso 2 de 4</div><h2>Documento de identidad</h2><p class="verif__intro">Elige el documento y sube fotos nítidas, sin reflejos y con todos los bordes visibles.</p>' +
      '<div class="tipos-doc">' + tipos.map(function (t) { return '<div class="tipo-doc"><input type="radio" name="tipo" id="td-' + t[0] + '" value="' + t[0] + '"' + (estado.doc === t[0] ? " checked" : "") + '><label for="td-' + t[0] + '">' + t[1] + "</label></div>"; }).join("") + "</div>" +
      '<div class="subidas" style="margin-top:22px">' + sub("frente", "Parte delantera") + sub("dorso", "Parte trasera") + "</div>" +
      '<ul class="consejos-foto"><li>Que se lea todo el texto</li><li>Sin reflejos ni sombras</li><li>Documento vigente</li></ul>' +
      '<p style="margin:14px 0 0"><button class="boton boton--contorno boton--pequeno" type="button" id="doc-ejemplo">Usar imágenes de ejemplo (demo)</button></p>' +
      '<div class="verif__pie"><button class="boton boton--contorno" id="atras">Atrás</button><div class="derecha"><button class="boton' + (listo ? "" : " desactivado") + '" id="siguiente"' + (listo ? "" : " disabled") + ">Continuar</button></div></div>";
  }
  function paso3() {
    const foto = leerLS("lbf_foto", null);
    return '<div class="verif__paso-n">Paso 3 de 4</div><h2>Tómate un selfie</h2><p class="verif__intro">Comparamos tu cara con la del documento. <strong>Esta foto será tu foto de perfil</strong>, así que elige una en la que se te vea bien.</p>' +
      '<div class="selfie"><div><div class="selfie__camara">' + (foto ? '<img src="' + foto + '" alt="Tu selfie">' : "") + '<div class="selfie__oval"></div><div class="selfie__etiqueta">' + (foto ? "" : "Centra tu cara dentro del óvalo") + '</div><input type="file" accept="image/*" capture="user" id="selfie-input" aria-label="Subir selfie" style="position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%"></div>' +
      '<p style="margin:14px 0 0"><button class="boton boton--contorno boton--pequeno" type="button" id="selfie-ejemplo">Usar foto de ejemplo (demo)</button></p></div>' +
      '<div><strong>Para que salga bien</strong><ul class="selfie__consejos"><li>Buena luz, de frente</li><li>Sin gafas de sol ni gorra</li><li>Solo tú en la foto</li></ul><p class="selfie__aviso">Tu foto solo se usa para verificar y como foto de tu perfil.</p></div></div>' +
      '<div class="verif__pie"><button class="boton boton--contorno" id="atras">Atrás</button><div class="derecha"><button class="boton' + (estado.selfie ? "" : " desactivado") + '" id="siguiente"' + (estado.selfie ? "" : " disabled") + ">Enviar para revisión</button></div></div>";
  }
  function paso4() {
    if (error) {
      return '<div class="verif__centro"><div class="icono-grande"><svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg></div>' +
        '<h2>No pudimos verificar tu identidad</h2><p class="verif__intro" style="margin:0">Puede pasar por varios motivos. Revisa esto e inténtalo de nuevo:</p>' +
        '<ul class="motivos"><li>La foto del documento estaba borrosa o cortada</li><li>El selfie no se parecía a la foto del documento</li><li>El documento no estaba vigente</li></ul>' +
        '<div class="boton-fila"><button class="boton" id="reintentar">Volver a intentarlo</button><a class="boton boton--contorno" href="contacto.html">Contactar con soporte</a></div></div>';
    }
    return '<div class="verif__centro"><div class="icono-grande"><svg viewBox="0 0 24 24"><path d="' + ICONOS.check + '"/></svg></div><h2>Estamos revisando tus datos</h2>' +
      '<p class="verif__intro" style="margin:0">Suele tardar menos de 24 horas. Te avisaremos por correo cuando esté listo. Mientras tanto, todavía no podrás unirte a planes ni publicar los tuyos.</p>' +
      '<div class="resumen-verif"><div>' + icono("check") + 'Correo y teléfono<span class="estado">Confirmados</span></div><div>' + icono("check") + 'Documento de identidad<span class="estado">Enviado</span></div><div>' + icono("check") + 'Selfie<span class="estado">Enviado</span></div></div>' +
      '<p class="insignia-ejemplo">Cuando te aprueben verás la insignia «Perfil verificado» en tu perfil.</p>' +
      '<div class="boton-fila"><a class="boton boton--contorno" href="descubrir.html">Mirar planes mientras tanto</a></div>' +
      '<p class="nota-demo">Solo para la demo: <button class="boton boton--pequeno" id="aprobar">Simular aprobación</button> <button class="boton boton--pequeno boton--contorno" id="rechazar">Simular rechazo</button></p></div>';
  }
  function paso5() {
    const elegidos = leerLS("lbf_intereses", []);
    return '<div class="verif__centro" style="max-width:none"><div class="icono-grande"><svg viewBox="0 0 24 24"><path d="' + ICONOS.check + '"/></svg></div><h2>Listo, tu perfil está verificado</h2>' +
      '<p class="verif__intro" style="margin:0">Cuéntanos qué te gusta para recomendarte los mejores planes (puedes cambiarlo cuando quieras).</p>' +
      '<div class="intereses-elegir">' + Object.keys(CATEGORIAS).map(function (k) {
        return '<div class="interes-elegir" data-cat="' + k + '"><input type="checkbox" id="i-' + k + '" value="' + k + '"' + (elegidos.indexOf(k) !== -1 ? " checked" : "") + '><label for="i-' + k + '"><img src="img/ilustraciones/' + CATEGORIAS[k].mascota + '.svg" alt="">' + CATEGORIAS[k].nombre + "</label></div>";
      }).join("") + '</div><div class="boton-fila"><button class="boton" id="terminar">Ver planes</button></div></div>';
  }
  function paso6() {
    return '<div class="verif__centro"><div class="icono-grande"><svg viewBox="0 0 24 24"><path d="' + ICONOS.check + '"/></svg></div><h2>Tu perfil ya está verificado</h2><p class="verif__intro" style="margin:0">No necesitas hacer nada más. Ya puedes unirte a planes y publicar los tuyos.</p>' +
      '<div class="boton-fila"><a class="boton" href="descubrir.html">Ver planes</a><a class="boton boton--contorno" href="perfil.html">Ir a mi perfil</a></div></div>';
  }

  function pintar() {
    const vistas = [paso0, paso1, paso2, paso3, paso4, paso5, paso6];
    app.innerHTML = lateral() + '<section class="verif__tarjeta" aria-live="polite">' + vistas[estado.paso]() + "</section>";
    enlazar();
  }

  function enlazar() {
    const sig = $("#siguiente"), atr = $("#atras");
    if (sig) sig.addEventListener("click", function () { ir(estado.paso + 1); });
    if (atr) atr.addEventListener("click", function () { ir(estado.paso - 1); });

    /* Paso 1: códigos */
    $$("[data-enviar]").forEach(function (b) {
      b.addEventListener("click", function () {
        const k = b.getAttribute("data-enviar"), v = $("#v-" + k).value.trim();
        const valido = k === "correo" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : v.replace(/\D/g, "").length >= 7;
        $("#v-" + k).closest(".campo").classList.toggle("con-error", !valido);
        if (!valido) return;
        $("#cod-" + k).hidden = false; $("#cod-" + k).querySelector("input").focus();
      });
    });
    $$(".codigo input").forEach(function (inp) {
      const grupo = function () { return $$('[data-d="' + inp.getAttribute("data-d") + '"]'); };
      inp.addEventListener("input", function () {
        inp.value = inp.value.replace(/\D/g, "");
        const g = grupo(), pos = g.indexOf(inp);
        if (inp.value && g[pos + 1]) g[pos + 1].focus();
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !inp.value) { const g = grupo(), p = g.indexOf(inp); if (g[p - 1]) g[p - 1].focus(); }
      });
    });
    $$("[data-confirmar]").forEach(function (b) {
      b.addEventListener("click", function () {
        const k = b.getAttribute("data-confirmar");
        const codigo = $$('[data-d="' + k + '"]').map(function (x) { return x.value; }).join("");
        if (codigo.length < 6) { aviso("Escribe los 6 dígitos del código."); return; }
        estado[k] = true; guardar(); pintar();
      });
    });

    /* Paso 2: documento */
    $$('input[name="tipo"]').forEach(function (r) { r.addEventListener("change", function () { estado.doc = r.value; guardar(); }); });
    $$(".subida input").forEach(function (inp) {
      inp.addEventListener("change", function () {
        const lado = inp.closest(".subida").getAttribute("data-lado");
        if (!inp.files[0]) return;
        leerImagen(inp.files[0], 700).then(function (d) { enMemoria[lado] = d; estado[lado] = true; guardar(); pintar(); });
      });
    });
    const ej = $("#doc-ejemplo");
    if (ej) ej.addEventListener("click", function () {
      enMemoria.frente = imagenEjemplo("Documento de ejemplo · delantera"); enMemoria.dorso = imagenEjemplo("Documento de ejemplo · trasera");
      estado.frente = true; estado.dorso = true; guardar(); pintar();
    });

    /* Paso 3: selfie → se convierte en la foto de perfil */
    const si = $("#selfie-input");
    if (si) si.addEventListener("change", function () {
      if (!si.files[0]) return;
      leerImagen(si.files[0], 500).then(function (d) { guardarLS("lbf_foto", d); estado.selfie = true; guardar(); pintar(); });
    });
    const se = $("#selfie-ejemplo");
    if (se) se.addEventListener("click", function () {
      reducirImagen("img/personas/gabriela.jpg", 500).catch(function () { return "img/personas/gabriela.jpg"; })
        .then(function (d) { guardarLS("lbf_foto", d); estado.selfie = true; guardar(); pintar(); });
    });

    /* Paso 4: revisión (demo) */
    const ap = $("#aprobar"), re = $("#rechazar"), rei = $("#reintentar");
    if (ap) ap.addEventListener("click", function () {
      const us = leerLS("lbf_usuario", null);
      if (us) { us.verificado = true; guardarLS("lbf_usuario", us); }
      ir(5);
    });
    if (re) re.addEventListener("click", function () { error = true; history.replaceState(null, "", "verificacion.html?estado=error"); pintar(); });
    if (rei) rei.addEventListener("click", function () {
      estado.frente = false; estado.dorso = false; estado.selfie = false; enMemoria = { frente: null, dorso: null };
      history.replaceState(null, "", "verificacion.html"); ir(2);
    });

    /* Paso 5: intereses */
    const t = $("#terminar");
    if (t) t.addEventListener("click", function () {
      guardarLS("lbf_intereses", $$(".interes-elegir input:checked").map(function (x) { return x.value; }));
      location.href = "descubrir.html";
    });
  }
  pintar();
}


/* =====================================================================
   SECCIÓN 8 · MIS PLANES
   ===================================================================== */
function iniciarMisPlanes() {
  if (!sesionActiva()) return irAAcceso();
  const app = $("#mis-planes-app");
  let pestana = leerParametro("tab") || "proximos";

  function proximos() {
    return todosLosPlanes().filter(function (p) { return (esMio(p) || estaUnido(p)) && esFuturo(p); }).sort(function (a, b) { return fechaDe(a) - fechaDe(b); });
  }
  function tarjetaGestion(p) {
    const botones = esMio(p) ?
      '<a class="boton boton--pequeno boton--contorno" href="' + urlPlan(p) + '#quien">Ver participantes</a>' +
      '<a class="boton boton--pequeno boton--contorno" href="crear-plan.html?duplicar=' + encodeURIComponent(p.id) + '">Duplicar</a>' +
      (p.organiza === "yo" ? '<a class="boton boton--pequeno boton--contorno" href="crear-plan.html?editar=' + encodeURIComponent(p.id) + '">Editar</a>' : "") +
      '<button class="boton boton--pequeno" data-cancelar="' + escapar(p.id) + '">Cancelar plan</button>' :
      '<a class="boton boton--pequeno boton--contorno" href="' + urlPlan(p) + '">Ver chat</a><button class="boton boton--pequeno" data-salir="' + escapar(p.id) + '">Salir del plan</button>';
    return "<div>" + tarjetaPlan(p) + '<div class="tarjeta__acciones">' + botones + "</div></div>";
  }

  function pintar() {
    const tabs = [["proximos", "Próximos"], ["guardados", "Guardados"], ["pasados", "Pasados"], ["chats", "Chats"], ["notificaciones", "Notificaciones"]];
    let cuerpo = "";
    if (pestana === "proximos") {
      const l = proximos();
      cuerpo = l.length ? '<div class="rejilla rejilla--3">' + l.map(tarjetaGestion).join("") + "</div>" :
        '<div class="mis-planes__vacio"><img src="img/ilustraciones/chispa.svg" alt=""><h2>Aún no tienes planes próximos</h2><p><a href="descubrir.html">Descubre planes</a> o <a href="crear-plan.html">crea el tuyo</a>.</p></div>';
    } else if (pestana === "guardados") {
      const ids = guardados();
      const l = todosLosPlanes().filter(function (p) { return ids.indexOf(p.id) !== -1; });
      cuerpo = l.length ? '<div class="rejilla rejilla--3">' + l.map(function (p) { return tarjetaPlan(p); }).join("") + "</div>" :
        '<div class="mis-planes__vacio"><img src="img/ilustraciones/cotufa.svg" alt=""><h2>No has guardado ningún plan</h2><p>Toca el corazón de un plan para guardarlo aquí. <a href="descubrir.html">Descubrir planes</a></p></div>';
    } else if (pestana === "pasados") {
      cuerpo = '<div class="rejilla rejilla--3">' + PLANES_PASADOS.map(tarjetaPasado).join("") + "</div>";
    } else if (pestana === "chats") {
      const l = proximos();
      cuerpo = l.length ? '<ul class="chats">' + l.map(function (p) {
        return '<li><a href="' + urlPlan(p) + '" data-cat="' + p.cat + '"><span class="punto-cat"></span><div><strong>' + escapar(p.titulo) + "</strong><small>" + textoFecha(fechaDe(p)) + " · " + ocupadas(p) + " personas</small></div></a></li>";
      }).join("") + "</ul>" : '<div class="mis-planes__vacio"><p>Los chats aparecen cuando te unes a un plan.</p></div>';
    } else {
      cuerpo = '<ul class="notificaciones">' + NOTIFICACIONES.map(function (n) {
        return '<li class="notificacion' + (n.nueva ? " nueva" : "") + '"><span class="notificacion__punto"></span><div><strong>' + n.titulo + "</strong><span>" + n.texto + "</span></div></li>";
      }).join("") + "</ul>";
    }
    app.innerHTML = '<div class="pestanas" role="tablist">' + tabs.map(function (t) { return '<button role="tab" data-tab="' + t[0] + '" class="' + (t[0] === pestana ? "activo" : "") + '" aria-selected="' + (t[0] === pestana) + '">' + t[1] + "</button>"; }).join("") + "</div>" + cuerpo;
    $$("[data-tab]", app).forEach(function (b) { b.addEventListener("click", function () { pestana = b.getAttribute("data-tab"); pintar(); }); });
    $$("[data-cancelar]", app).forEach(function (b) { b.addEventListener("click", function () { cancelarPlan(buscarPlan(b.getAttribute("data-cancelar")), pintar); }); });
    $$("[data-salir]", app).forEach(function (b) {
      b.addEventListener("click", function () {
        const id = b.getAttribute("data-salir");
        confirmar("¿Salir del plan?", "Liberarás tu plaza para otra persona.", "Salir del plan", function () { guardarLS("lbf_unidos", unidos().filter(function (x) { return x !== id; })); pintar(); });
      });
    });
  }
  pintar();
}


/* =====================================================================
   SECCIÓN 9 · PERFIL
   perfil.html          → mi perfil (con ajustes)
   perfil.html?u=cami   → perfil público de otra persona
   ===================================================================== */
function iniciarPerfil() {
  const app = $("#perfil-app");
  const otro = leerParametro("u");
  const claves = Object.keys(CATEGORIAS);
  const u0 = usuario();

  if (otro && PERSONAS[otro] && !(otro === "gabriela" && u0 && u0.demo)) {
    const p = personaDe(otro);
    const suyos = todosLosPlanes().filter(function (x) { return x.organiza === otro && esFuturo(x); });
    app.innerHTML = '<div class="perfil-pagina"><aside class="perfil-lateral"><div class="foto"><img src="' + p.foto + '" alt="' + escapar(p.nombre) + '"></div><h1>' + escapar(p.nombre) + '</h1><span class="verificado verificado--pastilla">' + icono("check") + "Perfil verificado</span><p>" + p.planes + " planes organizados</p></aside>" +
      '<div><section class="perfil-bloque"><h2>Sobre ' + escapar(p.corto) + "</h2><p>" + escapar(p.bio) + '</p></section><section class="perfil-bloque"><h2>Planes próximos</h2>' +
      (suyos.length ? '<div class="rejilla rejilla--2">' + suyos.map(function (x) { return tarjetaPlan(x); }).join("") + "</div>" : "<p>No tiene planes próximos ahora mismo.</p>") + "</section></div></div>";
    return;
  }

  if (!sesionActiva()) return irAAcceso();
  const ajustes = leerLS("lbf_ajustes", { visible: true, correos: true, pasados: false });
  const coincidido = ["cami", "sofia", "dani", "megan", "santi"];

  function ajuste(clave, titulo, nota) {
    return '<label class="interruptor"><input type="checkbox" data-ajuste="' + clave + '"' + (ajustes[clave] ? " checked" : "") + '><span class="interruptor__pista"></span><span>' + titulo + (nota ? "<small>" + nota + "</small>" : "") + "</span></label>";
  }
  function pintar() {
    const us = usuario();
    const mios = leerLS("lbf_intereses", []);
    app.innerHTML = '<div class="perfil-pagina"><aside class="perfil-lateral"><div class="foto">' + (us.foto ? '<img src="' + us.foto + '" alt="Tu foto de perfil">' : '<div class="avatar--inicial" style="width:100%;height:100%;font-size:64px;border-radius:0">' + escapar(us.nombre.charAt(0).toUpperCase()) + "</div>") + "</div>" +
      "<h1>" + escapar(us.nombre) + "</h1>" + (us.verificado ? '<span class="verificado verificado--pastilla">' + icono("check") + "Perfil verificado</span>" : '<span class="verificado verificado--pastilla">Sin verificar</span>') +
      "<p>" + (us.demo ? "3 planes organizados" : "Miembro nuevo") + '</p><a class="boton boton--contorno" href="mis-planes.html">Mis planes</a></aside><div>' +
      '<section class="perfil-bloque"><h2>Sobre mí</h2><p class="sub">Una frase para que el grupo te conozca.</p><textarea id="bio" maxlength="240" placeholder="Cuéntanos qué te gusta hacer...">' + escapar(leerLS("lbf_bio", us.demo ? PERSONAS.gabriela.bio : "")) + '</textarea><p style="margin:12px 0 0"><button class="boton boton--pequeno" id="guardar-bio">Guardar</button><span class="guardado-ok" id="ok-bio">Guardado ✓</span></p></section>' +
      '<section class="perfil-bloque"><h2>Mis intereses</h2><p class="sub">Los usamos para recomendarte planes.</p><div class="filtros__fila" id="mis-chips">' + claves.map(function (k) { return '<button type="button" class="chip' + (mios.indexOf(k) !== -1 ? " activo" : "") + '" data-cat="' + k + '" data-int="' + k + '">' + CATEGORIAS[k].nombre + "</button>"; }).join("") + "</div></section>" +
      '<section class="perfil-bloque"><h2>Verificación</h2><div class="estado-verif">' + icono("check") + '<div><strong>' + (us.verificado ? "Identidad verificada" : "Verificación pendiente") + '</strong><br><span style="font-size:14px;color:var(--texto-suave)">' + (us.verificado ? "Puedes unirte a planes y publicar los tuyos." : "Es obligatoria para unirte a planes y publicar los tuyos.") + "</span></div>" + (us.verificado ? "" : '<a class="boton boton--pequeno" style="margin-left:auto" href="verificacion.html">Verificar</a>') + "</div></section>" +
      '<section class="perfil-bloque"><h2>Personas con las que he coincidido</h2><p class="sub">Quienes han ido contigo a algún plan.</p><div class="coincidencias">' + coincidido.map(function (id) { const p = personaDe(id); return '<a class="avatar-item" href="perfil.html?u=' + id + '">' + avatarHTML(p) + "<span>" + escapar(p.corto) + "</span></a>"; }).join("") + "</div></section>" +
      '<section class="perfil-bloque"><h2>Configuración y privacidad</h2><div class="ajustes">' +
      ajuste("visible", "Mi perfil es visible para quien coincida conmigo en un plan", "Si lo apagas, solo verán tu nombre y tu foto.") + ajuste("correos", "Recibir avisos por correo", "Recordatorios de planes y mensajes del grupo.") + ajuste("pasados", "Mostrar mis planes pasados en mi perfil", "") +
      '</div><p style="margin:22px 0 0"><button class="boton boton--contorno" id="salir-perfil">Cerrar sesión</button></p></section></div></div>';

    $("#guardar-bio").addEventListener("click", function () { guardarLS("lbf_bio", $("#bio").value.trim()); const o = $("#ok-bio"); o.classList.add("visible"); setTimeout(function () { o.classList.remove("visible"); }, 1800); });
    $$("[data-int]").forEach(function (b) {
      b.addEventListener("click", function () {
        let l = leerLS("lbf_intereses", []); const k = b.getAttribute("data-int");
        if (l.indexOf(k) === -1) l.push(k); else l = l.filter(function (x) { return x !== k; });
        guardarLS("lbf_intereses", l); b.classList.toggle("activo");
      });
    });
    $$("[data-ajuste]").forEach(function (i) { i.addEventListener("change", function () { ajustes[i.getAttribute("data-ajuste")] = i.checked; guardarLS("lbf_ajustes", ajustes); }); });
    $("#salir-perfil").addEventListener("click", function () { cerrarSesion(); location.href = "index.html"; });
  }
  pintar();
}


/* =====================================================================
   SECCIÓN 10 · CONTACTO (formulario simulado)
   ===================================================================== */
function iniciarContacto() {
  const f = $("#form-contacto");
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    let ok = true;
    $$(".campo", f).forEach(function (c) {
      const i = $("input, textarea, select", c);
      const mal = i.type === "email" ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value) : i.value.trim().length < 3;
      c.classList.toggle("con-error", mal); if (mal) ok = false;
    });
    if (!ok) return;
    f.hidden = true; $("#contacto-ok").classList.add("visible");
  });
}


/* =====================================================================
   SECCIÓN 11 · ARRANQUE
   Cada <body> tiene data-pagina="home|descubrir|..." y aquí se decide
   qué se ejecuta.
   ===================================================================== */
document.addEventListener("DOMContentLoaded", function () {
  iniciarCabecera();
  iniciarBotonDemo();
  activarClicsGlobales();
  iniciarBuscador();
  const acciones = {
    home: iniciarHome, descubrir: iniciarDescubrir, detalle: iniciarDetalle, crear: iniciarCrear,
    acceso: iniciarAcceso, verificacion: iniciarVerificacion, "mis-planes": iniciarMisPlanes,
    perfil: iniciarPerfil, contacto: iniciarContacto
  };
  const fn = acciones[document.body.getAttribute("data-pagina")];
  if (fn) fn();
});
