import api from './axios';

export const uploadsAPI = {
  uploadDocument: async (file, projectName, businessOwner) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('project_name', projectName);
    formData.append('business_owner', businessOwner);

    const response = await api.post('/api/v1/upload/document', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  uploadImage: async (file, projectName, businessOwner) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('project_name', projectName);
    formData.append('business_owner', businessOwner);

    const response = await api.post('/api/v1/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

