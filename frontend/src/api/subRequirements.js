import api from './axios';

export const subRequirementsAPI = {
  getByRequirementId: async (requirementId) => {
    const response = await api.get(`/api/v1/requirements/${requirementId}/sub-requirements`);
    return response.data;
  },

  create: async (requirementId, subRequirementData) => {
    const response = await api.post(
      `/api/v1/requirements/${requirementId}/sub-requirements`,
      subRequirementData
    );
    return response.data;
  },

  update: async (subRequirementId, subRequirementData) => {
    const response = await api.put(
      `/api/v1/requirements/sub-requirements/${subRequirementId}`,
      subRequirementData
    );
    return response.data;
  },

  delete: async (subRequirementId) => {
    await api.delete(`/api/v1/requirements/sub-requirements/${subRequirementId}`);
  },
};

