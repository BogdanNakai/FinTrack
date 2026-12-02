import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, "client", "dist");
const out = join(root, "deploy");

if (!existsSync(dist)) {
  console.error("client/dist not found. Run `npm run build` first.");
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(dist, out, { recursive: true });

writeFileSync(
  join(out, "vercel.json"),
  JSON.stringify(
    {
      rewrites: [{ source: "/(.*)", destination: "/index.html" }],
    },
    null,
    2,
  ) + "\n",
);

console.log(`Static build ready in ${out}`);
