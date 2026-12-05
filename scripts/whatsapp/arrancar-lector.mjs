/**
 * Arranca el lector con las variables de .env.local. Es lo que corre launchd
 * (com.iphonepurple.lector) al prender la Mac: directo con Node y no con un
 * script de shell, para que el único programa que necesite permiso de macOS
 * sobre la carpeta Documentos sea Node.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "../..");
process.chdir(raiz);
const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split("\n")
    .map((l) => l.match(/^([A-Z0-9_]+)=(.*)$/))
    .filter(Boolean)
    .map((m) => [m[1], m[2].replace(/^"|"$/g, "")])
);
Object.assign(process.env, {
  TOKEN_WHATSAPP: env.WHATSAPP_SERVIDOR_TOKEN,
  CRON_SECRET: env.CRON_SECRET,
  WHATSAPP_NUMERO: "5492215713416",
  SITIO_URL: "https://iphonepurple.com.ar",
  PORT: "8080",
  AUTH_DIR: path.join(raiz, ".whatsapp-auth"),
  DIAS: "3",
});
await import("./servidor.mjs");
