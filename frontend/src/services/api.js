import axios from 'axios';
import localApi from './localApi';

// By default Mergeveil runs entirely in the browser, which is what the GitHub
// Pages build uses. Set REACT_APP_API_URL to talk to the FastAPI backend
// instead (see backend/ for the server implementation).
const REMOTE_URL = (process.env.REACT_APP_API_URL || '').trim();

function createRemoteService(baseURL) {
  const client = axios.create({
    baseURL,
    headers: { 'Content-Type': 'application/json' },
  });

  return {
    uploadFiles: async (files) => {
      const formData = new FormData();
      files.forEach((file) => formData.append('files', file));
      const response = await client.post('/upload-files', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    },

    analyzeColumns: async (fileIds) => {
      const response = await client.post('/analyze-columns', { file_ids: fileIds });
      return response.data;
    },

    joinData: async (joinRequest) => {
      const response = await client.post('/join-data', joinRequest);
      return response.data;
    },

    downloadFile: async (outputId, format) => {
      // The Python service returns Excel; the browser engine also honours CSV.
      const response = await client.get(`/download/${outputId}`, {
        params: format ? { format } : undefined,
        responseType: 'blob',
      });
      return response.data;
    },

    saveTemplate: async (template) => {
      const response = await client.post('/save-template', template);
      return response.data;
    },

    getTemplates: async () => {
      const response = await client.get('/templates');
      return response.data;
    },

    healthCheck: async () => {
      const response = await client.get('/');
      return response.data;
    },
  };
}

const apiService = REMOTE_URL ? createRemoteService(REMOTE_URL) : localApi;

export default apiService;
