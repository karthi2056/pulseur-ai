
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/students`;

// GET ALL STUDENTS
export const getStudents = async () => {
    const response = await axios.get(API_URL, {
        withCredentials: true
    });
    return response.data;
};

// ADD STUDENT
export const addStudent = async (student) => {
    const response = await axios.post(API_URL, student, {
        withCredentials: true
    });
    return response.data;
};

// REGISTER STUDENT
export const registerStudent = async (student) => {
    const response = await axios.post(`${API_URL}/register`, student, {
        withCredentials: true
    });
    return response.data;
};

// LOGIN STUDENT
export const loginStudent = async (data) => {
    const response = await axios.post(`${API_URL}/login`, data, {
        withCredentials: true
    });
    return response.data;
};

// GET PROFILE
export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`, {
        withCredentials: true
    });
    return response.data;
};

// UPDATE STUDENT
export const updateStudent = async (id, student) => {
    const response = await axios.put(`${API_URL}/${id}`, student, {
        withCredentials: true
    });
    return response.data;
};

// DELETE STUDENT
export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, {
        withCredentials: true
    });
    return response.data;
};
