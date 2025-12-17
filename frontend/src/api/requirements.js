import api from './axios';

export const requirementsAPI = {
  getAll: async (skip = 0, limit = 100) => {
    const response = await api.get('/api/v1/requirements', {
      params: { skip, limit },
    });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/api/v1/requirements/${id}`);
    return response.data;
  },

  create: async (requirementData) => {
    const response = await api.post('/api/v1/requirements', requirementData);
    return response.data;
  },

  update: async (id, requirementData) => {
    const response = await api.put(`/api/v1/requirements/${id}`, requirementData);
    return response.data;
  },

  delete: async (id) => {
    await api.delete(`/api/v1/requirements/${id}`);
  },
};

