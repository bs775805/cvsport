"use client";

import React from "react";
import { Home, LayoutGrid, Calendar, Newspaper, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function BottomNav() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuth();
  const isActive = (path: string) => pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-app-surface border-t border-app-border px-6 py-3 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between max-w-md mx-auto">
        <NavItem href="/" icon={<Home size={24} />} label="Início" active={isActive("/")} />
        <NavItem href="/tabelas" icon={<LayoutGrid size={24} />} label="Tabelas" active={isActive("/tabelas")} />
        <NavItem href="/calendario" icon={<Calendar size={24} />} label="Calendário" active={isActive("/calendario")} />
        <NavItem href="/noticias" icon={<Newspaper size={24} />} label="Notícias" active={isActive("/noticias")} />
        <NavItem 
          href={isAuthenticated ? "/perfil" : "/login"} 
          icon={<User size={24} />} 
          label="Perfil" 
          active={isActive("/perfil") || isActive("/login")} 
        />
      </div>
    </nav>
  );
}

function NavItem({ href, icon, label, active }: { href: string, icon: React.ReactNode, label: string, active: boolean }) {
  return (
    <Link href={href} className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-cv-green scale-110' : 'text-app-text opacity-40 hover:opacity-100'}`}>
      {icon}
      <span className="text-[9px] font-black uppercase tracking-wider">{label}</span>
      {active && <div className="w-1.5 h-1.5 bg-cv-green rounded-full shadow-[0_0_10px_#00FF00]"></div>}
    </Link>
  );
}