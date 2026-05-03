import apiClient from './client';

/**
 * Авторизация пользователя и получение JWT токена.
 * @param {Object} credentials - Данные для входа { email, password }
 * @returns {Promise<Object>} Данные ответа от API с токеном и информацией о пользователе
 */
export const login = async (credentials) => {
  const response = await apiClient.post('auth/login/', credentials);
  return response.data;
};

/**
 * Регистрация нового пользователя.
 * @param {Object} userData - Данные пользователя { name, email, password }
 * @returns {Promise<Object>} Данные ответа от API
 */
export const register = async (userData) => {
  const response = await apiClient.post('auth/register/', userData);
  return response.data;
};
