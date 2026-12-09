import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL || "http://localhost:5000/api/students",
});

export const getStudents = async () => {
  const response = await api.get("/");
  return response.data;
};

export const addStudent = async (student) => {
  const response = await api.post("/", student);
  return response.data;
};

export const updateStudent = async (id, student) => {
  const response = await api.put(`/${id}`, student);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};
export const RegisterStudent=async (student)=>{
  const response=await axios.post('${API_URL}/register', student);
  return response.data;
}