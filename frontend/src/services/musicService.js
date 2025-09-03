import api from './api';

export const musicService = {
  async getTop5() {
    const response = await api.get('/musics/top5');
    return response.data.data;
  },

  async getOthers(page = 1, perPage = 10) {
    const response = await api.get(`/musics/others?page=${page}&per_page=${perPage}`);
    return response.data.data;
  },

  async getPending() {
    const response = await api.get('/musics/pending');
    return response.data.data;
  },

  async suggest(musicData) {
    const response = await api.post('/musics', musicData);
    return response.data.data;
  },

  async getMusic(id) {
    const response = await api.get(`/musics/${id}`);
    return response.data.data;
  },

  async updateMusic(id, musicData) {
    const response = await api.put(`/musics/${id}`, musicData);
    return response.data.data;
  },

  async deleteMusic(id) {
    const response = await api.delete(`/musics/${id}`);
    return response.data;
  },

  async approveMusic(id) {
    const response = await api.post(`/musics/${id}/approve`);
    return response.data.data;
  },

  async rejectMusic(id) {
    const response = await api.post(`/musics/${id}/reject`);
    return response.data;
  },
}; 