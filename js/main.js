/* =====================================================================
   LET'S BE FRIENDS · main.js
   ---------------------------------------------------------------------
   Aquí está TODO el JavaScript de la web. Secciones:

     0. DATOS          (categorías y planes de ejemplo: edítalos aquí)
     1. COMÚN          (sesión, menú, botón demo, funciones de tarjetas)
     2. HOME           (index.html)
     3. DESCUBRIR      (descubrir.html)
     4. DETALLE        (detalle-plan.html)
     5. CREAR UN PLAN  (crear-plan.html)
     6. ARRANQUE       (decide qué código ejecutar según la página)

   IMPORTANTE: la web está publicada en GitHub Pages, que NO tiene
   servidor. Por eso todo lo "real" (login, guardar planes, chat) está
   SIMULADO con datos de ejemplo y con localStorage (una memoria pequeña
   que guarda el propio navegador). Más adelante se puede conectar a un
   servicio real.
   ===================================================================== */


/* =====================================================================
   SECCIÓN 0 · DATOS
   ===================================================================== */

/* Categorías: nombre que se ve, color y qué ilustración las representa.
   La "clave" (arte, deporte...) es la que usan los planes y el CSS. */
const CATEGORIAS = {
  arte:       { nombre: "Arte",       color: "#FCA2BD", mascota: "ilust-15" },
  deporte:    { nombre: "Deporte",    color: "#407DED", mascota: "ilust-12" },
  senderismo: { nombre: "Senderismo", color: "#FD5F5E", mascota: "ilust-17" },
  juegos:     { nombre: "Juegos",     color: "#FABC1F", mascota: "ilust-11" },
  cine:       { nombre: "Cine",       color: "#B4D25B", mascota: "ilust-13" },
  musica:     { nombre: "Música",     color: "#C38CF2", mascota: "ilust-14" },
  idiomas:    { nombre: "Idiomas",    color: "#67E0DC", mascota: "ilust-18" }
};

/* Planes de ejemplo. Para añadir uno nuevo, copia un bloque { ... },
   cambia los datos y ponle un id distinto.
   - cat:      clave de categoría (arriba)
   - foto:     ruta de la imagen (null = usa la ilustración de la categoría)
   - iso:      fecha en formato AAAA-MM-DD (se usa para filtrar)
   - fecha:    texto que se ve en la tarjeta
   - ocupadas / total: personas apuntadas / plazas totales
   - lat / lng: ubicación en el mapa (opcional) */
