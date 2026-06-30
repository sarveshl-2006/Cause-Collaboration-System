import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const fetchTasks = async () => {
  const response = await axios.get(`${API_BASE_URL}/tasks`);
  return response.data;
};

export const postTask = async (task) => {
  const response = await axios.post(`${API_BASE_URL}/tasks`, task);
  return response.data;
};

export const applyToTask = async (id, username) => {
  const response = await axios.post(`${API_BASE_URL}/apply/${id}?username=${username}`);
  return response.data;
};

export const fetchContributions = async (username) => {
  const response = await axios.get(`${API_BASE_URL}/contributions?username=${username}`);
  return response.data;
};