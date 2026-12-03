// Selección de elementos del DOM
const textoContador = document.getElementById("contador");
const botonLike = document.getElementById("btn-like");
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

// Escuchador de eventos para incrementar el contador y registrar la hora
botonLike.addEventListener("click", () => {
  likes += 1;
  textoContador.textContent = likes;
  agregarRegistroTabla(likes, obtenerHoraActual());
});
