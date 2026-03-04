import PocketBase from 'pocketbase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// 👇 Update these URLs before using
const PB_URL = Platform.OS === 'web'
  ? 'http://127.0.0.1:8090'
  : 'http://YOUR_LOCAL_IP:8090'; // Replace with your local IP or ngrok URL

const pb = new PocketBase(PB_URL);

pb.authStore.onChange(async () => {
  try {
    await AsyncStorage.setItem('pb_auth', JSON.stringify({
      token: pb.authStore.token,
      model: pb.authStore.model,
    }));
  } catch (e) {
    console.error('Failed to save auth:', e);
  }
});

export const loadAuth = async () => {
  try {
    const data = await AsyncStorage.getItem('pb_auth');
    if (data) {
      const { token, model } = JSON.parse(data);
      pb.authStore.save(token, model);
    }
  } catch (e) {
    console.error('Failed to load auth:', e);
  }
};

export const clearAuth = async () => {
  pb.authStore.clear();
  await AsyncStorage.removeItem('pb_auth');
};

export default pb;
