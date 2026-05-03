import apiClient from './client';

/**
 * Получение отзывов для конкретного тура.
 * @param {number|string} tourId - ID тура
 * @returns {Promise<Array>} Список отзывов
 */
export const getReviews = async (tourId) => {
  const response = await apiClient.get(`reviews/${tourId}/`);
  return response.data;
};

/**
 * Создание нового отзыва для тура.
 * @param {Object} reviewData - например { tour_id, rating, comment }
 * @returns {Promise<Object>} Созданный отзыв
 */
export const createReview = async (reviewData) => {
  const response = await apiClient.post('reviews/', reviewData);
  return response.data;
};
