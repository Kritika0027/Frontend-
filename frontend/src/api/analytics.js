import api from './axios';

export const analyticsAPI = {
  getSummary: async () => {
    const response = await api.get('/api/v1/analytics/summary');
    return response.data;
  },

  getSuggestions: async (requirementId) => {
    const response = await api.get(`/api/v1/analytics/suggestions/${requirementId}`);
    return response.data;
  },

  validate: async (requirementId) => {
    const response = await api.post(`/api/v1/analytics/validate/${requirementId}`);
    return response.data;
  },
};

