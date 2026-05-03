import apiClient from './client';

/**
 * Создание нового платежа для бронирования.
 * @param {Object} paymentData - например { booking_id, amount, ... }
 * @returns {Promise<Object>} Статус/ответ платежа
 */
export const createPayment = async (paymentData) => {
  const response = await apiClient.post('payments/', paymentData);
  return response.data;
};
