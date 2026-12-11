/* =========================================================
   DATOS FICTICIOS DE DEMOSTRACIÓN (SIN BACKEND NI API EXTERNA)
   ========================================================= */
const OFERTAS_FICTICIAS = [
  {
    id: "trabajo-a",
    nombre: "Trabajo A — Asistente Administrativo y de Datos",
    sueldo: "S/ 1,800 mensuales",
    horario: "Lunes a viernes, 09:00 a 18:00",
    categoria: "Administración",
    experiencia: "Sin experiencia / Inicial",
    modalidad: "Presencial",
    lugar: "Lima Cercado (Simulación)",
    requisitos: [
      "Manejo básico de hojas de cálculo y correo electrónico.",
      "Disposición para aprender procesos administrativos guiados.",
      "Puntualidad y orden documental."
    ]
  },
  {
    id: "trabajo-b",
    nombre: "Trabajo B — Analista de Soporte y Sistemas",
    sueldo: "S/ 3,200 mensuales",
    horario: "Lunes a viernes, horario flexible",
    categoria: "Ingeniería y Sistemas",
    experiencia: "1 a 2 años",
    modalidad: "Híbrido",
    lugar: "San Isidro / Remoto (Simulación)",
    requisitos: [
      "Experiencia previa en soporte técnico o atención de incidencias.",
      "Conocimiento de redes básicas y documentación de procesos.",
      "Capacidad de coordinación con equipos multidisciplinarios."
    ]
  },
  {
    id: "trabajo-c",
    nombre: "Trabajo C — Coordinador de Operaciones y Logística",
    sueldo: "S/ 4,500 mensuales",
    horario: "Tiempo completo, turnos coordinados",
    categoria: "Logística y Operaciones",
    experiencia: "3+ años",
    modalidad: "Presencial",
    lugar: "Callao / Lima (Simulación)",
    requisitos: [
      "Experiencia liderando inventarios, despachos o indicadores operativos.",
      "Resolución ágil de incidencias en campo.",
      "Manejo de reportes de control y seguimiento."
    ]
  },
  {
    id: "trabajo-d",
    nombre: "Trabajo D — Orientador de Atención al Cliente",
    sueldo: "S/ 1,500 mensuales",
    horario: "Medio tiempo, tardes",
    categoria: "Atención y Servicios",
    experiencia: "Sin experiencia / Inicial",
    modalidad: "Remoto",
    lugar: "Modalidad remota (Simulación)",
    requisitos: [
      "Comunicación clara y amable por chat o llamada.",
      "No requiere experiencia previa formal.",
      "Acceso a computadora o teléfono con conexión estable."
    ]
  }
];

const SIMULACION_IA_POR_TIPO = {
  Invitado: {
    titulo: "Asistente Conversacional Guiado (Simulación interactiva)",
    justificacion:
      "Ayuda a comprender horarios, modalidades y requisitos en lenguaje sencillo sin solicitar datos personales.",
    sugerenciaBase:
      "Sugerencia simulada: prioriza ofertas con requisitos claros y modalidad acorde a tu disponibilidad."
  },
  Participantes: {
    titulo: "Recomendador por Habilidades y Categorías (Simulación interactiva)",
    justificacion:
      "Orienta hacia puestos compatibles con tus habilidades o experiencia inicial para ampliar tus oportunidades.",
    sugerenciaBase:
      "Sugerencia simulada: combina puestos de nivel inicial o medio tiempo con capacitación práctica."
  },
  Profesionales: {
    titulo: "Comparador Inteligente de Oportunidades (Simulación interactiva)",
    justificacion:
      "Facilita comparar sueldo, experiencia requerida y modalidad antes de revisar el detalle completo.",
    sugerenciaBase:
      "Sugerencia simulada: contrasta vacantes híbridas o especializadas según rango salarial y trayectoria."
  }
};

const NOMBRES_PANTALLAS = {
  "screen-explorar": "Explorar y Filtros",
  "screen-registro": "Registro",
  "screen-confirmacion": "Confirmación"
};

/* =========================================================
   ESTADO DE LA APLICACIÓN EN MEMORIA
   ========================================================= */
