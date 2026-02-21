import { useState, useEffect } from 'react';
import { Plus, Trash2, MapPin, Loader2, Edit3, Image as ImageIcon, X } from 'lucide-react';
import axios from 'axios';

export default function TeamsView() {
  const [teams, setTeams] = useState<any[]>([]);
  const [regions, setRegions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Estados para Gestão de Imagem
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    regionId: '',
    stadium: '',
    city: '',
    foundedYear: '',
    logoUrl: ''
  });

  const token = localStorage.getItem('admin_token');

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [resTeams, resRegions] = await Promise.all([
        axios.get('http://localhost:3001/api/teams'),
        axios.get('http://localhost:3001/api/regions')
      ]);
      setTeams(resTeams.data.data);
      setRegions(resRegions.data.data);
    } catch (err) {
      console.error("Erro ao carregar dados:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file)); // Gera a visualização da imagem
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Tem a certeza? Isto apagará também jogos e classificações desta equipa.")) return;
    try {
      await axios.delete(`http://localhost:3001/api/teams/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchInitialData();
    } catch (err) {
      alert("Erro ao apagar equipa.");
    }
  };

  const handleEdit = (team: any) => {
    setEditingId(team.id);
    setFormData({
      name: team.name,
      regionId: team.regionId,
      stadium: team.stadium || '',
      city: team.city || '',
      foundedYear: team.foundedYear || '',
      logoUrl: team.logoUrl || ''
    });
    setImagePreview(team.logoUrl || null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let finalLogoUrl = formData.logoUrl;

      // Se houver uma nova foto, faz o upload primeiro
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('image', imageFile);
        const uploadRes = await axios.post('http://localhost:3001/api/upload', uploadData);
        finalLogoUrl = uploadRes.data.url;
      }

      const payload = { ...formData, logoUrl: finalLogoUrl };

      if (editingId) {
        await axios.put(`http://localhost:3001/api/teams/${editingId}`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:3001/api/teams', payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      // Limpeza após sucesso
      setFormData({ name: '', regionId: '', stadium: '', city: '', foundedYear: '', logoUrl: '' });
      setImagePreview(null);
      setImageFile(null);
      setEditingId(null);
      fetchInitialData();
      alert("Sucesso!");
    } catch (err) {
      alert("Erro ao processar dados.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="h-96 flex items-center justify-center text-cv-green font-black animate-pulse uppercase text-xs">Sincronizando Sistema...</div>;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
      
      {/* FORMULÁRIO DE GESTÃO */}
      <div className="xl:col-span-4">
        <div className="bg-app-surface border border-app-border rounded-[3rem] p-10 shadow-xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="font-black italic uppercase text-app-text text-xl flex items-center gap-3">
               <div className="w-10 h-10 bg-cv-green rounded-xl flex items-center justify-center text-black shadow-lg">
                 {editingId ? <Edit3 size={20} /> : <Plus size={20}/>}
               </div>
               {editingId ? 'Editar Equipa' : 'Novo Clube'}
            </h3>
            {editingId && (
              <button onClick={() => { setEditingId(null); setFormData({name:'', regionId:'', stadium:'', city:'', foundedYear:'', logoUrl:''}); setImagePreview(null); }} className="text-gray-400 hover:text-red-500">
                <X size={20}/>
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* UPLOAD DE FOTO COM PREVIEW */}
            <div className="group relative w-36 h-36 mx-auto mb-10">
              <div className="w-full h-full bg-app-bg border-2 border-dashed border-app-border rounded-[2.5rem] flex flex-col items-center justify-center text-app-text-muted hover:border-cv-green transition-all cursor-pointer overflow-hidden relative">
                {imagePreview ? (
                  <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                  <>
                    <ImageIcon size={32} />
                    <span className="text-[8px] font-black uppercase mt-2 text-center px-4">Escolher Logo</span>
                  </>
                )}
                <input type="file" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-app-text-muted uppercase tracking-widest ml-2">Nome Oficial</label>
                <input required className="admin-input" placeholder="Ex: CS Mindelense" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              
              <div className="space-y-1">
                <label className="text-[9px] font-black text-app-text-muted uppercase tracking-widest ml-2">Região</label>
                <select required className="admin-input" value={formData.regionId} onChange={e => setFormData({...formData, regionId: e.target.value})}>
                  <option value="">Selecionar Região...</option>
                  {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-app-text-muted uppercase tracking-widest ml-2">Cidade</label>
                  <input className="admin-input" placeholder="Ex: Mindelo" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-app-text-muted uppercase tracking-widest ml-2">Fundação</label>
                  <input className="admin-input" placeholder="Ex: 1919" value={formData.foundedYear} onChange={e => setFormData({...formData, foundedYear: e.target.value})} />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-app-text-muted uppercase tracking-widest ml-2">Estádio</label>
                <input className="admin-input" placeholder="Nome do Estádio Principal" value={formData.stadium} onChange={e => setFormData({...formData, stadium: e.target.value})} />
              </div>
            </div>

            <button disabled={isSubmitting} type="submit" className="cv-button w-full py-5 mt-4">
              {isSubmitting ? <Loader2 className="animate-spin" /> : editingId ? 'GUARDAR ALTERAÇÕES' : 'REGISTAR NO SISTEMA'}
            </button>
          </form>
        </div>
      </div>

      {/* LISTAGEM DE EQUIPAS */}
      <div className="xl:col-span-8">
        <div className="bg-app-surface border border-app-border rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-app-border bg-app-bg/30 flex justify-between items-center">
            <h3 className="font-black italic uppercase text-app-text">Clubes Registados</h3>
            <span className="bg-cv-green/10 text-cv-green text-[10px] font-black px-4 py-2 rounded-full border border-cv-green/20">
              {teams.length} EQUIPAS
            </span>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-app-text-muted uppercase tracking-widest bg-app-bg/50">
                <th className="px-8 py-4">Equipa</th>
                <th className="px-8 py-4">Localização</th>
                <th className="px-8 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border">
              {teams.map((team) => (
                <tr key={team.id} className="hover:bg-cv-green/[0.01] transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 bg-app-bg rounded-2xl overflow-hidden border border-app-border flex items-center justify-center shadow-inner group-hover:border-cv-green/30 transition-all">
                        {team.logoUrl ? (
                          <img src={team.logoUrl} className="w-full h-full object-cover" alt="logo" />
                        ) : (
                          <ImageIcon size={20} className="text-gray-300" />
                        )}
                      </div>
                      <div>
                        <span className="font-black text-base uppercase italic text-app-text block leading-none">{team.name}</span>
                        <span className="text-[10px] font-bold text-app-text-muted uppercase mt-2 block italic tracking-widest">{team.foundedYear || '----'}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-xs font-bold text-app-text italic uppercase">
                      <MapPin size={14} className="text-cv-green" /> {team.region?.name}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(team)} className="p-3 text-app-text-muted hover:text-cv-green hover:bg-cv-green/10 rounded-2xl transition-all border border-transparent hover:border-cv-green/20"><Edit3 size={18}/></button>
                      <button onClick={() => handleDelete(team.id)} className="p-3 text-app-text-muted hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all border border-transparent hover:border-red-500/20"><Trash2 size={18}/></button>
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