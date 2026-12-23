// Next does not add the base path to url(/...) in CSS, so do it after the build.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
if (base) {
  for (const f of readdirSync("out/_next/static", { recursive: true })) {
    if (!f.endsWith(".css")) continue;
    const file = join("out/_next/static", f);
    writeFileSync(file, readFileSync(file, "utf8").replace(/url\((["']?)\/(images|fonts)\//g, `url($1${base}/$2/`));
  }
}
writeFileSync("out/.nojekyll", "");
