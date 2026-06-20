import axios from 'axios';
import Constants from 'expo-constants';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DEFAULT_TIMEOUT_MS = 10000;
const debuggerHost = Constants.expoConfig?.hostUri;
// eslint-disable-next-line no-unused-vars
const localIp = debuggerHost ? debuggerHost.split(':')[0] : 'localhost';
const apiUrl = process.env.EXPO_PUBLIC_API_BASE_URL || 'https://shopsmart-ix25.onrender.com';

export const apiAxios = axios.create({
  baseURL: apiUrl,
  timeout: DEFAULT_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiAxios.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('@ShopSmart:token');
      console.log('Token recuperado do Storage:', token);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    } catch (_error) {
      return config;
    }
  },
  (error) => {
    return Promise.reject(error);
  },
);

function getErrorMessage(error, fallbackMessage) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.response?.data ||
    error?.message ||
    fallbackMessage
  );
}

export async function apiPost(url, payload, config = {}) {
  try {
    const response = await apiAxios.post(url, payload, config);

    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Não foi possível enviar os dados para a API.'));
  }
}

export async function apiGet(url, config = {}) {
  try {
    const response = await apiAxios.get(url, config);

    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Não foi possível buscar os dados da API.'));
  }
}

export async function apiPatch(url, payload, config = {}) {
  try {
    const response = await apiAxios.patch(url, payload, config);

    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Não foi possível atualizar os dados na API.'));
  }
}

export async function apiDelete(url, config = {}) {
  try {
    const response = await apiAxios.delete(url, config);

    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Não foi possível excluir os dados da API.'));
  }
}
