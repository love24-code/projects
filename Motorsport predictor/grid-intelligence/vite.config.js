
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    devtools: {
        apply: "serve",
    },

    plugins: [react()],

    resolve: {
        dedupe: ["react", "react-dom"],
    },
});