const PLANES = [
  { id: "ceramica", cat: "arte", titulo: "Hagamos cerámica juntos!", foto: "img/fotos/ceramica.jpg",
    iso: "2026-12-12", fecha: "Sáb 12 dic · 13:00", lugar: "Potsdamer Platz, Berlín", organiza: "Cami",
    ocupadas: 4, total: 6, lat: 52.5096, lng: 13.3760,
    descripcion: "Nos juntamos a pintar y modelar cerámica en un ambiente tranquilo. No hace falta experiencia: solo ganas de ensuciarse las manos y conocer gente nueva. Los materiales están incluidos." },
  { id: "futbol", cat: "deporte", titulo: "Únete a nuestro team!", foto: "img/fotos/futbol.jpg",
    iso: "2026-12-19", fecha: "Sáb 19 dic · 19:00", lugar: "Alexanderplatz, Berlín", organiza: "Juan",
    ocupadas: 5, total: 9, lat: 52.5219, lng: 13.4132,
    descripcion: "Partido amistoso de fútbol para todos los niveles. Buscamos completar el equipo para jugar un rato y tomar algo después. Lleva ropa deportiva y botella de agua." },
  { id: "ajedrez", cat: "juegos", titulo: "Juguemos ajedrez este finde", foto: "img/fotos/ajedrez.jpg",
    iso: "2026-12-13", fecha: "Dom 13 dic · 15:00", lugar: "Weissenburger Str 18, Berlín", organiza: "María",
    ocupadas: 5, total: 6, lat: 52.5430, lng: 13.4180,
    descripcion: "Tarde de ajedrez con café. Hay tableros para todos; si eres principiante, te explicamos. Haremos mini torneo por parejas." },
  { id: "avengers", cat: "cine", titulo: "Veamos juntos Avengers", foto: "img/fotos/avengers.jpg",
    iso: "2026-12-16", fecha: "Mié 16 dic · 19:00", lugar: "Cinemaxx, Berlín", organiza: "Gabriela",
    ocupadas: 3, total: 4, lat: 52.5098, lng: 13.3737,
    descripcion: "Vamos al cine a ver la película y después comentamos con calma tomando algo. Grupo pequeño para poder conversar." },
  { id: "senderismo", cat: "senderismo", titulo: "Subamos la montaña! (2,7k)", foto: "img/fotos/senderismo.jpg",
    iso: "2026-12-20", fecha: "Dom 20 dic · 10:00", lugar: "El Ávila, Caracas", organiza: "Santiago",
    ocupadas: 4, total: 6, lat: 10.5400, lng: -66.8700,
    descripcion: "Caminata hasta la cima, ritmo moderado. Salimos temprano, llevamos agua, snacks y buen ánimo. Paramos varias veces para fotos y descanso." },
  { id: "aleman", cat: "idiomas", titulo: "Practiquemos algo de alemán", foto: "img/fotos/aleman.jpg",
    iso: "2026-12-17", fecha: "Jue 17 dic · 14:00", lugar: "Potsdamer Platz, Berlín", organiza: "Martina",
    ocupadas: 2, total: 5, lat: 52.5096, lng: 13.3760,
    descripcion: "Café y conversación en alemán, sin presión. Todos los niveles bienvenidos; la idea es practicar hablando y ayudarnos entre todos." },
  { id: "disco", cat: "musica", titulo: "Vámonos de disco", foto: "img/fotos/disco.jpg",
    iso: "2026-12-19", fecha: "Sáb 19 dic · 22:00", lugar: "Teatro Kapital, Madrid", organiza: "Michelle",
    ocupadas: 5, total: 7, lat: 40.4108, lng: -3.6968,
    descripcion: "Noche de baile con buena música. Quedamos a la entrada para entrar juntas y juntos, y nos cuidamos entre todos." },
  { id: "uno", cat: "juegos", titulo: "Una tarde de UNO", foto: "img/fotos/uno.jpg",
    iso: "2026-12-16", fecha: "Mié 16 dic · 16:00", lugar: "Tiergarten, Berlín", organiza: "Juan David",
    ocupadas: 5, total: 6, lat: 52.5145, lng: 13.3501,
    descripcion: "Picnic con juegos de cartas. Traemos UNO y algo de comer; tú trae lo que quieras compartir." },
  { id: "correr", cat: "deporte", titulo: "Corramos 10k!", foto: "img/fotos/correr-10k.jpg",
    iso: "2026-12-12", fecha: "Sáb 12 dic · 11:00", lugar: "Tempelhof, Berlín", organiza: "Hannah",
    ocupadas: 3, total: 5, lat: 52.4733, lng: 13.4017,
    descripcion: "Salida de 10 km a ritmo cómodo (unos 6:00 min/km). Si necesitas ir más lento, el grupo se adapta." },
  { id: "feria", cat: "juegos", titulo: "Vamos a la feria de Spandau", foto: "img/fotos/feria.jpg",
    iso: "2026-12-13", fecha: "Dom 13 dic · 18:00", lugar: "Spandau, Berlín", organiza: "María Gabriela",
    ocupadas: 3, total: 4, lat: 52.5350, lng: 13.2000,
    descripcion: "Una tarde de atracciones, luces y algo dulce. Plan relajado para pasarla bien en grupo pequeño." },
  { id: "ceramica-grupo", cat: "arte", titulo: "Hagamos cerámica en grupo!", foto: "img/fotos/ceramica-grupo.jpg",
    iso: "2026-12-19", fecha: "Sáb 19 dic · 11:00", lugar: "Bettinelli Keramik, Berlín", organiza: "Laura",
    ocupadas: 2, total: 4, lat: 52.4900, lng: 13.4300,
    descripcion: "Taller de pintura de cerámica. Cada persona decora su pieza y se la lleva a casa." },
  { id: "bowling", cat: "juegos", titulo: "Juguemos al bowling", foto: "img/fotos/bowling.jpg",
    iso: "2026-12-18", fecha: "Vie 18 dic · 20:30", lugar: "Lane7, Berlín", organiza: "Henry",
    ocupadas: 4, total: 6, lat: 52.5230, lng: 13.4130,
    descripcion: "Bowling con buena onda: dos partidas y algo para picar. No importa si no sabes jugar." }
];

/* Planes ya realizados (para "Tus planes pasados" en el Home con sesión) */
const PLANES_PASADOS = [
  { id: "gta",    cat: "juegos", titulo: "Juguemos GTA VI",          foto: "img/fotos/gta.jpg",     fecha: "19 nov", personas: 6 },
  { id: "thg",    cat: "cine",   titulo: "Veamos THG",               foto: "img/fotos/thg.jpg",     fecha: "21 nov", personas: 4 },
  { id: "karaoke",cat: "musica", titulo: "Hagamos karaoke juntas!",  foto: "img/fotos/karaoke.jpg", fecha: "15 nov", personas: 5 },
  { id: "taylor", cat: "musica", titulo: "Escuchemos a Taylor Swift",foto: "img/fotos/taylor.jpg",  fecha: "13 nov", personas: 4 }
];

/* Nombres de ejemplo para las personas que "irán" a un plan */
const NOMBRES_EJEMPLO = ["Cami", "Santi", "Laura", "Henry", "Martina", "Dani", "Hannah", "Sofía", "Lucía", "Marco"];


