import api from './client';

export const Auth = {
  register: (d) => api.post('/auth/register', d).then(r => r.data),
  login: (d) => api.post('/auth/login', d).then(r => r.data),
  logout: () => api.post('/auth/logout').then(r => r.data),
  me: () => api.get('/auth/me').then(r => r.data),
  forgot: (d) => api.post('/auth/forgot', d).then(r => r.data),
};

export const Dialysis = {
  list: (params) => api.get('/dialysis', { params }).then(r => r.data),
  create: (d) => api.post('/dialysis', d).then(r => r.data),
  update: (id, d) => api.put(`/dialysis/${id}`, d).then(r => r.data),
  remove: (id) => api.delete(`/dialysis/${id}`).then(r => r.data),
};

export const Medications = {
  list: () => api.get('/medications').then(r => r.data),
  create: (d) => api.post('/medications', d).then(r => r.data),
  update: (id, d) => api.put(`/medications/${id}`, d).then(r => r.data),
  remove: (id) => api.delete(`/medications/${id}`).then(r => r.data),
};

export const Reports = {
  weekly: () => api.get('/reports/weekly').then(r => r.data),
  monthly: () => api.get('/reports/monthly').then(r => r.data),
  dashboard: () => api.get('/reports/dashboard').then(r => r.data),
};

export const Profile = {
  get: () => api.get('/profile').then(r => r.data),
  update: (d) => api.put('/profile', d).then(r => r.data),
  uploadPhoto: (file) => {
    const fd = new FormData(); fd.append('photo', file);
    return api.post('/profile/photo', fd, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data);
  }
};

export const Water = {
  list: () => api.get('/water').then(r => r.data),
  add: (amount) => api.post('/water', { amount }).then(r => r.data),
};

export const Mood = {
  list: () => api.get('/mood').then(r => r.data),
  add: (d) => api.post('/mood', d).then(r => r.data),
};
