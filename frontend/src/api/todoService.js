import axios from "axios";

const API_URL = "http://localhost:8080/api/todos";

export const getTodos = async (completed) => {
  if (completed !== "") {
    return await axios.get(`${API_URL}?completed=${completed}`);
  }
  return await axios.get(API_URL);
};

export const createTodo = async (todo) => {
  return await axios.post(API_URL, todo);
};

export const updateTodo = async (id, todo) => {
  return await axios.put(`${API_URL}/${id}`, todo);
};

export const deleteTodo = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};
