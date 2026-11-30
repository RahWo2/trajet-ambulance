// Ajustements du projet Android généré par « npx cap add android ».
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "android");

// 1. Permissions : position (guidage) ; INTERNET est déjà dans le modèle Capacitor.
const mf = join(root, "app", "src", "main", "AndroidManifest.xml");
let m = readFileSync(mf, "utf8");
const perms = ["android.permission.ACCESS_COARSE_LOCATION", "android.permission.ACCESS_FINE_LOCATION"];
for (const p of perms) {
  if (!m.includes(p)) m = m.replace("</manifest>", `    <uses-permission android:name="${p}" />\n</manifest>`);
}
writeFileSync(mf, m);

// 2. Version d'Android visée : Google Play demande l'API 36 pour les nouvelles applis.
const vf = join(root, "variables.gradle");
let v = readFileSync(vf, "utf8");
v = v.replace(/compileSdkVersion\s*=\s*\d+/, "compileSdkVersion = 36").replace(/targetSdkVersion\s*=\s*\d+/, "targetSdkVersion = 36");
writeFileSync(vf, v);
console.log("projet Android ajusté");
