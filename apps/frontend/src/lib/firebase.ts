import { initializeApp, getApp, getApps } from 'firebase/app';
import { getMessaging, getToken, onMessage, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Inicializa o Firebase apenas se ainda não tiver sido inicializado
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const requestPermissionAndToken = async () => {
  if (typeof window === 'undefined') return null;

  try {
    // Verifica se o navegador suporta notificações antes de tentar qualquer coisa
    const supported = await isSupported();
    if (!supported) return null;

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const messaging = getMessaging(app);
      const token = await getToken(messaging, {
        vapidKey: 'BPT1DwsYkU5mRXJ6GcuURSb8yGZ97owIm1kWynCqHrMXtZZX0vlh_6eyA_nJiKdEF4ICPbLtazSN7A8PkQD_B6c' 
      });
      return token;
    }
    return null;
  } catch (error) {
    console.error('Erro ao obter token Firebase:', error);
    return null;
  }
};

export const onMessageListener = async () => {
  if (typeof window === 'undefined') return null;
  
  const supported = await isSupported();
  if (!supported) return null;

  const messaging = getMessaging(app);
  return new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
};

export { app };