const estadoApp = {
  pantallaActual: "screen-explorar",
  tipoUsuario: "Invitado",
  filtros: {
    carrera: "todas",
    experiencia: "todas",
    horario: "todos",
    modalidad: "todas"
  },
  ofertasFiltradas: OFERTAS_FICTICIAS.slice(0, 2), // Muestra inicialmente Trabajo A y Trabajo B como en el boceto
  ofertaSeleccionadaId: "trabajo-a",
  usuarioRegistrado: null,
  postulacionSimulada: null,
  sugerenciaIA: SIMULACION_IA_POR_TIPO.Invitado.sugerenciaBase,
  estadoSugerenciaIA: "Pendiente de tu decisión"
};

/* =========================================================
   REFERENCIAS DEL DOM
   ========================================================= */
const screens = document.querySelectorAll(".screen");
const navButtons = document.querySelectorAll(".nav-btn[data-screen]");
const backButtons = document.querySelectorAll("[data-back]");
const listaTrabajosEl = document.getElementById("lista-trabajos");
const mensajeFiltrosEl = document.getElementById("mensaje-filtros");
const estadoSesionEl = document.getElementById("estado-sesion");
const estadoPantallaEl = document.getElementById("estado-pantalla");
const estadoResultadosEl = document.getElementById("estado-resultados");
const detalleContenedorEl = document.getElementById("detalle-oferta-contenedor");

/* =========================================================
   NAVEGACIÓN ENTRE PANTALLAS
   ========================================================= */
function irAPantalla(idPantalla) {
  if (!NOMBRES_PANTALLAS[idPantalla]) return;

  estadoApp.pantallaActual = idPantalla;

  screens.forEach((sec) => {
    sec.classList.toggle("is-active", sec.id === idPantalla);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.screen === idPantalla);
  });

  if (idPantalla === "screen-confirmacion") {
    renderizarConfirmacion();
  }

  actualizarBarraEstado();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function actualizarBarraEstado() {
  const etiquetaUsuario = estadoApp.usuarioRegistrado
    ? `${estadoApp.tipoUsuario} — Registrado (${estadoApp.usuarioRegistrado.nombre})`
    : `${estadoApp.tipoUsuario} (sin datos personales guardados)`;

  estadoSesionEl.innerHTML = `Modo: <strong>${escapeHTML(etiquetaUsuario)}</strong>`;
  estadoPantallaEl.innerHTML = `Pantalla activa: <strong>${NOMBRES_PANTALLAS[estadoApp.pantallaActual]}</strong>`;
  estadoResultadosEl.innerHTML = `Resultados visibles: <strong>${estadoApp.ofertasFiltradas.length}</strong>`;
}

/* =========================================================
   RENDERIZADO DE OFERTAS (SECCIÓN 2 DEL BOCETO)
   ========================================================= */
function renderizarTrabajos() {
  listaTrabajosEl.innerHTML = "";

  if (estadoApp.ofertasFiltradas.length === 0) {
    listaTrabajosEl.innerHTML = `
      <div class="info-banner">
        No se encontraron ofertas con esa combinación de filtros. Puedes presionar <strong>Limpiar filtros</strong> o ajustar tus criterios.
      </div>
    `;
    actualizarBarraEstado();
    return;
  }

  estadoApp.ofertasFiltradas.forEach((oferta) => {
    const card = document.createElement("article");
    card.className = "job-card";
    card.innerHTML = `
      <div>
        <h3>${escapeHTML(oferta.nombre)}</h3>
        <p class="job-meta"><strong>Sueldo:</strong> ${escapeHTML(oferta.sueldo)}</p>
        <p class="job-meta"><strong>Horario:</strong> ${escapeHTML(oferta.horario)}</p>
        <p class="job-meta"><strong>Categoría:</strong> ${escapeHTML(oferta.categoria)}</p>
      </div>
      <div class="job-card-footer">
        <button type="button" class="btn-accent btn-ver-oferta" data-id="${oferta.id}">Ver</button>
      </div>
    `;
    listaTrabajosEl.appendChild(card);
  });

  listaTrabajosEl.querySelectorAll(".btn-ver-oferta").forEach((btn) => {
    btn.addEventListener("click", () => {
      estadoApp.ofertaSeleccionadaId = btn.dataset.id;
      estadoApp.postulacionSimulada = null;
      irAPantalla("screen-confirmacion");
    });
  });

  actualizarBarraEstado();
}

/* =========================================================
   FILTROS (SECCIÓN 1 DEL BOCETO)
   ========================================================= */
