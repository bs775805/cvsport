import admin from 'firebase-admin';

// Inicializa o Firebase Admin usando as variáveis do .env
if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      } as any),
    });
    console.log('✅ Firebase Admin: Ligado com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao ligar ao Firebase Admin:', error);
  }
}

export const sendPushNotification = async (token: string, title: string, body: string) => {
  try {
    const message = {
      notification: { title, body },
      token: token,
    };

    const response = await admin.messaging().send(message);
    return response;
  } catch (error) {
    console.error('Erro ao enviar push:', error);
    throw error;
  }
};