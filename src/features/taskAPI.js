import axios from "axios";

const API = "http://localhost:5000/tasks";

export const fetchTasksAPI = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const createTaskAPI = async (task) => {
  const res = await axios.post(API, task);
  return res.data;
};

export const updateTaskAPI = async (task) => {
  const res = await axios.put(`${API}/${task.id}`, task);
  return res.data;
};

export const deleteTaskAPI = async (id) => {
  await axios.delete(`${API}/${id}`);
  return id;
};