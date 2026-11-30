// Copie l'appli web (dossier trajet-ambulance) dans www/, que Capacitor embarque dans l'appli Android.
import { cpSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "..", "..", "trajet-ambulance");
const out = join(here, "..", "www");
const files = ["index.html", "gps.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "confidentialite.html"];
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of files) {
  if (existsSync(join(src, f))) cpSync(join(src, f), join(out, f));
  else console.warn("absent :", f);
}
// icône source pour la génération des icônes Android
mkdirSync(join(here, "..", "assets"), { recursive: true });
cpSync(join(src, "icon-512.png"), join(here, "..", "assets", "icon-only.png"));
console.log("www prêt :", files.length, "fichiers");
