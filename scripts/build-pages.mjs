import { mkdir, cp, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";

// Separate static landing page from server-only authentication and billing.
const target = path.resolve(".pages-build");
await mkdir(path.join(target, "src/app"), { recursive: true });
for (const name of ["page.tsx", "layout.tsx", "globals.css", "icon.svg"]) {
  await cp(`src/app/${name}`, path.join(target, "src/app", name));
}
for (const name of ["components", "config"]) {
  await cp(`src/${name}`, path.join(target, "src", name), { recursive: true });
}
// Only the landing page's shared plan data is needed from lib.
await mkdir(path.join(target, "src/lib/stripe"), { recursive: true });
await cp("src/lib/env.ts", path.join(target, "src/lib/env.ts"));
await cp(
  "src/lib/stripe/plans.ts",
  path.join(target, "src/lib/stripe/plans.ts"),
);
for (const name of ["package.json", "postcss.config.mjs"])
  await cp(name, path.join(target, name));
await writeFile(
  path.join(target, "tsconfig.json"),
  JSON.stringify({
    compilerOptions: {
      target: "ES2022",
      lib: ["dom", "dom.iterable", "esnext"],
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: "esnext",
      moduleResolution: "bundler",
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: "preserve",
      plugins: [{ name: "next" }],
      paths: { "@/*": ["./src/*"] },
    },
    include: [
      "next-env.d.ts",
      "src/app/**/*.tsx",
      "src/components/**/*.tsx",
      "src/config/**/*.ts",
      ".next/types/**/*.ts",
    ],
    exclude: ["node_modules"],
  }),
);
await writeFile(
  path.join(target, "next.config.mjs"),
  `export default {output:'export',outputFileTracingRoot:process.cwd(),basePath:process.env.PAGES_BASE_PATH ?? '/saas-website-next',trailingSlash:true,images:{unoptimized:true}};`,
);
const result = spawnSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build", target],
  { stdio: "inherit", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } },
);
if (result.status !== 0) process.exit(result.status ?? 1);
await writeFile(path.join(target, "out/.nojekyll"), "");
