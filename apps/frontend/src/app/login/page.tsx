"use client";

import React, { useState } from "react";
import { Mail, Lock, Chrome, Facebook, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login(email, password);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0A1A0A] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-cv-green/10 rounded-full blur-[100px]"></div>
      
      <div className="flex flex-col items-center mb-12 relative z-10">
        <div className="w-16 h-16 bg-[var(--color-cv-green)] rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(0,255,0,0.3)] mb-4">
          <span className="text-black font-black text-xl">CV</span>
        </div>
        <h1 className="text-white text-3xl font-black italic">CV<span className="text-[var(--color-cv-green)]">sports</span></h1>
        <p className="text-[9px] font-bold text-cv-green/40 uppercase tracking-[0.4em] mt-2">O futuro do futebol cabo-verdiano</p>
      </div>

      <div className="w-full max-w-sm bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 relative z-10 shadow-2xl">
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-bold p-3 rounded-xl mb-6 text-center uppercase tracking-widest">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-[9px] font-black text-[var(--color-cv-green)] uppercase tracking-widest ml-4 mb-2 block">Email Profissional</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                required
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemplo@cv.com"
                className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-cv-green/50 transition-all placeholder:text-gray-600"
              />
            </div>
          </div>

          <div>
            <label className="text-[9px] font-black text-[var(--color-cv-green)] uppercase tracking-widest ml-4 mb-2 block">Palavra-passe</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                required
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-cv-green/50 transition-all placeholder:text-gray-600"
              />
            </div>
          </div>

          <button 
            disabled={isSubmitting}
            type="submit" 
            className="cv-button w-full py-5 shadow-[0_10px_20px_rgba(0,255,0,0.2)] disabled:opacity-50"
          >
            {isSubmitting ? <Loader2 className="animate-spin" /> : "ENTRAR NA PLATAFORMA"}
            {!isSubmitting && <ArrowRight size={20} className="ml-2" />}
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
          <div className="relative flex justify-center text-[8px] uppercase font-black text-gray-600 bg-transparent px-2">
            <span className="bg-[#121212] px-3">ou aceder via</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-white/5 border border-white/5 py-4 rounded-2xl flex items-center justify-center gap-2 text-white text-[10px] font-black">
            <Chrome size={16} /> GOOGLE
          </button>
          <button className="flex-1 bg-white/5 border border-white/5 py-4 rounded-2xl flex items-center justify-center gap-2 text-white text-[10px] font-black">
            <Facebook size={16} /> FACEBOOK
          </button>
        </div>
      </div>

      <p className="mt-8 text-xs text-gray-500 font-medium">
        Não tem conta? <Link href="#" className="text-[var(--color-cv-green)] font-black hover:underline">CRIAR AGORA</Link>
      </p>
    </main>
  );
}