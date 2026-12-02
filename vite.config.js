import { execSync } from "node:child_process";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

let revision = "dev";
try {
    revision = execSync("git rev-parse HEAD").toString().trim();
} catch {
    // Not a git checkout (e.g. deployed from a tarball) - keep the fallback.
}

export default defineConfig({
    plugins: [
        vue(),
        {
            name: "inject-revision",
            transformIndexHtml(html) {
                return html.replace(/%APP_VERSION%/g, revision);
            },
        },
    ],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
    // Keep the existing VUE_APP_* variables working, so .env files don't need renaming.
    envPrefix: ["VITE_", "VUE_APP_"],
    server: {
        port: 8080,
    },
    preview: {
        port: 8080,
    },
});
