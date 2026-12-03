// Selección de elementos del DOM
const textoContador = document.getElementById("contador");
const botonLike = document.getElementById("btn-like");
const botonReiniciar = document.getElementById("btn-reiniciar");
const tablaRegistros = document.getElementById("tabla-registros");

let likes = 0;

/**
 * Obtiene la hora actual del sistema en formato HH:MM:SS.
 */
function obtenerHoraActual() {
  const ahora = new Date();
  const horas = String(ahora.getHours()).padStart(2, "0");
  const minutos = String(ahora.getMinutes()).padStart(2, "0");
  const segundos = String(ahora.getSeconds()).padStart(2, "0");
  return `${horas}:${minutos}:${segundos}`;
}

/**
 * Inserta un nuevo registro al inicio del cuerpo de la tabla.
 */
function agregarRegistroTabla(numeroLike, hora) {
  const filaVacia = document.getElementById("fila-vacia");
  if (filaVacia) {
    filaVacia.remove();
  }

  const fila = document.createElement("tr");

  const celdaNumero = document.createElement("td");
  celdaNumero.textContent = numeroLike;

  const celdaHora = document.createElement("td");
  celdaHora.textContent = hora;

  fila.appendChild(celdaNumero);
  fila.appendChild(celdaHora);

  // Mostrar el registro más reciente en la parte superior
  tablaRegistros.insertBefore(fila, tablaRegistros.firstChild);
}

/**
 * Restaura la fila de estado vacío en la tabla de registros.
 */
function mostrarEstadoVacio() {
  tablaRegistros.innerHTML = "";
  const fila = document.createElement("tr");
  fila.id = "fila-vacia";

  const celda = document.createElement("td");
  celda.colSpan = 2;
  celda.className = "mensaje-vacio";
  celda.textContent = "Aún no hay clics registrados.";

  fila.appendChild(celda);
  tablaRegistros.appendChild(fila);
}

// Escuchador de eventos para incrementar el contador y registrar la hora
botonLike.addEventListener("click", () => {
  likes += 1;
  textoContador.textContent = likes;
  agregarRegistroTabla(likes, obtenerHoraActual());
});

// Reto 1: Reiniciar el contador a cero y limpiar la tabla
botonReiniciar.addEventListener("click", () => {
  likes = 0;
  textoContador.textContent = likes;
  mostrarEstadoVacio();
});
