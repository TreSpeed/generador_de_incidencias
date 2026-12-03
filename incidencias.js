const gramaticaIncidencias = {
  inicio: [
    "[#prioridad#] #equipo# #sintoma# #contexto#."
  ],
  prioridad: [
    "BAJA",
    "MEDIA",
    "ALTA",
    "CRÍTICA"
  ],
  equipo: [
    "El portátil de contabilidad",
    "La impresora de red del aula",
    "El equipo de recepción",
    "El proyector de la sala de reuniones"
  ],
  sintoma: [
    "no responde al pulsar el botón de encendido",
    "pierde la conexión Wi-Fi cada pocos minutos",
    "muestra un error de permiso al imprimir",
    "se queda bloqueado al abrir el navegador"
  ],
  contexto: [
    "después de una actualización automática",
    "cuando se conecta al monitor externo",
    "justo antes de una reunión importante",
    "tras cambiar el cable de red"
  ]
};

function generarIncidencia() {
  const aventura = new Aventura("es");
  aventura.fijarGramatica(gramaticaIncidencias);
  aventura.probarGramatica(gramaticaIncidencias);

  const incidencia = aventura.expandirGramatica("inicio");
  console.log(incidencia);

  const salida = document.getElementById("ticket-salida");
  if (salida) {
    salida.textContent = incidencia;
  }
}

const botonGenerar = document.getElementById("btn-generar");
if (botonGenerar) {
  botonGenerar.addEventListener("click", generarIncidencia);
}

generarIncidencia();