/* =====================================================================
   SECCIÓN 1 · COMÚN (se usa en todas las páginas)
   ===================================================================== */

/* ---- Ayudas pequeñas ---- */

/* Quita tildes y pasa a minúsculas, para buscar "berlin" y encontrar "Berlín" */
function normalizar(texto) {
  return (texto || "").toString().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

/* Evita que un texto escrito por el usuario rompa el HTML */
function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* Leer y guardar en localStorage con protección por si el navegador lo bloquea */
function leerLS(clave, porDefecto) {
  try {
    const valor = localStorage.getItem(clave);
    return valor ? JSON.parse(valor) : porDefecto;
  } catch (e) { return porDefecto; }
}
function guardarLS(clave, valor) {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* sin memoria: no pasa nada */ }
}

/* Parámetros de la URL: en "descubrir.html?cat=arte", leerParametro("cat") da "arte" */
function leerParametro(nombre) {
  return new URLSearchParams(window.location.search).get(nombre) || "";
}

/* ---- Sesión (simulada) ---- */
function sesionIniciada() { return leerLS("lbf_sesion", false) === true; }

function cambiarSesion(valor) {
  guardarLS("lbf_sesion", valor);
  window.location.reload();
}

/* Marca <html data-sesion="si|no">; el CSS usa esto para mostrar u ocultar bloques */
function aplicarSesion() {
  document.documentElement.setAttribute("data-sesion", sesionIniciada() ? "si" : "no");
}

/* ---- Planes: los de ejemplo + los que crea el usuario en "Crear un plan" ---- */
function todosLosPlanes() { return PLANES.concat(leerLS("lbf_planes_usuario", [])); }
function buscarPlan(id) { return todosLosPlanes().find(function (p) { return p.id === id; }); }

/* ---- Piezas HTML de las tarjetas ---- */

/* Imagen del plan: su foto o, si no tiene, la mascota de su categoría */
function imagenPlan(plan) {
  if (plan.foto) return '<img src="' + escapar(plan.foto) + '" alt="" loading="lazy">';
  const mascota = CATEGORIAS[plan.cat].mascota;
  return '<img class="ilustracion" src="img/ilustraciones/' + mascota + '.svg" alt="">';
}

/* Tarjeta de plan. "variante" puede ser "" (vertical) o "horizontal" */
function tarjetaPlan(plan, variante) {
  const clase = "tarjeta" + (variante === "horizontal" ? " tarjeta--horizontal" : "");
  return '' +
    '<a class="' + clase + '" data-cat="' + plan.cat + '" href="detalle-plan.html?id=' + encodeURIComponent(plan.id) + '">' +
      '<div class="tarjeta__foto">' + imagenPlan(plan) +
        '<span class="etiqueta">' + CATEGORIAS[plan.cat].nombre + '</span></div>' +
      '<div class="tarjeta__cuerpo">' +
        '<h3 class="tarjeta__titulo">' + escapar(plan.titulo) + '</h3>' +
        '<p class="tarjeta__meta">' + escapar(plan.fecha) + '<br>' + escapar(plan.lugar) + '</p>' +
        '<div class="tarjeta__pie"><span>Organiza: ' + escapar(plan.organiza) + '</span>' +
        '<strong>' + plan.ocupadas + '/' + plan.total + ' plazas</strong></div>' +
      '</div></a>';
}

/* Tarjeta compacta de planes pasados */
function tarjetaPasado(plan) {
  const repetir = "crear-plan.html?cat=" + plan.cat + "&titulo=" + encodeURIComponent(plan.titulo);
  return '' +
    '<div class="tarjeta tarjeta--pasado" data-cat="' + plan.cat + '">' +
      '<div class="tarjeta__foto"><img src="' + plan.foto + '" alt="" loading="lazy"></div>' +
      '<div class="tarjeta__cuerpo">' +
        '<h3 class="tarjeta__titulo">' + escapar(plan.titulo) + '</h3>' +
        '<p class="tarjeta__meta">' + plan.fecha + ' · ' + plan.personas + ' personas</p>' +
        '<div class="tarjeta__pie"><a href="' + repetir + '">Repetir plan →</a>' +
        '<a href="#">Ver grupo</a></div>' +
      '</div></div>';
}

/* Pone en un contenedor (por su id) una lista de planes */
function pintarPlanes(idContenedor, planes, variante) {
  const caja = document.getElementById(idContenedor);
  if (caja) caja.innerHTML = planes.map(function (p) { return tarjetaPlan(p, variante); }).join("");
}