function aplicarFiltros(event) {
  event.preventDefault();

  const seleccionado = document.querySelector('input[name="tipoUsuario"]:checked');
  estadoApp.tipoUsuario = seleccionado ? seleccionado.value : "Invitado";
  estadoApp.filtros = {
    carrera: document.getElementById("filtro-carrera").value,
    experiencia: document.getElementById("filtro-experiencia").value,
    horario: document.getElementById("filtro-horario").value,
    modalidad: document.getElementById("filtro-modalidad").value
  };

  const filtradas = OFERTAS_FICTICIAS.filter((oferta) => {
    const matchCarrera =
      estadoApp.filtros.carrera === "todas" || oferta.categoria === estadoApp.filtros.carrera;
    const matchExperiencia =
      estadoApp.filtros.experiencia === "todas" ||
      oferta.experiencia === estadoApp.filtros.experiencia;
    const matchHorario =
      estadoApp.filtros.horario === "todos" || oferta.horario === estadoApp.filtros.horario;
    const matchModalidad =
      estadoApp.filtros.modalidad === "todas" ||
      oferta.modalidad === estadoApp.filtros.modalidad;

    return matchCarrera && matchExperiencia && matchHorario && matchModalidad;
  });

  estadoApp.ofertasFiltradas = filtradas;
  mensajeFiltrosEl.innerHTML = `Filtros aplicados para <strong>${escapeHTML(
    estadoApp.tipoUsuario
  )}</strong>. Se muestran <strong>${filtradas.length}</strong> oferta(s) ficticia(s).`;

  sincronizarSimulacionIA();
  renderizarTrabajos();
}

function limpiarFiltros() {
  document.getElementById("form-filtros").reset();
  document.querySelector('input[name="tipoUsuario"][value="Invitado"]').checked = true;
  estadoApp.tipoUsuario = "Invitado";
  estadoApp.filtros = {
    carrera: "todas",
    experiencia: "todas",
    horario: "todos",
    modalidad: "todas"
  };
  estadoApp.ofertasFiltradas = OFERTAS_FICTICIAS.slice(0, 2);
  mensajeFiltrosEl.innerHTML =
    "Filtros restablecidos. Mostrando ofertas iniciales de demostración (<strong>Trabajo A</strong> y <strong>Trabajo B</strong>).";
  sincronizarSimulacionIA();
  renderizarTrabajos();
}

/* =========================================================
   SIMULACIÓN DE IA / INTERFAZ EMERGENTE CON CONTROL DEL USUARIO
   ========================================================= */
function sincronizarSimulacionIA() {
  const cfg = SIMULACION_IA_POR_TIPO[estadoApp.tipoUsuario] || SIMULACION_IA_POR_TIPO.Invitado;
  document.getElementById("titulo-ai-segmento").textContent = cfg.titulo;
  document.getElementById("ai-justificacion").textContent = cfg.justificacion;
  estadoApp.sugerenciaIA = cfg.sugerenciaBase;
  estadoApp.estadoSugerenciaIA = "Pendiente de tu decisión";
  document.getElementById("ai-sugerencia-texto").textContent = estadoApp.sugerenciaIA;
  document.getElementById("ai-estado-control").textContent =
    `Estado de la sugerencia: ${estadoApp.estadoSugerenciaIA}.`;
}

function configurarControlesIA() {
  sincronizarSimulacionIA();

  document.getElementById("btn-ai-aceptar").addEventListener("click", () => {
    estadoApp.estadoSugerenciaIA = "Aceptada por el usuario (simulación)";
    document.getElementById("ai-estado-control").textContent =
      `Estado de la sugerencia: ${estadoApp.estadoSugerenciaIA}.`;
  });

  document.getElementById("btn-ai-rechazar").addEventListener("click", () => {
    estadoApp.estadoSugerenciaIA = "Rechazada por el usuario — tus filtros actuales se mantienen";
    document.getElementById("ai-estado-control").textContent =
      `Estado de la sugerencia: ${estadoApp.estadoSugerenciaIA}.`;
  });

  document.getElementById("btn-ai-modificar").addEventListener("click", () => {
    const inputMod = document.getElementById("ai-modificar-input");
    const valor = inputMod.value.trim();
    if (!valor) {
      estadoApp.estadoSugerenciaIA =
        "Escribe un criterio o preferencia antes de presionar Modificar.";
      document.getElementById("ai-estado-control").textContent = estadoApp.estadoSugerenciaIA;
      inputMod.focus();
      return;
    }
    estadoApp.sugerenciaIA = `Sugerencia modificada por ti: "${valor}" (simulación interactiva).`;
    estadoApp.estadoSugerenciaIA = "Modificada por el usuario (simulación)";
    document.getElementById("ai-sugerencia-texto").textContent = estadoApp.sugerenciaIA;
    document.getElementById("ai-estado-control").textContent =
      `Estado de la sugerencia: ${estadoApp.estadoSugerenciaIA}.`;
    inputMod.value = "";
  });
}

