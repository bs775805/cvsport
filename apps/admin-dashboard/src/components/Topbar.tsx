import { User, Bell, Search, Settings } from 'lucide-react';

export default function Topbar({ user }: { user: any }) {
  return (
    <header className="h-24 bg-app-surface border-b border-app-border px-10 flex items-center justify-between sticky top-0 z-40">
      {/* Barra de Pesquisa com contraste */}
      <div className="flex items-center gap-4 bg-app-bg px-5 py-3 rounded-2xl border border-app-border w-1/3">
        <Search size={20} className="text-cv-green" />
        <input 
          type="text" 
          placeholder="Pesquisar por equipas, atletas ou jogos..." 
          className="bg-transparent border-none outline-none text-sm w-full text-app-text font-bold placeholder:text-app-text-muted"
        />
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <button className="p-3 bg-app-bg text-app-text-muted hover:text-cv-green rounded-2xl transition-all relative border border-app-border">
            <Bell size={20} />
            <span className="absolute top-3 right-3 w-2 h-2 bg-cv-green rounded-full"></span>
          </button>
          <button className="p-3 bg-app-bg text-app-text-muted hover:text-cv-green rounded-2xl transition-all border border-app-border">
            <Settings size={20} />
          </button>
        </div>
        
        <div className="h-12 w-[1px] bg-app-border"></div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-black text-app-text uppercase italic leading-none tracking-tight">{user?.name}</p>
            <p className="text-[10px] font-bold text-cv-green uppercase tracking-[0.2em] mt-1.5">{user?.role}</p>
          </div>
          <div className="w-14 h-14 bg-cv-green/10 border-2 border-cv-green/30 rounded-2xl flex items-center justify-center text-cv-green shadow-sm">
            <User size={28} />
          </div>
        </div>
      </div>
    </header>
  );
}