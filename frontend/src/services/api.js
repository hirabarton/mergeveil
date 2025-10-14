import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || (
  process.env.NODE_ENV === 'production' 
    ? '/api'  // Same domain in production 
    : 'http://localhost:8004'  // Local development
);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Upload multiple files
  uploadFiles: async (files) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });

    const response = await api.post('/upload-files', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Analyze columns for mapping suggestions
  analyzeColumns: async (fileIds) => {
    const response = await api.post('/analyze-columns', { file_ids: fileIds });
    return response.data;
  },

  // Perform data join
  joinData: async (joinRequest) => {
    const response = await api.post('/join-data', joinRequest);
    return response.data;
  },

  // Download merged file
  downloadFile: async (outputId) => {
    const response = await api.get(`/download/${outputId}`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Save mapping template
  saveTemplate: async (template) => {
    const response = await api.post('/save-template', template);
    return response.data;
  },

  // Get saved templates
  getTemplates: async () => {
    const response = await api.get('/templates');
    return response.data;
  },

  // Health check
  healthCheck: async () => {
    const response = await api.get('/');
    return response.data;
  },
};

export default apiService;