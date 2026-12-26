import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Une page = un dossier avec index.html, servi par Nginx sans réglage particulier.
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
