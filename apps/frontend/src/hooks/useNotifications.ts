"use client";

import { useEffect } from 'react';
import { requestPermissionAndToken, onMessageListener } from '@/lib/firebase';
import api from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext'; // Importamos o contexto de login

export const useNotifications = () => {
  const { user, isAuthenticated } = useAuth(); // Pegamos o utilizador logado

  useEffect(() => {
    const setupNotifications = async () => {
      if (typeof window === 'undefined') return;

      try {
        const token = await requestPermissionAndToken();
        
        // SÓ TENTA GRAVAR SE TIVER TOKEN E ESTIVER LOGADO
        if (token && isAuthenticated && user?.id) {
          await api.post('/user/save-token', { 
            token: token,
            userId: user.id 
          });
          console.log('✅ Token Push sincronizado com o perfil');
        }

        const message = await onMessageListener();
        if (message) {
          console.log('⚽ Notificação recebida:', message);
        }
      } catch (error) {
        // Silenciamos o erro 404 no console se não for crítico
        console.warn('Sistema de notificações aguardando login ou permissão.');
      }
    };

    setupNotifications();
  }, [isAuthenticated, user?.id]); // Re-executa quando o user faz login
};