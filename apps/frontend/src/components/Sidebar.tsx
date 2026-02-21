"use client";

import React from "react";
import { X, Trophy, Users, PersonStanding, RefreshCw, Search, Moon, Sun, LogIn, UserPlus } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useSearch } from "@/contexts/SearchContext";
import { useTheme } from "@/contexts/ThemeContext"; // IMPORTADO

export default function Sidebar({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { isAuthenticated, logout } = useAuth();
  const { openSearch } = useSearch();
  const { isDarkMode, toggleDarkMode } = useTheme(); // PEGAR FUNÇÕES DE TEMA

  if (!isOpen) return null;

  const handleSearchItem = (category: string) => {
    onClose();
    openSearch(category);
  };

  return (
    <div className="fixed inset-0 z-[110] flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>

      <div className={`relative w-80 h-full shadow-2xl flex flex-col animate-in slide-in-from-left duration-300 ${isDarkMode ? 'bg-cv-dark border-r border-white/5' : 'bg-white'}`}>
        <div className={`p-6 border-b flex items-center justify-between ${isDarkMode ? 'border-white/5' : 'border-gray-100'}`}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cv-green rounded-lg flex items-center justify-center font-bold text-black text-xs">CV</div>
            <span className={`font-black italic text-lg tracking-tighter ${isDarkMode ? 'text-white' : 'text-cv-dark'}`}>sports</span>
          </div>
          <button onClick={onClose} className={`p-2 rounded-full ${isDarkMode ? 'hover:bg-white/5 text-gray-400' : 'hover:bg-gray-100 text-cv-dark'}`}><X size={20} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
          <section>
            <h3 className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">Conta</h3>
            {!isAuthenticated ? (
              <div className="grid grid-cols-2 gap-3">
                <Link href="/login" onClick={onClose} className="flex items-center justify-center gap-2 bg-cv-green text-black py-3 rounded-xl text-[10px] font-black uppercase">
                  <LogIn size={14} /> Login
                </Link>
                <Link href="/login" onClick={onClose} className={`flex items-center justify-center gap-2 border py-3 rounded-xl text-[10px] font-black uppercase ${isDarkMode ? 'border-white/10 text-white' : 'border-gray-100 text-gray-500'}`}>
                  <UserPlus size={14} /> Registo
                </Link>
              </div>
            ) : (
              <button onClick={() => { logout(); onClose(); }} className="w-full text-left p-4 bg-red-500/10 text-red-500 rounded-2xl text-[10px] font-black uppercase flex items-center gap-3">
                Sair da Conta
              </button>
            )}
          </section>

          <section className="space-y-1">
            <h3 className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">Menu Principal</h3>
            <SidebarItem isDark={isDarkMode} icon={<Trophy size={20} />} label="Competições" onClick={() => handleSearchItem("Competições")} />
            <SidebarItem isDark={isDarkMode} icon={<Users size={20} />} label="Equipas" onClick={() => handleSearchItem("Equipas")} />
            <SidebarItem isDark={isDarkMode} icon={<PersonStanding size={20} />} label="Jogadores" onClick={() => handleSearchItem("Jogadores")} />
            <SidebarItem isDark={isDarkMode} icon={<RefreshCw size={20} />} label="Transferências" onClick={() => handleSearchItem("Transferências")} />
            
            <Link href="/calendario" onClick={onClose} className={`flex items-center gap-4 p-4 rounded-2xl transition-all group mt-4 ${isDarkMode ? 'bg-white/5' : 'bg-cv-green/5'}`}>
              <Search size={20} className="text-cv-green" />
              <span className={`text-xs font-black uppercase italic tracking-tighter ${isDarkMode ? 'text-white' : 'text-cv-dark'}`}>Procurar Jogo</span>
            </Link>
          </section>

          <section className={`pt-6 border-t ${isDarkMode ? 'border-white/5' : 'border-gray-50'}`}>
            <div 
              onClick={toggleDarkMode}
              className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all ${isDarkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-gray-50 hover:bg-gray-100'}`}
            >
              <div className="flex items-center gap-3">
                {isDarkMode ? <Sun size={18} className="text-cv-green" /> : <Moon size={18} className="text-cv-dark" />}
                <span className={`text-[10px] font-black uppercase ${isDarkMode ? 'text-white' : 'text-cv-dark'}`}>
                  {isDarkMode ? 'Modo Claro' : 'Modo Escuro'}
                </span>
              </div>
              <div className={`w-10 h-5 rounded-full relative transition-colors ${isDarkMode ? 'bg-cv-green' : 'bg-gray-300'}`}>
                 <div className={`absolute top-1 w-3 h-3 bg-white rounded-full shadow-sm transition-all ${isDarkMode ? 'right-1' : 'left-1'}`}></div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, onClick, isDark }: any) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group text-left ${isDark ? 'hover:bg-white/5' : 'hover:bg-cv-green/5'}`}>
      <div className="text-gray-400 group-hover:text-cv-green">{icon}</div>
      <span className={`text-xs font-black uppercase italic tracking-tight ${isDark ? 'text-white' : 'text-cv-dark'}`}>{label}</span>
    </button>
  );
}