import { LayoutDashboard, Map, Trophy, Users, PersonStanding, Swords, Newspaper, LogOut, ChevronRight } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, onLogout }: any) {
  const menuItems = [
    { id: 'dashboard', label: 'Painel Geral', icon: <LayoutDashboard size={20} /> },
    { id: 'teams', label: 'Equipas', icon: <Users size={20} /> },
    { id: 'players', label: 'Jogadores', icon: <PersonStanding size={20} /> },
    { id: 'matches', label: 'Gerir Jogos', icon: <Swords size={20} /> },
    { id: 'news', label: 'Notícias', icon: <Newspaper size={20} /> },
  ];

  return (
    <aside className="w-72 bg-app-surface border-r border-app-border h-screen sticky top-0 flex flex-col transition-all">
      <div className="p-8 border-b border-app-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cv-green rounded-xl flex items-center justify-center font-black text-black shadow-[0_0_20px_rgba(0,255,0,0.2)]">CV</div>
          <div>
            <h1 className="font-black italic text-xl tracking-tighter">sports</h1>
            <span className="text-[8px] font-black uppercase text-cv-green tracking-[0.3em]">Admin Central</span>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-6 space-y-2">
        {menuItems.map((item) => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${activeTab === item.id ? 'bg-cv-green text-black' : 'text-gray-500 hover:bg-white/5 hover:text-white'}`}>
            <div className="flex items-center gap-4">{item.icon} <span className="text-xs font-bold uppercase italic">{item.label}</span></div>
            <ChevronRight size={14} className={activeTab === item.id ? 'opacity-100' : 'opacity-0'} />
          </button>
        ))}
      </nav>
      <div className="p-6 border-t border-app-border">
        <button onClick={onLogout} className="w-full flex items-center gap-4 p-4 text-red-500 hover:bg-red-500/5 rounded-2xl transition-all font-black text-[10px] uppercase">
          <LogOut size={20} /> Encerrar Sessão
        </button>
      </div>
    </aside>
  );
}