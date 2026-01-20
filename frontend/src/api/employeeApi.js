import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

export const getEmployees = (params) =>
    API.get("/employees", { params });

export const getEmployee = (id) =>
    API.get(`/employees/${id}`);

export const getLifecycle = (id) =>
    API.get(`/employees/${id}/lifecycle`);

export const addLifecycle = (id, payload) =>
    API.post(`/employees/${id}/lifecycle`, payload);
