import apiClient from './client';

/**
 * Создание нового бронирования.
 * @param {Object} bookingData - Данные для бронирования { tourId, date, guests, ... }
 * @returns {Promise<Object>} Созданное бронирование
 */
export const createBooking = async (bookingData) => {
  const response = await apiClient.post('bookings/', bookingData);
  return response.data;
};

/**
 * Получение списка бронирований текущего пользователя.
 * @returns {Promise<Array>} Список бронирований
 */
export const getBookings = async () => {
  const response = await apiClient.get('bookings/my/');
  return response.data;
};