/* =========================================================
   PANTALLA 3: DETALLES Y CONFIRMACIÓN (SECCIÓN 3 DEL BOCETO)
   ========================================================= */
function renderizarConfirmacion() {
  const oferta =
    OFERTAS_FICTICIAS.find((item) => item.id === estadoApp.ofertaSeleccionadaId) ||
    OFERTAS_FICTICIAS[0];

  const requisitosHTML = oferta.requisitos
    .map((req) => `<li>${escapeHTML(req)}</li>`)
    .join("");

  const avisoRegistroHTML = !estadoApp.usuarioRegistrado
    ? `
      <div class="warning-box" role="alert">
        <strong>Registro requerido para postular:</strong> Actualmente estás explorando en modo invitado. Puedes revisar todos los detalles, pero para confirmar una postulación debes registrarte primero.
        <div class="form-actions" style="margin-top:0.6rem;">
          <button type="button" class="btn-accent" id="btn-ir-registro-desde-detalle">Ir a Registrar</button>
        </div>
      </div>
    `
    : "";

  const confirmacionHTML = estadoApp.postulacionSimulada
    ? `
      <div class="detail-confirmation-msg" role="status" aria-live="polite">
        <strong>Postulación registrada (SIMULACIÓN):</strong> Se registró tu confirmación de prueba para <strong>${escapeHTML(
          oferta.nombre
        )}</strong> a nombre de <strong>${escapeHTML(
          estadoApp.usuarioRegistrado.nombre
        )}</strong>. Este proyecto no tiene backend, por lo que no se realizó ningún envío real a una empresa.
      </div>
    `
    : "";

  detalleContenedorEl.innerHTML = `
    <ul class="detail-list">
      <li><strong>Puesto:</strong> ${escapeHTML(oferta.nombre)}</li>
      <li><strong>Sueldo:</strong> ${escapeHTML(oferta.sueldo)}</li>
      <li><strong>Horario:</strong> ${escapeHTML(oferta.horario)}</li>
      <li><strong>Categoría:</strong> ${escapeHTML(oferta.categoria)}</li>
      <li><strong>Lugar:</strong> ${escapeHTML(oferta.lugar)}</li>
    </ul>
    <div>
      <strong>Requisitos laborales:</strong>
      <ul class="detail-list">${requisitosHTML}</ul>
    </div>
    <p class="sim-notice">
      Revisa los datos antes de confirmar. La confirmación de postulación es simulada y no envía datos reales.
    </p>
    <div class="form-actions">
      <button type="button" class="btn-accent" id="btn-confirmar-postulacion">Confirmación</button>
      <button type="button" class="btn-secondary" data-back="screen-explorar">Cancelar y volver</button>
    </div>
    ${avisoRegistroHTML}
    ${confirmacionHTML}
  `;

  const btnIrReg = document.getElementById("btn-ir-registro-desde-detalle");
  if (btnIrReg) {
    btnIrReg.addEventListener("click", () => irAPantalla("screen-registro"));
  }

  const btnCancelarDetalle = detalleContenedorEl.querySelector("[data-back]");
  if (btnCancelarDetalle) {
    btnCancelarDetalle.addEventListener("click", () => {
      estadoApp.postulacionSimulada = null;
      irAPantalla("screen-explorar");
    });
  }

  document.getElementById("btn-confirmar-postulacion").addEventListener("click", () => {
    if (!estadoApp.usuarioRegistrado) {
      irAPantalla("screen-registro");
      return;
    }
    estadoApp.postulacionSimulada = oferta.id;
    renderizarConfirmacion();
  });
}

/* =========================================================
   PANTALLA 2: REGISTRO Y VALIDACIONES (SECCIÓN 4 DEL BOCETO)
   ========================================================= */
