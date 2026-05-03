import apiClient from './client';

/**
 * Получение всех туров с бекенда с опциональными фильтрами.
 * @param {Object} params - например { page, limit, price_min, price_max, location, difficulty }
 * @returns {Promise<Array>} Список туров
 */
export const getTours = async (params = {}) => {
  const response = await apiClient.get('tours/', { params });
  return response.data;
};

/**
 * Получение одного тура по ID.
 * @param {number|string} id - ID тура
 * @returns {Promise<Object>} Данные тура
 */
export const getTourById = async (id) => {
  const response = await apiClient.get(`tours/${id}/`);
  return response.data;
};
