const CURSO = "GTEstimate Delfin";

// Marketing sustituirá esta ruta por la URL pública del JSON.
const URL_JSON = "https://gtmotivecsp.sharepoint.com/sites/FormacionProducto/_layouts/15/download.aspx?UniqueId=348989d9b9b8445db08f9014b6c68552&e=IRL5iq";

const selector = document.getElementById("sesiones");
const boton = document.getElementById("inscribirse");
const mensaje = document.getElementById("mensaje");

let sesiones = [];

async function cargarSesiones() {
  try {
    const respuesta = await fetch(URL_JSON, {
      cache: "no-store"
    });

    if (!respuesta.ok) {
      throw new Error("No se pudo cargar el archivo");
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos)) {
      throw new Error("Formato JSON incorrecto");
    }

    const partes = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());

    const fechaActual = Object.fromEntries(
      partes.map(p => [p.type, p.value])
    );

    const ahora =
      `${fechaActual.year}-${fechaActual.month}-${fechaActual.day}` +
      `T${fechaActual.hour}:${fechaActual.minute}`;

    sesiones = datos
      .filter(s =>
        s.curso === CURSO &&
        `${s.fecha}T${s.hora}` > ahora &&
        /^https:\/\/events\.teams\.microsoft\.com\//i.test(s.enlace)
      )
      .sort((a, b) =>
        (a.fecha + a.hora).localeCompare(b.fecha + b.hora)
      );

    selector.innerHTML =
      '<option value="">Selecciona una sesión</option>';

    sesiones.forEach((sesion, indice) => {
      const opcion = document.createElement("option");

      const [anio, mes, dia] = sesion.fecha.split("-");

      opcion.value = indice;
      opcion.textContent =
        `${dia}/${mes}/${anio} - ${sesion.hora}`;

      selector.appendChild(opcion);
    });

    if (sesiones.length === 0) {
      mensaje.textContent =
        "Actualmente no hay sesiones disponibles.";
      selector.disabled = true;
    } else {
      selector.disabled = false;
      mensaje.textContent = "";
    }

  } catch (error) {
    selector.innerHTML =
      '<option value="">Sesiones no disponibles</option>';

    mensaje.textContent =
      "No se han podido cargar las sesiones.";
  }
}

selector.addEventListener("change", () => {
  boton.disabled = selector.value === "";
});

boton.addEventListener("click", () => {
  if (selector.value === "") return;

  const sesion = sesiones[Number(selector.value)];

  if (sesion) {
    window.open(
      sesion.enlace,
      "_blank",
      "noopener,noreferrer"
    );
  }
});

cargarSesiones();

