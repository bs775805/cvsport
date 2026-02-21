import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:3001';

export const useWebSocket = (matchId: string | null) => {
  const [liveData, setLiveData] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const newSocket = io(SOCKET_URL);

    newSocket.on('connect', () => {
      setIsConnected(true);
      if (matchId) newSocket.emit('subscribe:match', matchId);
    });

    // RADAR: Isto vai imprimir no seu navegador quando chegar um golo
    newSocket.on('match:update', (data) => {
      console.log("⚽ MENSAGEM RECEBIDA DO SERVIDOR:", data);
      setLiveData(data);
    });

    newSocket.on('disconnect', () => setIsConnected(false));

    return () => {
      newSocket.close();
    };
  }, [matchId]);

  return { liveData, isConnected };
};