/* ---- Cabecera: menú móvil, perfil, botones de sesión ---- */
function iniciarCabecera() {
  const cabecera = document.querySelector(".header");
  if (!cabecera) return;

  /* Menú hamburguesa (móvil) */
  const botonMenu = cabecera.querySelector(".menu-btn");
  if (botonMenu) {
    botonMenu.addEventListener("click", function () {
      const abierto = cabecera.classList.toggle("abierto");
      botonMenu.setAttribute("aria-expanded", abierto);
    });
  }

  /* "Registrarse": por ahora simula iniciar sesión.
     Cuando exista acceso.html, cambia este botón por un enlace a esa página. */
  document.querySelectorAll("[data-accion='registrarse']").forEach(function (b) {
    b.addEventListener("click", function () { cambiarSesion(true); });
  });

  /* Menú del perfil con "Cerrar sesión" */
  const perfil = cabecera.querySelector(".perfil");
  if (perfil) {
    perfil.querySelector(".perfil__btn").addEventListener("click", function (e) {
      e.stopPropagation();
      perfil.classList.toggle("abierto");
    });
    document.addEventListener("click", function () { perfil.classList.remove("abierto"); });
    perfil.querySelector("[data-accion='salir']").addEventListener("click", function () { cambiarSesion(false); });
  }
}

/* ---- Botón DEMO flotante: alterna visitante / sesión iniciada.
        Para quitarlo al publicar: borra el <button class="demo-sesion"> de los HTML. ---- */
function iniciarBotonDemo() {
  const boton = document.querySelector(".demo-sesion");
  if (!boton) return;
  boton.textContent = sesionIniciada() ? "Demo: ver como visitante" : "Demo: ver con sesión iniciada";
  boton.addEventListener("click", function () { cambiarSesion(!sesionIniciada()); });
}

/* ---- Campos de fecha: muestran "Fecha" como texto y se vuelven calendario al hacer clic ---- */
function iniciarCamposFecha() {
  document.querySelectorAll("input.campo-fecha").forEach(function (campo) {
    campo.addEventListener("focus", function () { campo.type = "date"; });
    campo.addEventListener("blur", function () { if (!campo.value) campo.type = "text"; });
  });
}

/* ---- Selects del buscador: cambian de color cuando se elige algo ---- */
function iniciarSelectsBuscador() {
  document.querySelectorAll(".buscador select").forEach(function (s) {
    const marcar = function () { s.classList.toggle("con-valor", s.value !== ""); };
    s.addEventListener("change", marcar); marcar();
  });
}

/* Rellena un <select> con las categorías */
function rellenarSelectCategorias(select, textoVacio) {
  select.innerHTML = '<option value="">' + textoVacio + '</option>' +
    Object.keys(CATEGORIAS).map(function (k) {
      return '<option value="' + k + '">' + CATEGORIAS[k].nombre + '</option>';
    }).join("");
}

/* ---- Leaflet (mapas): ¿se cargó la librería? ---- */
function hayMapas() { return typeof L !== "undefined"; }

function avisoSinMapa(contenedor) {
  contenedor.innerHTML = '<p class="mapa__aviso">No se pudo cargar el mapa. Revisa tu conexión a internet.</p>';
}

/* Crea un mapa básico con el fondo de OpenStreetMap */
function crearMapa(idContenedor, centro, zoom) {
  const contenedor = document.getElementById(idContenedor);
  if (!contenedor) return null;
  if (!hayMapas()) { avisoSinMapa(contenedor); return null; }
  const mapa = L.map(idContenedor).setView(centro, zoom);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);
  return mapa;
}

/* Pin redondo del color de la categoría */
function pinCategoria(plan, mapa) {
  return L.circleMarker([plan.lat, plan.lng], {
    radius: 10, weight: 3, color: "#ffffff", fillColor: CATEGORIAS[plan.cat].color, fillOpacity: 1
  }).addTo(mapa);
}


/* =====================================================================
   SECCIÓN 2 · HOME (index.html)
   ===================================================================== */
function iniciarHome() {
  /* Buscador: al enviar, lleva a Descubrir con los filtros en la URL */
  const form = document.getElementById("buscador-home");
  rellenarSelectCategorias(document.getElementById("home-categoria"), "Categoría");
  iniciarSelectsBuscador();
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const datos = new URLSearchParams();
      new FormData(form).forEach(function (valor, clave) { if (valor) datos.set(clave, valor); });
      window.location.href = "descubrir.html" + (datos.toString() ? "?" + datos.toString() : "");
    });
  }

  /* Visitante: 4 planes destacados en tarjetas verticales */
  pintarPlanes("destacados-visitante",
    ["ceramica", "futbol", "ajedrez", "avengers"].map(buscarPlan), "");

  /* Sesión iniciada: destacados horizontales + "te podría interesar" + pasados */
  pintarPlanes("destacados-sesion",
    ["senderismo", "aleman", "disco", "uno"].map(buscarPlan), "horizontal");
  pintarPlanes("te-podria-interesar",
    ["correr", "feria", "ceramica-grupo", "bowling"].map(buscarPlan), "");
  document.getElementById("planes-pasados").innerHTML = PLANES_PASADOS.map(tarjetaPasado).join("");
}


