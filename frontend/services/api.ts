//services/ api.ts
import axios from 'axios';
import { Platform } from 'react-native';

export const api = axios.create({
  baseURL:
    Platform.OS === 'android'
      ? 'http://10.0.2.2:8000/api'
      : 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});