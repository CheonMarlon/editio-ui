import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps the built site portable (any sub-path, or opened from disk).
export default defineConfig({ base: "./", plugins: [react()] });
