import api from './api';

export const applyLeave = async (leaveData) => {
  const response = await api.post('/leaves', leaveData);
  return response.data;
};

export const getMyLeaves = async (userId) => {
  const response = await api.get(`/leaves/my/${userId}`);
  return response.data;
};

export const getAllLeaves = async () => {
  const response = await api.get('/admin/leaves');
  return response.data;
};

export const approveLeave = async (id) => {
  const response = await api.put(`/admin/leaves/${id}/approve`);
  return response.data;
};

export const rejectLeave = async (id) => {
  const response = await api.put(`/admin/leaves/${id}/reject`);
  return response.data;
};
