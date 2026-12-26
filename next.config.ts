import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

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

/**
 * Pendant le développement, /bff part vers le portail client lancé sur ce poste, comme nginx le fera en ligne.
 * L'export statique ne connaît pas les redirections : elles n'existent donc que dans cette phase.
 */
const devConfig: NextConfig = {
  ...nextConfig,
  output: undefined,
  // Essais depuis un téléphone du même réseau.
  allowedDevOrigins: ["192.168.*.*"],
  skipTrailingSlashRedirect: true,
  rewrites: async () => [{ source: "/bff/:path*", destination: `${process.env.PORTAIL_URL || "http://localhost:5090"}/bff/:path*` }],
};

export default function config(phase: string): NextConfig {
  return phase === PHASE_DEVELOPMENT_SERVER ? devConfig : nextConfig;
}
