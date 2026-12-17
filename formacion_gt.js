const CURSO = "Curso GTEstimate Delfin";

// Marketing sustituirá esta ruta por la URL pública del JSON.
const URL_JSON = "./formaciones.json";

const selector = document.getElementById("sesion");
const boton = document.getElementById("inscribir");
const mensaje = document.getElementById("estado");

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
      const fecha = new Date(Date.UTC(anio, mes -1, dia));
      const fechaFormateada = new Intl.DateTimeFormat("es-ES", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC"
      }).format(fecha);
      const fechaMayuFormated = fechaFormateada.charAt(0).toUpperCase() +
          fechaFormateada.slice(1);
      opcion.value = indice;
      opcion.textContent =
        `${fechaMayuFormated} - ${sesion.hora} h`;

      selector.appendChild(opcion);
    });
    const sesionUnica = document.getElementById('sesionUnica');
    if (sesiones.length === 1){
      selector.style.display = "none";
      const sesion = sesiones[0];
      const [anio, mes, dia] = sesion.fecha.split("-").map(Number);
      const fecha = new Date(Date.UTC(anio, mes - 1, dia));
      const fechaFormated = new Intl.DateTimeFormat("es-ES", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC"
      }).format(fecha);
      sesionUnica.textContent = 
        fechaFormated.charAt(0).toUpperCase() + fechaFormated.slice(1) +
        `, a las ${sesion.hora} H`;
      sesionUnica.style.display = "block";
      boton.disabled = false;
    }else{
      selector.style.display = "block";
      sesionUnica.style.display = "none";
      boton.disabled = true;
    
    }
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
  let sesion;
  if (sesiones.lenght === 1) {
    sesion = sesiones[0];
  }else{
    if (selector.value === "") return;
    sesion = sesiones[Number(selector.value)];
  }

  if (sesion) {
    window.open(
      sesion.enlace,
      "_blank",
      "noopener,noreferrer"
    );
  }
});

cargarSesiones();

