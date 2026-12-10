import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Pin Tailwind's resolution base to this project. Without it, the plugin can
// resolve `@import "tailwindcss"` from a parent directory with no node_modules.
const base = dirname(fileURLToPath(import.meta.url));

const config = {
  plugins: {
    "@tailwindcss/postcss": { base },
  },
};

export default config;
