/**
 * Programador de tareas del servidor propio. Reemplaza a launchd y al cron de
 * Vercel: corre la actualización del catálogo de lunes a sábado a las 12:30
 * (hora de Argentina, TZ del contenedor). El dólar lo refresca el lector cada
 * hora, así que acá no hace falta.
 */
import { spawn } from "node:child_process";

const HORA = 12;
const MINUTO = 30;
let ultimaCorrida = "";

function correr() {
  console.log(`[tareas] ${new Date().toISOString()} actualización del catálogo`);
  const p = spawn("npm", ["run", "--silent", "catalogo:actualizar"], {
    stdio: "inherit",
  });
  p.on("exit", (codigo) => console.log(`[tareas] terminó con código ${codigo}`));
}

setInterval(() => {
  const ahora = new Date();
  const dia = ahora.getDay(); // 0 domingo
  const clave = ahora.toDateString();
  if (
    dia !== 0 &&
    ahora.getHours() === HORA &&
    ahora.getMinutes() >= MINUTO &&
    ultimaCorrida !== clave
  ) {
    ultimaCorrida = clave;
    correr();
  }
}, 30_000);

console.log(
  `[tareas] listo: lunes a sábado a las ${HORA}:${String(MINUTO).padStart(2, "0")}`
);
