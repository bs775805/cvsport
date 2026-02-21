"use client";

import React, { useState, useEffect } from "react";
import { X, Search, Users, Trophy, User as UserIcon, Loader2, ArrowRight } from "lucide-react";
import api from "@/lib/api";
import Link from "next/link";
import { useSearch } from "@/contexts/SearchContext";

export default function SearchOverlay() {
  const { isSearchOpen, closeSearch, searchCategory } = useSearch();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Sempre que fechar e abrir, limpa a pesquisa anterior
    if (!isSearchOpen) {
      setQuery("");
      setResults(null);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length > 1) {
        setLoading(true);
        try {
          // ENVIAMOS A CATEGORIA (cat) PARA O BACKEND
          const res = await api.get(`/search?q=${query}&cat=${searchCategory}`);
          setResults(res.data.data);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      } else {
        setResults(null);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, searchCategory]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-xl p-6 flex flex-col animate-in fade-in zoom-in duration-200">
      <div className="flex items-center gap-4 mb-10">
        <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl flex items-center px-4 py-4 gap-3 focus-within:border-cv-green/50 transition-all">
          <Search size={20} className="text-cv-green" />
          <input 
            autoFocus
            type="text" 
            placeholder={`Procurar em ${searchCategory}...`} 
            className="bg-transparent border-none outline-none text-white text-sm w-full placeholder:text-gray-600 uppercase font-bold"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {loading && <Loader2 size={18} className="text-cv-green animate-spin" />}
        </div>
        <button onClick={closeSearch} className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-white hover:bg-white/10 transition-all">
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-10">
        {results ? (
          <div className="space-y-10">
            {/* NOVO: Secção de Competições */}
            {results.competitions?.length > 0 && (
              <div>
                <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                  <Trophy size={14} /> Competições
                </h3>
                <div className="grid gap-2">
                  {results.competitions.map((c: any) => (
                    <Link key={c.id} href={`/tabelas`} onClick={closeSearch} className="bg-white/5 p-4 rounded-2xl flex items-center justify-between group hover:bg-cv-green/10 transition-all">
                      <span className="text-white font-bold uppercase italic text-xs">{c.name} {c.season}</span>
                      <ArrowRight size={14} className="text-cv-green opacity-0 group-hover:opacity-100 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Secção: Equipas */}
            {results.teams?.length > 0 && (
              <div>
                <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                  <Users size={14} /> Equipas
                </h3>
                <div className="grid gap-2">
                  {results.teams.map((t: any) => (
                    <Link key={t.id} href={`/equipa/${t.id}`} onClick={closeSearch} className="bg-white/5 p-4 rounded-2xl flex items-center justify-between group hover:bg-cv-green/10 transition-all">
                      <span className="text-white font-bold uppercase italic text-xs">{t.name}</span>
                      <ArrowRight size={14} className="text-cv-green opacity-0 group-hover:opacity-100 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Secção: Jogadores */}
            {results.players?.length > 0 && (
              <div>
                <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                  <UserIcon size={14} /> Jogadores
                </h3>
                <div className="grid gap-2">
                  {results.players.map((p: any) => (
                    <Link key={p.id} href={`/jogador/${p.id}`} onClick={closeSearch} className="bg-white/5 p-4 rounded-2xl flex items-center justify-between group hover:bg-cv-green/10 transition-all">
                      <div className="flex flex-col">
                        <span className="text-white font-bold uppercase italic text-xs">{p.firstName} {p.lastName}</span>
                        <span className="text-[8px] font-black text-cv-green uppercase mt-1">{p.position}</span>
                      </div>
                      <ArrowRight size={14} className="text-cv-green opacity-0 group-hover:opacity-100 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : query.length > 1 && !loading ? (
          <div className="text-center py-20">
            <p className="text-gray-500 font-black uppercase text-[10px]">Nenhum resultado em {searchCategory}</p>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-700 font-bold text-[10px] uppercase tracking-widest leading-loose">
              A pesquisar em <span className="text-cv-green">{searchCategory}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}