import { build } from "esbuild";
import { mkdir } from "node:fs/promises";
await mkdir("tmp/implementation09", { recursive: true });
await build({
  stdin: {
    contents: [
      "export * from './src/app/core/engine/game';",
      "export * from './src/app/core/state/scenario-state';",
      "export * from './src/app/core/engine/scenario/scenario-playthroughs';",
      "export * from './src/app/core/interpretation/semantic/semantic';",
      "export * from './src/app/core/interpretation/semantic/semantic-catalog';",
      "export * from './src/app/core/interpretation/basic/fallback';",
      "export * from './src/app/core/persistence/saves';",
      "export * from './src/app/core/content/record-registry';",
      "export * from './src/app/core/content/corporate-records';",
      "export * from './src/app/core/interpretation/conversation/mother-routing';",
      "export * from './src/app/core/interpretation/plain-language/author-pack';",
      "export * from './src/app/core/interpretation/plain-language/recognition';",
      "export * from './src/app/core/investigation/investigation-journal';",
    ].join("\n"),
    resolveDir: process.cwd(),
  },
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: `tmp/implementation09/${process.argv.includes("--before") ? "before" : "current"}.mjs`,
});
