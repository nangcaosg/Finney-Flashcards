// Gom các file web của app vào thư mục www/ để Capacitor đóng gói.
// Không đưa .git, node_modules, android/, sw.js, video thừa vào gói.
import { rmSync, mkdirSync, cpSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "www");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const files = ["index.html", "privacy.html", "manifest.webmanifest"];
for (const f of files) {
  if (!existsSync(join(root, f))) throw new Error(`Thiếu file: ${f}`);
  cpSync(join(root, f), join(out, f));
}
for (const dir of ["assets", "vendor"]) {
  if (!existsSync(join(root, dir))) throw new Error(`Thiếu thư mục: ${dir}`);
  cpSync(join(root, dir), join(out, dir), { recursive: true });
}
console.log("www/ đã sẵn sàng cho Capacitor.");
