import axios from "axios";

const BASE = "https://employee-react.onrender.com/emp";

export const loginUser = (data) =>
  axios.post(`${BASE}/login`, data);

export const registerUser = (data) =>
  axios.post(`${BASE}/register`, data);

export const getDepartments = () =>
  axios.get(`${BASE}/departments`, {
    headers: { Authorization: localStorage.getItem("token") },
  });

export const addDepartment = (data) =>
  axios.post(`${BASE}/add-department`, data, {
    headers: { Authorization: localStorage.getItem("token") },
  });

export const getOneDepartment = (id) =>
  axios.get(`${BASE}/department/${id}`, {
    headers: { Authorization: localStorage.getItem("token") },
  });

export const deleteDepartment = (id) =>
  axios.delete(`${BASE}/delete-department/${id}`, {
    headers: { Authorization: localStorage.getItem("token") },
  });
