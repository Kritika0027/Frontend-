import api from './axios';

export const authAPI = {
  register: async (userData) => {
    console.log('Registering user:', { ...userData, password: '***' });
    const response = await api.post('/api/v1/auth/register', userData);
    console.log('Registration successful:', response.data);
    return response.data;
  },

  login: async (username, password) => {
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);
    
    const response = await api.post('/api/v1/auth/token', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return response.data;
  },
};

