import { useState, useEffect } from 'react';
import { Plus, Trash2, User as UserIcon, Loader2, Edit3, Image as ImageIcon, X, MapPin } from 'lucide-react';
import axios from 'axios';

export default function PlayersView() {
  const [players, setPlayers] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    birthDate: '',
    position: 'MID',
    nationality: 'Cabo Verde',
    height: '',
    weight: '',
    foot: 'Direito',
    teamId: '',
    photoUrl: ''
  });

  const token = localStorage.getItem('admin_token');

  useEffect(() => { 
    fetchInitialData(); 
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      // Busca jogadores e equipas em simultâneo
      const [resPlayers, resTeams] = await Promise.all([
        axios.get('http://localhost:3001/api/players'),
        axios.get('http://localhost:3001/api/teams')
      ]);
      
      console.log("Equipas recebidas da API:", resTeams.data.data);
      
      setPlayers(resPlayers.data.data || []);
      setTeams(resTeams.data.data || []);
    } catch (err) {
      console.error("Falha ao carregar dados:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let finalPhotoUrl = formData.photoUrl;

      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('image', imageFile);
        const uploadRes = await axios.post('http://localhost:3001/api/upload', uploadData);
        finalPhotoUrl = uploadRes.data.url;
      }

      const payload = { ...formData, photoUrl: finalPhotoUrl };

      if (editingId) {
        await axios.put(`http://localhost:3001/api/players/${editingId}`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:3001/api/players', payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      setFormData({ firstName: '', lastName: '', birthDate: '', position: 'MID', nationality: 'Cabo Verde', height: '', weight: '', foot: 'Direito', teamId: '', photoUrl: '' });
      setImagePreview(null);
      setImageFile(null);
      setEditingId(null);
      fetchInitialData();
      alert("Sucesso!");
    } catch (err) {
      alert("Erro ao salvar jogador.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="h-96 flex items-center justify-center text-cv-green font-black animate-pulse uppercase text-xs">Sincronizando Atletas...</div>;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
      
      {/* FORMULÁRIO */}
      <div className="xl:col-span-4">
        <div className="bg-app-surface border border-app-border rounded-[3rem] p-10 shadow-xl">
          <h3 className="font-black italic uppercase text-app-text text-xl mb-8 flex items-center gap-3">
             <div className="w-10 h-10 bg-cv-green rounded-xl flex items-center justify-center text-black shadow-lg">
               {editingId ? <Edit3 size={20} /> : <Plus size={20}/>}
             </div>
             {editingId ? 'Editar Atleta' : 'Novo Jogador'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="group relative w-32 h-32 mx-auto mb-10">
              <div className="w-full h-full bg-app-bg border-2 border-dashed border-app-border rounded-[2.5rem] flex flex-col items-center justify-center text-app-text-muted hover:border-cv-green transition-all cursor-pointer overflow-hidden relative">
                {imagePreview ? <img src={imagePreview} className="w-full h-full object-cover" /> : <ImageIcon size={32} />}
                <input type="file" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input required className="admin-input" placeholder="Nome" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} />
                <input required className="admin-input" placeholder="Apelido" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} />
              </div>

              <input required type="date" className="admin-input" value={formData.birthDate} onChange={e => setFormData({...formData, birthDate: e.target.value})} />

              <select className="admin-input" value={formData.position} onChange={e => setFormData({...formData, position: e.target.value})}>
                <option value="GK">Guarda-Redes (GK)</option>
                <option value="DEF">Defesa (DEF)</option>
                <option value="MID">Meio-Campo (MID)</option>
                <option value="FWD">Avançado (FWD)</option>
              </select>

              {/* MENU SELECIONAR CLUBE (CORRIGIDO) */}
              <div className="space-y-1">
                <label className="text-[9px] font-black text-app-text-muted uppercase tracking-widest ml-2">Equipa Atual</label>
                <select 
                  required 
                  className="admin-input text-app-text bg-app-bg" 
                  value={formData.teamId} 
                  onChange={e => setFormData({...formData, teamId: e.target.value})}
                >
                  <option value="">-- Selecionar Clube --</option>
                  {teams.length > 0 ? teams.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  )) : (
                    <option disabled>Nenhuma equipa disponível</option>
                  )}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <input className="admin-input" placeholder="Altura" value={formData.height} onChange={e => setFormData({...formData, height: e.target.value})} />
                <input className="admin-input" placeholder="Peso" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} />
                <select className="admin-input" value={formData.foot} onChange={e => setFormData({...formData, foot: e.target.value})}>
                  <option value="Direito">Dir</option>
                  <option value="Esquerdo">Esq</option>
                </select>
              </div>
            </div>

            <button disabled={isSubmitting} type="submit" className="cv-button w-full py-5 mt-4">
              {isSubmitting ? <Loader2 className="animate-spin" /> : editingId ? 'GUARDAR' : 'REGISTAR JOGADOR'}
            </button>
          </form>
        </div>
      </div>

      {/* LISTAGEM */}
      <div className="xl:col-span-8">
        <div className="bg-app-surface border border-app-border rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-app-border bg-app-bg/30 flex justify-between items-center">
            <h3 className="font-black italic uppercase text-app-text">Plantel Registado ({players.length})</h3>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-app-text-muted uppercase tracking-widest bg-app-bg/50">
                <th className="px-8 py-4">Jogador</th>
                <th className="px-8 py-4">Posição / Clube</th>
                <th className="px-8 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border">
              {players.map((p) => (
                <tr key={p.id} className="hover:bg-cv-green/[0.01] transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-app-bg rounded-2xl overflow-hidden border border-app-border flex items-center justify-center">
                        {p.photoUrl ? <img src={p.photoUrl} className="w-full h-full object-cover" /> : <UserIcon className="text-gray-300" size={24} />}
                      </div>
                      <div>
                        <span className="font-black text-sm uppercase italic text-app-text block leading-none">{p.firstName} {p.lastName}</span>
                        <span className="text-[10px] font-bold text-app-text-muted uppercase mt-2 block tracking-widest italic">{p.nationality}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-cv-green font-black text-[10px] uppercase tracking-tighter bg-cv-green/5 w-fit px-2 py-0.5 rounded-md border border-cv-green/10">{p.position}</span>
                      <span className="text-xs font-bold text-app-text-muted uppercase italic">{p.teams?.[0]?.team?.name || 'Sem Equipa'}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => { setEditingId(p.id); setFormData({ ...p, birthDate: p.birthDate.split('T')[0], teamId: p.teams?.[0]?.teamId || '' }); setImagePreview(p.photoUrl); }} className="p-3 text-app-text-muted hover:text-cv-green hover:bg-cv-green/10 rounded-2xl transition-all border border-transparent hover:border-cv-green/20"><Edit3 size={18}/></button>
                      <button onClick={async () => { if(confirm("Apagar?")) { await axios.delete(`http://localhost:3001/api/players/${p.id}`, { headers: { Authorization: `Bearer ${token}` } }); fetchInitialData(); } }} className="p-3 text-app-text-muted hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all border border-transparent hover:border-red-500/20"><Trash2 size={18}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}