/* =====================================================================
   SECCIÓN 3 · DESCUBRIR (descubrir.html)
   ===================================================================== */
function iniciarDescubrir() {
  const campoTexto = document.getElementById("filtro-texto");
  const campoUbicacion = document.getElementById("filtro-ubicacion");
  const campoFecha = document.getElementById("filtro-fecha");
  const cajaChips = document.getElementById("filtro-chips");
  const cuerpo = document.getElementById("descubrir-cuerpo");
  const info = document.getElementById("resultados-info");
  const botonesVista = document.querySelectorAll(".vista button");

  let categoriasActivas = [];   // claves activadas (ej. ["arte"])
  let mapa = null;              // el mapa Leaflet (se crea la 1ª vez que se abre)
  let capaPines = null;         // grupo de pines, para borrarlos y volver a ponerlos

  /* Chips de categorías */
  cajaChips.innerHTML = Object.keys(CATEGORIAS).map(function (k) {
    return '<button type="button" class="chip" data-cat="' + k + '">' + CATEGORIAS[k].nombre + '</button>';
  }).join("");

  /* Valores iniciales que vienen de la URL (por ejemplo desde el Home) */
  campoTexto.value = leerParametro("q");
  campoUbicacion.value = leerParametro("ubicacion");
  const fechaUrl = leerParametro("fecha");
  if (fechaUrl) { campoFecha.type = "date"; campoFecha.value = fechaUrl; }
  const catUrl = leerParametro("cat");
  if (CATEGORIAS[catUrl]) categoriasActivas = [catUrl];

  function planesFiltrados() {
    const texto = normalizar(campoTexto.value);
    const lugar = normalizar(campoUbicacion.value);
    const fecha = campoFecha.value;
    return todosLosPlanes().filter(function (p) {
      if (categoriasActivas.length && categoriasActivas.indexOf(p.cat) === -1) return false;
      if (texto && normalizar(p.titulo + " " + CATEGORIAS[p.cat].nombre + " " + p.descripcion).indexOf(texto) === -1) return false;
      if (lugar && normalizar(p.lugar).indexOf(lugar) === -1) return false;
      if (fecha && p.iso !== fecha) return false;
      return true;
    });
  }

  /* Dibuja la lista y los pines según los filtros actuales */
  function pintar() {
    const planes = planesFiltrados();
    info.textContent = planes.length === 1 ? "1 plan encontrado" : planes.length + " planes encontrados";

    const lista = document.getElementById("descubrir-lista");
    lista.innerHTML = planes.length
      ? planes.map(function (p) { return tarjetaPlan(p, ""); }).join("")
      : '<p class="sin-resultados">No encontramos planes con esos filtros. Prueba quitando alguno, o <a href="crear-plan.html"><strong>crea tu propio plan</strong></a>.</p>';

    cajaChips.querySelectorAll(".chip").forEach(function (c) {
      c.classList.toggle("activo", categoriasActivas.indexOf(c.dataset.cat) !== -1);
    });

    if (mapa) {
      capaPines.clearLayers();
      planes.filter(function (p) { return p.lat && p.lng; }).forEach(function (p) {
        pinCategoria(p, capaPines)
          .bindPopup('<strong>' + escapar(p.titulo) + '</strong><br>' + escapar(p.fecha) +
                     '<br><a href="detalle-plan.html?id=' + encodeURIComponent(p.id) + '">Ver plan →</a>');
      });
    }
  }

  /* Cambiar entre Lista y Mapa */
  function cambiarVista(vista) {
    const esMapa = vista === "mapa";
    cuerpo.classList.toggle("modo-mapa", esMapa);
    botonesVista.forEach(function (b) { b.classList.toggle("activo", b.dataset.vista === vista); });
    if (esMapa && !mapa) {
      mapa = crearMapa("mapa-descubrir", [52.52, 13.405], 11);
      if (mapa) { capaPines = L.layerGroup().addTo(mapa); pintar(); }
    }
    if (esMapa && mapa) setTimeout(function () { mapa.invalidateSize(); }, 50);
  }

  /* Eventos */
  [campoTexto, campoUbicacion, campoFecha].forEach(function (c) { c.addEventListener("input", pintar); });
  cajaChips.addEventListener("click", function (e) {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    const i = categoriasActivas.indexOf(chip.dataset.cat);
    if (i === -1) categoriasActivas.push(chip.dataset.cat); else categoriasActivas.splice(i, 1);
    pintar();
  });
  botonesVista.forEach(function (b) { b.addEventListener("click", function () { cambiarVista(b.dataset.vista); }); });
  document.getElementById("buscador-descubrir").addEventListener("submit", function (e) { e.preventDefault(); pintar(); });

  pintar();
  if (leerParametro("vista") === "mapa") cambiarVista("mapa");
}


