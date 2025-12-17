import api from './axios';

export const checklistAPI = {
  getByRequirementId: async (requirementId) => {
    const response = await api.get(`/api/v1/requirements/${requirementId}/checklist`);
    return response.data;
  },

  create: async (requirementId, checklistItemData) => {
    const response = await api.post(
      `/api/v1/requirements/${requirementId}/checklist`,
      checklistItemData
    );
    return response.data;
  },

  update: async (checklistItemId, checklistItemData) => {
    const response = await api.put(
      `/api/v1/requirements/checklist/${checklistItemId}`,
      checklistItemData
    );
    return response.data;
  },

  delete: async (checklistItemId) => {
    await api.delete(`/api/v1/requirements/checklist/${checklistItemId}`);
  },
};

