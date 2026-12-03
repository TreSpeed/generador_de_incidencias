const prioridades = ["BAJA", "MEDIA", "ALTA", "CRÍTICA"];
const plantillaIncidencia = "[#prioridad#] #equipo# #sintoma# #contexto#.";
const MAX_HISTORIAL = 5;
const historialIncidencias = [];

const gramaticasPorCategoria = {
  hardware: {
    inicio: [plantillaIncidencia],
    prioridad: prioridades,
    equipo: [
      "El portátil de contabilidad",
      "El proyector de la sala de reuniones",
      "El teclado del aula"
    ],
    sintoma: [
      "no responde al pulsar el botón de encendido",
      "no detecta la señal de imagen del ordenador",
      "no registra algunas teclas"
    ],
    contexto: [
      "al conectar un dispositivo externo",
      "después de trasladarlo a otra sala",
      "desde el último reinicio"
    ]
  },
  red: {
    inicio: [plantillaIncidencia],
    prioridad: prioridades,
    equipo: [
      "El portátil de contabilidad",
      "La impresora de red del aula",
      "El equipo de recepción"
    ],
    sintoma: [
      "pierde la conexión Wi-Fi cada pocos minutos",
      "no aparece disponible para los equipos del aula",
      "no puede acceder a la carpeta compartida"
    ],
    contexto: [
      "tras cambiar el cable de red",
      "desde que se modificó el punto de acceso",
      "al conectarse a la red de invitados"
    ]
  },
  software: {
    inicio: [plantillaIncidencia],
    prioridad: prioridades,
    equipo: [
      "La aplicación de contabilidad",
      "El navegador del equipo de recepción",
      "El sistema de impresión"
    ],
    sintoma: [
      "muestra un error de permiso al imprimir",
      "se queda bloqueado al abrir",
      "no completa la instalación de una actualización"
    ],
    contexto: [
      "después de una actualización automática",
      "al iniciar una sesión nueva",
      "al intentar abrir un documento reciente"
    ]
  }
};

function renderizarHistorial() {
  const listaHistorial = document.getElementById("historial-incidencias");
  const estadoVacio = document.getElementById("historial-vacio");

  listaHistorial.replaceChildren();
  estadoVacio.hidden = historialIncidencias.length > 0;

  historialIncidencias.forEach((incidencia) => {
    const elemento = document.createElement("li");
    elemento.textContent = incidencia;
    listaHistorial.appendChild(elemento);
  });
}

function generarIncidencia(guardarEnHistorial = true) {
  const selectorCategoria = document.getElementById("categoria-incidencia");
  const categoriaSeleccionada = selectorCategoria.value;
  const categorias = Object.keys(gramaticasPorCategoria);
  const categoria = categoriaSeleccionada === "todas"
    ? categorias[Math.floor(Math.random() * categorias.length)]
    : categoriaSeleccionada;
  const gramatica = gramaticasPorCategoria[categoria];

  const aventura = new Aventura("es");
  aventura.fijarGramatica(gramatica);
  aventura.probarGramatica(gramatica);

  const incidencia = aventura.expandirGramatica("inicio");
  console.log(incidencia);

  const salida = document.getElementById("ticket-salida");
  if (salida) {
    salida.textContent = incidencia;
  }

  if (guardarEnHistorial) {
    historialIncidencias.unshift(incidencia);
    if (historialIncidencias.length > MAX_HISTORIAL) {
      historialIncidencias.pop();
    }
    renderizarHistorial();
  }
}

const botonGenerar = document.getElementById("btn-generar");
if (botonGenerar) {
  botonGenerar.addEventListener("click", generarIncidencia);
}

const botonLimpiarHistorial = document.getElementById("btn-limpiar-historial");
if (botonLimpiarHistorial) {
  botonLimpiarHistorial.addEventListener("click", () => {
    historialIncidencias.length = 0;
    renderizarHistorial();
  });
}

renderizarHistorial();
generarIncidencia(false);