function configurarRegistro() {
  const formRegistro = document.getElementById("form-registro");
  const cajaConfirmacion = document.getElementById("registro-confirmacion");

  formRegistro.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("reg-nombre").value.trim();
    const correo = document.getElementById("reg-correo").value.trim();
    const numero = document.getElementById("reg-numero").value.trim();
    const dni = document.getElementById("reg-dni").value.trim();

    limpiarErroresRegistro();
    let valido = true;

    if (nombre.length < 2) {
      document.getElementById("err-nombre").textContent =
        "Ingresa un nombre válido (al menos 2 caracteres).";
      valido = false;
    }

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
    if (!correoValido) {
      document.getElementById("err-correo").textContent =
        "Ingresa un correo electrónico válido (ej. usuario@correo.com).";
      valido = false;
    }

    const numeroLimpio = numero.replace(/\D/g, "");
    if (numeroLimpio.length < 7) {
      document.getElementById("err-numero").textContent =
        "Ingresa un número de teléfono válido (mínimo 7 dígitos).";
      valido = false;
    }

    if (!/^\d{8}$/.test(dni)) {
      document.getElementById("err-dni").textContent =
        "Ingresa un DNI válido de 8 dígitos numéricos.";
      valido = false;
    }

    if (!valido) {
      cajaConfirmacion.hidden = true;
      return;
    }

    estadoApp.usuarioRegistrado = {
      nombre,
      correo,
      numero: numeroLimpio,
      dni
    };

    actualizarBarraEstado();
    cajaConfirmacion.hidden = false;
    cajaConfirmacion.innerHTML = `
      <strong>Perfil simulado creado:</strong> Registro de demostración completado para <strong>${escapeHTML(
        nombre
      )}</strong>. Ya puedes postular en la pantalla de Confirmación.
      <div class="form-actions" style="margin-top:0.65rem;">
        <button type="button" class="btn-accent" id="btn-continuar-a-confirmacion">Ir a Confirmación</button>
        <button type="button" class="btn-secondary" data-back="screen-explorar">Ir a Explorar</button>
      </div>
    `;

    document
      .getElementById("btn-continuar-a-confirmacion")
      .addEventListener("click", () => irAPantalla("screen-confirmacion"));

    cajaConfirmacion.querySelector("[data-back]").addEventListener("click", () => {
      irAPantalla("screen-explorar");
    });
  });
}

function limpiarErroresRegistro() {
  ["err-nombre", "err-correo", "err-numero", "err-dni"].forEach((id) => {
    document.getElementById(id).textContent = "";
  });
}

function escapeHTML(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

/* =========================================================
   INICIALIZACIÓN DE EVENTOS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => irAPantalla(btn.dataset.screen));
  });

  backButtons.forEach((btn) => {
    btn.addEventListener("click", () => irAPantalla(btn.dataset.back));
  });

  document.getElementById("form-filtros").addEventListener("submit", aplicarFiltros);
  document.getElementById("btn-limpiar-filtros").addEventListener("click", limpiarFiltros);

  document.getElementById("btn-modo-invitado").addEventListener("click", () => {
    estadoApp.usuarioRegistrado = null;
    estadoApp.postulacionSimulada = null;
    document.querySelector('input[name="tipoUsuario"][value="Invitado"]').checked = true;
    estadoApp.tipoUsuario = "Invitado";
    sincronizarSimulacionIA();
    actualizarBarraEstado();
    mensajeFiltrosEl.innerHTML =
      "<strong>Modo Invitado activo:</strong> Puedes explorar ofertas, filtrar y revisar detalles sin proporcionar datos personales.";
    irAPantalla("screen-explorar");
  });

  document.getElementById("btn-ir-registro").addEventListener("click", () => {
    irAPantalla("screen-registro");
  });

  const btnAyuda = document.getElementById("btn-toggle-ayuda");
  const panelAyuda = document.getElementById("panel-ayuda");
  const btnCerrarAyuda = document.getElementById("btn-cerrar-ayuda");

  btnAyuda.addEventListener("click", () => {
    const expandido = btnAyuda.getAttribute("aria-expanded") === "true";
    btnAyuda.setAttribute("aria-expanded", String(!expandido));
    panelAyuda.hidden = expandido;
  });

  btnCerrarAyuda.addEventListener("click", () => {
    btnAyuda.setAttribute("aria-expanded", "false");
    panelAyuda.hidden = true;
  });

  configurarControlesIA();
  configurarRegistro();
  renderizarTrabajos();
  actualizarBarraEstado();
});