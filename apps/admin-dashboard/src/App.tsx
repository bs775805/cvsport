import { useState, useEffect } from 'react';
import { ShieldCheck, Loader2, Mail, Lock } from 'lucide-react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import TeamsView from './views/TeamsView';
import PlayersView from './views/PlayersView';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('teams');
  
  // Estados do Login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Verifica sessão ao carregar
  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    const savedUser = localStorage.getItem('admin_user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://localhost:3001/api/auth/login', { email, password });
      const userData = response.data.data.user;

      if (userData.role === 'USER') {
        throw new Error('Acesso negado. Apenas Staff.');
      }

      localStorage.setItem('admin_token', response.data.data.token);
      localStorage.setItem('admin_user', JSON.stringify(userData));
      
      setUser(userData);
      setIsLoggedIn(true);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Erro de conexão');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUser(null);
  };

  // ECRÃ DE ACESSO (VERDE ESCURO - IDENTIDADE CVSPORT)
  if (!isLoggedIn) {
    return (
      <main className="min-h-screen bg-[#0A1A0A] flex flex-col items-center justify-center p-6 relative overflow-hidden text-white">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-cv-green/10 rounded-full blur-[120px]"></div>
        <div className="flex flex-col items-center mb-12 relative z-10 text-center">
          <div className="w-20 h-20 bg-cv-green rounded-[1.8rem] flex items-center justify-center shadow-[0_0_50px_rgba(0,255,0,0.4)] mb-6">
            <ShieldCheck size={40} className="text-black" />
          </div>
          <h1 className="text-3xl font-black italic uppercase tracking-tighter">
            CV<span className="text-cv-green">sports</span> <span className="text-white/20">ADMIN</span>
          </h1>
          <p className="text-[10px] font-black text-cv-green/40 uppercase tracking-[0.4em] mt-3">Portal de Gestão Cabo Verde</p>
        </div>
        <div className="w-full max-w-sm bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 relative z-10 shadow-2xl">
          {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-black p-4 rounded-2xl mb-8 text-center uppercase tracking-widest">{error}</div>}
          <form onSubmit={handleLogin} className="space-y-7">
            <div className="space-y-2">
               <label className="text-[9px] font-black text-cv-green uppercase tracking-widest ml-4">Staff Identificador</label>
               <input type="email" required placeholder="exemplo@cvsport.com" className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 px-6 text-white text-sm focus:outline-none focus:border-cv-green/50" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
               <label className="text-[9px] font-black text-cv-green uppercase tracking-widest ml-4">Chave Privada</label>
               <input type="password" required placeholder="••••••••" className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 px-6 text-white text-sm focus:outline-none focus:border-cv-green/50" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button disabled={loading} type="submit" className="cv-button w-full py-5 shadow-lg shadow-cv-green/10">
              {loading ? <Loader2 className="animate-spin" /> : "AUTENTICAR ACESSO"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  // DASHBOARD PRINCIPAL (MODO CLARO/DARK COM CORES CORRIGIDAS)
  return (
    <div className="flex min-h-screen bg-app-bg text-app-text transition-colors duration-500">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      
      <div className="flex-1 flex flex-col">
        <Topbar user={user} />
        
        <main className="p-10 max-w-(--breakpoint-2xl) mx-auto w-full">
          {/* Cabeçalho da Página Atual */}
          <div className="flex items-center gap-4 mb-12">
            <div className="w-2 h-10 bg-cv-green rounded-full shadow-[0_0_15px_rgba(0,255,0,0.5)]"></div>
            <h2 className="text-4xl font-black uppercase italic tracking-tighter text-app-text">
              GESTÃO DE <span className="text-cv-green">{activeTab === 'teams' ? 'EQUIPAS' : activeTab === 'players' ? 'JOGADORES' : activeTab.toUpperCase()}</span>
            </h2>
          </div>

          {/* Renderização Condicional das Vistas */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {activeTab === 'teams' && <TeamsView />}
            {activeTab === 'players' && <PlayersView />}
            
            {activeTab !== 'teams' && activeTab !== 'players' && (
              <div className="p-20 text-center bg-app-surface rounded-[3rem] border border-app-border shadow-sm">
                <ShieldCheck size={48} className="mx-auto text-gray-200 mb-4 opacity-20" />
                <p className="text-app-text-muted font-bold uppercase tracking-widest text-xs italic">
                  O Módulo de {activeTab} está a ser configurado pelo sistema.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;