/* =====================================================================
   SECCIÓN 4 · DETALLE DEL PLAN (detalle-plan.html)
   ===================================================================== */
function iniciarDetalle() {
  const caja = document.getElementById("detalle");
  const plan = buscarPlan(leerParametro("id"));

  if (!plan) {
    caja.innerHTML = '<p class="sin-resultados">No encontramos este plan. <a href="descubrir.html"><strong>Volver a Descubrir</strong></a></p>';
    return;
  }
  document.title = plan.titulo + " · Let's Be Friends";
  caja.setAttribute("data-cat", plan.cat);

  /* Qué hizo ya esta persona con este plan (guardado en el navegador) */
  let unidos = leerLS("lbf_unidos", []);
  let guardados = leerLS("lbf_guardados", []);
  const yaUnida = function () { return unidos.indexOf(plan.id) !== -1; };
  const mascota = "img/ilustraciones/" + CATEGORIAS[plan.cat].mascota + ".svg";

  /* Lista de participantes de ejemplo: el organizador + otras personas */
  function participantes() {
    const lista = [plan.organiza];
    const otros = NOMBRES_EJEMPLO.filter(function (n) { return n !== plan.organiza; });
    for (let i = 0; lista.length < plan.ocupadas; i++) lista.push(otros[i % otros.length]);
    if (yaUnida()) lista.push("Tú");
    return lista;
  }

  function pintar() {
    const personas = participantes();
    const ocupadas = personas.length;
    const lleno = ocupadas >= plan.total;
    const unida = yaUnida();

    const avatares = personas.map(function (n) {
      return '<div class="avatar-item"><span class="avatar"><img src="' + mascota + '" alt=""></span>' + escapar(n) + '</div>';
    }).join("") + (lleno ? "" : '<div class="avatar-item"><span class="avatar avatar--vacio"></span>Libre</div>');

    caja.innerHTML = '' +
      '<div class="detalle__grid">' +
        '<div class="detalle__principal">' +
          '<div class="detalle__foto">' + imagenPlan(plan) + '</div>' +
          '<div class="detalle__titulo"><span class="etiqueta etiqueta--suelta">' + CATEGORIAS[plan.cat].nombre + '</span>' +
            '<h1>' + escapar(plan.titulo) + '</h1></div>' +
          '<ul class="datos">' +
            '<li><small>Fecha</small><strong>' + escapar(plan.fecha) + '</strong></li>' +
            '<li><small>Lugar</small><strong>' + escapar(plan.lugar) + '</strong></li>' +
            '<li><small>Plazas</small><strong>' + ocupadas + ' de ' + plan.total + '</strong></li>' +
          '</ul>' +
          '<section class="detalle__bloque"><h2>Descripción</h2><p>' + escapar(plan.descripcion || "Sin descripción.") + '</p></section>' +
          '<section class="detalle__bloque"><h2>Cómo llegar</h2><div id="mapa-detalle" class="mapa"></div></section>' +
          '<section class="detalle__bloque"><h2>Quién irá (' + ocupadas + '/' + plan.total + ')</h2><div class="avatares">' + avatares + '</div></section>' +
          '<section class="detalle__bloque"><h2>Chat del plan</h2><div class="chat">' +
            (unida
              ? '<div class="chat__mensajes" id="chat-mensajes">' +
                  '<div class="mensaje"><small>' + escapar(plan.organiza) + '</small>Hola a todos! Qué ganas de conocerlos.</div>' +
                  '<div class="mensaje"><small>' + escapar(personas[1] || plan.organiza) + '</small>Yo también! ¿Alguien sabe cómo llegar?</div>' +
                '</div>' +
                '<form class="chat__form" id="chat-form"><input type="text" id="chat-texto" placeholder="Escribe un mensaje" autocomplete="off">' +
                '<button class="boton boton--pequeno" type="submit">Enviar</button></form>'
              : '<div class="chat__bloqueado"><strong>El chat se activa al unirte al plan</strong>Así solo hablan quienes van a ir.</div>') +
          '</div></section>' +
        '</div>' +
        '<aside class="detalle__lateral">' +
          '<div class="caja">' +
            '<button class="boton boton--bloque" id="btn-unirme"' + ((lleno && !unida) ? " disabled" : "") + '>' +
              (unida ? "Ya estás en este plan (salir)" : (lleno ? "Plan completo" : "Unirme al plan")) + '</button>' +
            '<button class="boton boton--contorno boton--bloque" id="btn-guardar">' +
              (guardados.indexOf(plan.id) !== -1 ? "Guardado ✓" : "Guardar") + '</button>' +
            '<p class="caja__plazas">' + (lleno ? "No quedan plazas" : "Quedan " + (plan.total - ocupadas) + " plazas") + '</p>' +
            '<div id="zona-aviso"></div>' +
          '</div>' +
          '<div class="caja"><div class="organizador"><span class="avatar"><img src="' + mascota + '" alt=""></span>' +
            '<div><p>Organiza</p><strong>' + escapar(plan.organiza) + '</strong><span class="verificado">Perfil verificado</span></div></div></div>' +
        '</aside>' +
      '</div>';

    /* Mapa del lugar */
    const contenedorMapa = document.getElementById("mapa-detalle");
    if (plan.lat && plan.lng) {
      const mapa = crearMapa("mapa-detalle", [plan.lat, plan.lng], 14);
      if (mapa) pinCategoria(plan, mapa);
    } else {
      contenedorMapa.innerHTML = '<p class="mapa__aviso">Este plan no tiene ubicación en el mapa. Lugar: ' + escapar(plan.lugar) + '</p>';
    }

    /* Botón Unirme */
    document.getElementById("btn-unirme").addEventListener("click", function () {
      if (!sesionIniciada()) {
        document.getElementById("zona-aviso").innerHTML =
          '<div class="aviso">Necesitas una cuenta para unirte. <button type="button" id="aviso-entrar">Entrar (demo)</button></div>';
        document.getElementById("aviso-entrar").addEventListener("click", function () { cambiarSesion(true); });
        return;
      }
      unidos = yaUnida() ? unidos.filter(function (i) { return i !== plan.id; }) : unidos.concat(plan.id);
      guardarLS("lbf_unidos", unidos);
      pintar();
    });

    /* Botón Guardar */
    document.getElementById("btn-guardar").addEventListener("click", function () {
      guardados = guardados.indexOf(plan.id) !== -1 ? guardados.filter(function (i) { return i !== plan.id; }) : guardados.concat(plan.id);
      guardarLS("lbf_guardados", guardados);
      pintar();
    });

    /* Chat (solo añade el mensaje en pantalla; no se guarda) */
    const chatForm = document.getElementById("chat-form");
    if (chatForm) {
      chatForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const campo = document.getElementById("chat-texto");
        if (!campo.value.trim()) return;
        const lista = document.getElementById("chat-mensajes");
        lista.insertAdjacentHTML("beforeend", '<div class="mensaje mensaje--mio">' + escapar(campo.value) + '</div>');
        campo.value = "";
        lista.scrollTop = lista.scrollHeight;
      });
    }
  }
  pintar();
}


