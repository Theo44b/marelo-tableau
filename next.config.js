const { i18n } = require("./next-i18next.config");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // VERCEL NE SAIT PAS SERVIR UNE SORTIE `standalone`.
  //
  // Elle est faite pour l'image Docker : Next y range un serveur autonome
  // dans `.next/standalone`, et Vercel, lui, attend la sortie par defaut
  // pour fabriquer ses fonctions. Avec `standalone`, le deploiement reussit
  // et toutes les pages rendent 404.
  //
  // On la garde donc PARTOUT SAUF sur Vercel, pour que l'image Docker du
  // projet amont continue de se construire a l'identique.
  output: process.env.VERCEL ? undefined : "standalone",
  // for serverSideTranslations
  outputFileTracingIncludes: {
    "/**": ["./next-i18next.config.js"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
      },
    ],
    unoptimized: true,
  },
  i18n,
};

module.exports = nextConfig;
