import { bindings, defineConfig } from "cf/config";

export default defineConfig(({ mode }) => ({
  accountId: "e352561992b68e75e7912c920d2ab700",
  worker: {
    name: "bitcoinpuppets",
    compatibilityDate: "2026-09-18",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    entrypoint: "@tanstack/react-start/server-entry",
    workersDev: false,
    previewUrls: false,
    observability: {
      enabled: true,
    },
    domains: ["bitcoinpuppets.community", "www.bitcoinpuppets.community"],
    env: {
      GEMINI_API_KEY: bindings.secret(),
      MAGIC_EDEN_API_KEY: bindings.secret(),
      // Declared secrets are required on deploy, and undeclared ones in
      // .dev.vars are ignored. These optional ones are for local testing only.
      ...(mode === "development" && {
        IMAGE_PROVIDER: bindings.secret(),
        OPENAI_API_KEY: bindings.secret(),
      }),
    },
  },
}));