/* =====================================================================
   SECCIÓN 5 · CREAR UN PLAN (crear-plan.html)
   ===================================================================== */
function iniciarCrear() {
  const form = document.getElementById("form-crear");
  const campoNombre = document.getElementById("c-nombre");
  const campoDescripcion = document.getElementById("c-descripcion");
  const campoFecha = document.getElementById("c-fecha");
  const campoHora = document.getElementById("c-hora");
  const campoLugar = document.getElementById("c-lugar");
  const campoImagen = document.getElementById("c-imagen");
  const salidaPersonas = document.getElementById("c-personas");
  const cajaCategorias = document.getElementById("c-categorias");
  const previa = document.getElementById("previa-tarjeta");

  let categoria = "";
  let personas = 6;
  let fotoDatos = null;      // imagen elegida (como texto base64)
  let coordenadas = null;    // {lat, lng} si hizo clic en el mapa
  let mapa = null, pin = null;

  /* Chips de categoría */
  cajaCategorias.innerHTML = Object.keys(CATEGORIAS).map(function (k) {
    return '<button type="button" class="chip" data-cat="' + k + '">' + CATEGORIAS[k].nombre + '</button>';
  }).join("");

  /* Si llegamos desde "Repetir plan", rellena nombre y categoría */
  if (CATEGORIAS[leerParametro("cat")]) categoria = leerParametro("cat");
  campoNombre.value = leerParametro("titulo");
  salidaPersonas.textContent = personas;

  /* Texto de fecha para la tarjeta: "2026-12-12" + "13:00" → "Sáb 12 dic · 13:00" */
  function textoFecha() {
    if (!campoFecha.value) return "Fecha por definir";
    const f = new Date(campoFecha.value + "T12:00:00");
    const dias = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
    const meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
    return dias[f.getDay()] + " " + f.getDate() + " " + meses[f.getMonth()] + (campoHora.value ? " · " + campoHora.value : "");
  }

  /* Plan actual según lo escrito en el formulario */
  function planActual() {
    return {
      cat: categoria || "juegos",
      titulo: campoNombre.value.trim() || "Nombre de tu plan",
      foto: fotoDatos,
      iso: campoFecha.value,
      fecha: textoFecha(),
      lugar: campoLugar.value.trim() || "Lugar por definir",
      organiza: "Gabriela",
      ocupadas: 1,
      total: personas,
      descripcion: campoDescripcion.value.trim(),
      lat: coordenadas ? coordenadas.lat : null,
      lng: coordenadas ? coordenadas.lng : null
    };
  }

  /* Redibuja la tarjeta de vista previa y los chips */
  function actualizarPrevia() {
    const plan = Object.assign({ id: "previa" }, planActual());
    previa.innerHTML = tarjetaPlan(plan, "");
    cajaCategorias.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("activo", c.dataset.cat === categoria); });
  }

  /* Eventos de los campos */
  [campoNombre, campoDescripcion, campoFecha, campoHora, campoLugar].forEach(function (c) { c.addEventListener("input", actualizarPrevia); });

  cajaCategorias.addEventListener("click", function (e) {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    categoria = chip.dataset.cat;
    actualizarPrevia();
  });

  document.getElementById("c-menos").addEventListener("click", function () { personas = Math.max(2, personas - 1); salidaPersonas.textContent = personas; actualizarPrevia(); });
  document.getElementById("c-mas").addEventListener("click", function () { personas = Math.min(30, personas + 1); salidaPersonas.textContent = personas; actualizarPrevia(); });

  /* Plan recurrente: muestra/oculta la frecuencia */
  document.getElementById("c-recurrente").addEventListener("change", function (e) {
    document.getElementById("bloque-frecuencia").classList.toggle("visible", e.target.checked);
  });

  /* Imagen: la reducimos a 800px para que quepa en la memoria del navegador */
  campoImagen.addEventListener("change", function () {
    const archivo = campoImagen.files[0];
    if (!archivo) { fotoDatos = null; actualizarPrevia(); return; }
    const lector = new FileReader();
    lector.onload = function () {
      const img = new Image();
      img.onload = function () {
        const escala = Math.min(1, 800 / Math.max(img.width, img.height));
        const lienzo = document.createElement("canvas");
        lienzo.width = Math.round(img.width * escala);
        lienzo.height = Math.round(img.height * escala);
        lienzo.getContext("2d").drawImage(img, 0, 0, lienzo.width, lienzo.height);
        fotoDatos = lienzo.toDataURL("image/jpeg", 0.8);
        actualizarPrevia();
      };
      img.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  });

  /* Mapa: al hacer clic se coloca un pin en ese lugar */
  mapa = crearMapa("mapa-crear", [52.52, 13.405], 11);
  if (mapa) {
    mapa.on("click", function (e) {
      coordenadas = { lat: e.latlng.lat, lng: e.latlng.lng };
      if (pin) pin.setLatLng(e.latlng);
      else pin = L.circleMarker(e.latlng, { radius: 10, weight: 3, color: "#fff", fillColor: CATEGORIAS[categoria || "juegos"].color, fillOpacity: 1 }).addTo(mapa);
    });
  }

  /* Botón "Ver vista previa": en móvil baja hasta la tarjeta */
  document.getElementById("btn-previa").addEventListener("click", function () {
    document.getElementById("previa").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* Validación sencilla: marca en rojo lo que falte */
  function marcar(campo, mal) { campo.closest(".campo").classList.toggle("con-error", mal); return !mal; }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let bien = true;
    bien = marcar(campoNombre, !campoNombre.value.trim()) && bien;
    bien = marcar(cajaCategorias, !categoria) && bien;
    bien = marcar(campoDescripcion, !campoDescripcion.value.trim()) && bien;
    bien = marcar(campoFecha, !campoFecha.value) && bien;
    bien = marcar(campoHora, !campoHora.value) && bien;
    bien = marcar(campoLugar, !campoLugar.value.trim()) && bien;
    if (!bien) { const primero = form.querySelector(".con-error"); if (primero) primero.scrollIntoView({ behavior: "smooth", block: "center" }); return; }

    /* Guarda el plan en el navegador: aparecerá en Descubrir y en su detalle */
    const nuevo = Object.assign({ id: "u" + Date.now() }, planActual());
    const guardados = leerLS("lbf_planes_usuario", []);
    guardados.push(nuevo);
    guardarLS("lbf_planes_usuario", guardados);

    form.style.display = "none";
    const exito = document.getElementById("exito");
    exito.querySelector("a").href = "detalle-plan.html?id=" + encodeURIComponent(nuevo.id);
    exito.classList.add("visible");
    exito.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  actualizarPrevia();
}


/* =====================================================================
   SECCIÓN 6 · ARRANQUE
   Cada <body> tiene data-pagina="home" / "descubrir" / "detalle" / "crear".
   Aquí se decide qué ejecutar.
   ===================================================================== */
aplicarSesion();   // lo antes posible, para que no parpadee el contenido

document.addEventListener("DOMContentLoaded", function () {
  aplicarSesion();
  iniciarCabecera();
  iniciarBotonDemo();
  iniciarCamposFecha();

  const pagina = document.body.dataset.pagina;
  if (pagina === "home") iniciarHome();
  if (pagina === "descubrir") iniciarDescubrir();
  if (pagina === "detalle") iniciarDetalle();
  if (pagina === "crear") iniciarCrear();
});
