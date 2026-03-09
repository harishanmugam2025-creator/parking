import axios from 'axios';
import { Platform } from 'react-native';

// When running on a physical device, 'localhost' refers to the device itself.
// We need to use the machine's local IP address or a tunnel (like Ngrok).
// For Expo Go + Tunnel, Ngrok handles the routing automatically.
// Replace with your local IP if not using --tunnel: e.g., 'http://192.168.1.10:8000'
const BASE_URL = 'http://10.10.98.243:8000'; // Updated for reliable simulator access

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
