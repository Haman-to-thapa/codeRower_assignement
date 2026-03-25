import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080/api/configurations',
});

export const getConfiguration = (id) => API.get(`/${id}`);
export const updateRemark = (id, data) => API.put(`/${id}`, data);

export default API;
