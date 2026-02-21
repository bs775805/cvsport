"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import NewsCard from "@/components/NewsCard";
import api from "@/lib/api";
import { Loader2, Newspaper } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { pt } from "date-fns/locale";

export default function NewsPage() {
  const [newsList, setNewsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        const response = await api.get("/news");
        setNewsList(response.data.data || []);
      } catch (err) {
        console.error("Erro ao carregar notícias:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Loader2 className="text-cv-green animate-spin" size={40} />
    </div>
  );

  const featuredNews = newsList[0];
  const otherNews = newsList.slice(1);

  return (
    <div className="min-h-screen bg-[var(--color-cv-light)] pb-24">
      <Header />

      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-black italic uppercase mb-8 flex items-center gap-3">
          Notícias
          <span className="w-12 h-1.5 bg-cv-green rounded-full"></span>
        </h1>

        {/* Filtros */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
          <button className="bg-black text-white px-6 py-2 rounded-full text-[10px] font-black uppercase">Recentes</button>
          <button className="bg-white text-gray-400 px-6 py-2 rounded-full text-[10px] font-bold uppercase border border-gray-100">Transferências</button>
        </div>

        {newsList.length > 0 ? (
          <>
            {/* Destaque Real */}
            <NewsCard 
              isFeatured
              title={featuredNews.title}
              time={`Há ${formatDistanceToNow(new Date(featuredNews.createdAt), { locale: pt })}`}
            />

            <div className="flex items-center justify-between mb-6">
              <h2 className="font-black text-[10px] uppercase tracking-widest text-gray-400">Últimas Atualizações</h2>
            </div>

            {/* Lista Real */}
            <div className="flex flex-col">
              {otherNews.map((news) => (
                <NewsCard 
                  key={news.id}
                  title={news.title}
                  time={formatDistanceToNow(new Date(news.createdAt), { addSuffix: true, locale: pt })}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
            <Newspaper size={48} className="text-gray-200 mb-4" />
            <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">Nenhuma notícia publicada</p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}