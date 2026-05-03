import axios from 'axios';
import { useAuthStore } from '../store/authStore';

// Определяем базовый URL в зависимости от окружения
// Используем 10.0.2.2 для подключения эмулятора Android к локальному бекенду
const BASE_URL = 'http://10.0.2.2:8000/api/';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Перехватчик запросов: Добавление JWT Токена
apiClient.interceptors.request.use(
  (config) => {
    // Получаем токен напрямую из стора Zustand
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Перехватчик ответов: Обработка глобальных ошибок (например, 401)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Пытаемся извлечь сообщение об ошибке от бекенда, если оно есть
    let errorMessage = 'An unexpected error occurred.';
    if (error.response) {
      if (error.response.status === 401) {
        // Нет авторизации, токен истек или недействителен
        // Вызываем signOut для очистки сессии и редиректа на страницу логина
        useAuthStore.getState().signOut();
        errorMessage = 'Session expired. Please log in again.';
      } else if (error.response.data && error.response.data.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.response.data && error.response.data.message) {
        errorMessage = error.response.data.message;
      } else {
        errorMessage = `Server Error: ${error.response.status}`;
      }
    } else if (error.request) {
      errorMessage = 'Network Error. Please check your connection.';
    }

    // Добавляем кастомное сообщение для удобства использования в компонентах
    error.customMessage = errorMessage;
    console.error(`[API Error] ${error.config?.url}:`, errorMessage);

    return Promise.reject(error);
  }
);

export default apiClient;
