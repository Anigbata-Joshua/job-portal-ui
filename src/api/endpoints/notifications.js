import api from '../client.js';

export const listNotifications = () =>
  api.get('/notifications').then((r) => r.data);

export const markRead = (id) =>
  api.patch(`/notifications/${id}/read`).then((r) => r.data);

export const markAllRead = () =>
  api.patch('/notifications/read-all').then((r) => r.data);

export const deleteNotification = (id) =>
  api.delete(`/notifications/${id}`).then((r) => r.data);
