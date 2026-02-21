import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { SearchProvider } from "@/contexts/SearchContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Suspense } from "react";
import AppInitializer from "@/components/AppInitializer"; // IMPORTADO

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CVsports - Futebol de Cabo Verde",
  description: "Live scores, estatísticas e notícias do futebol cabo-verdiano",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <body className={inter.className}>
        <AuthProvider>
          <ThemeProvider>
            <SearchProvider>
              {/* O AppInitializer trata das notificações no lado do cliente */}
              <AppInitializer />
              
              <Suspense fallback={
                <div className="min-h-screen bg-black flex items-center justify-center text-cv-green font-black animate-pulse">
                  CVSPORTS...
                </div>
              }>
                {children}
              </Suspense>
            </SearchProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}