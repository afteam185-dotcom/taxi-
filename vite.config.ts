import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "taxi-zag-logo.jpeg",
        "taxi-zag-mark.png",
        "pwa-192.png",
        "pwa-512.png",
        "pwa-maskable-512.png"
      ],
      manifest: {
        id: "/",
        name: "Taxi Zag",
        short_name: "Taxi Zag",
        description: "احجز مشوارك من دليل مواقع الزقازيق المحلي مع Taxi Zag.",
        lang: "ar",
        dir: "rtl",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait-primary",
        theme_color: "#0f766e",
        background_color: "#f6f8f7",
        icons: [
          {
            src: "/pwa-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/pwa-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/pwa-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
        navigateFallback: "index.html"
      },
      devOptions: {
        enabled: true,
        type: "module"
      }
    })
  ]
});
