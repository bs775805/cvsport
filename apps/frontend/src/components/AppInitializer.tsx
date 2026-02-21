"use client";

import { useEffect } from "react";
import { useNotifications } from "@/hooks/useNotifications";

export default function AppInitializer() {
  useEffect(() => {
    // Regista o Service Worker do Firebase manualmente para evitar erros de segurança
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/firebase-messaging-sw.js")
        .then((registration) => {
          console.log("✅ Service Worker registado com sucesso:", registration.scope);
        })
        .catch((err) => {
          console.error("❌ Erro ao registar Service Worker:", err);
        });
    }
  }, []);

  // Ativa a lógica de pedir permissão e salvar o token
  useNotifications();

  return null;
}