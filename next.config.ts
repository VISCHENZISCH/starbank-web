import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // /contact -> contact/index.html : servi tel quel par un nginx sans configuration
  // (server-web de StarLab utilise la configuration nginx par défaut).
  trailingSlash: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
