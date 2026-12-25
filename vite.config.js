import { build, defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Writes /llms.txt and a Markdown copy of every page into the finished site, so
// language models can read it. The text itself is put together in src/llms.js.
const textVersion = () => ({
  name: "text-version",
  apply: "build",
  async generateBundle() {
    const { output } = await build({
      configFile: false,
      logLevel: "error",
      build: { ssr: "src/llms.js", write: false },
    });
    const { files } = await import(`data:text/javascript,${encodeURIComponent(output[0].code)}`);
    for (const [fileName, source] of Object.entries(files)) {
      this.emitFile({ type: "asset", fileName, source });
    }
  },
});

export default defineConfig({
  // Absolute base so assets resolve from the domain root on nested routes
  // like /timeline or /team (relative "./" would 404 there).
  base: "/",
  plugins: [react(), textVersion()],
});
