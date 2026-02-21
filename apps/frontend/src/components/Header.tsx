"use client";

import React, { useRef, useState } from "react";
import { Search, Calendar, Menu } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SearchOverlay from "./SearchOverlay";
import Sidebar from "./Sidebar";
import { useSearch } from "@/contexts/SearchContext";

export default function Header() {
  const router = useRouter();
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { openSearch } = useSearch();

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = e.target.value;
    if (selectedDate) router.push(`/calendario?date=${selectedDate}`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-app-surface/80 backdrop-blur-md border-b border-app-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Menu Lateral */}
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-app-bg rounded-full transition-colors text-app-text">
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cv-green rounded-lg flex items-center justify-center font-bold text-black text-sm shadow-[0_0_15px_rgba(0,255,0,0.2)]">
              CV
            </div>
            <span className="font-black text-lg italic tracking-tight text-app-text">sports</span>
          </Link>

          {/* Ações Rápidas */}
          <div className="flex items-center gap-1">
            <button onClick={() => openSearch()} className="p-2 hover:bg-app-bg rounded-full transition-colors text-app-text">
              <Search size={22} />
            </button>
            <div className="relative">
              <button onClick={() => dateInputRef.current?.showPicker()} className="p-2 hover:bg-app-bg rounded-full transition-colors text-app-text">
                <Calendar size={22} />
              </button>
              <input type="date" ref={dateInputRef} onChange={handleDateChange} className="absolute opacity-0 pointer-events-none w-0 h-0" />
            </div>
          </div>
        </div>
      </header>

      <SearchOverlay />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}