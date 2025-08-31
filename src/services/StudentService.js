import axios from "axios";

const API_URL = "http://localhost:8081/student";

// Get all students
export const getStudents = () => axios.get(`${API_URL}/get-all`);

// Add new student
export const addStudent = (student) => axios.post(`${API_URL}/add-student`, student);

// Update student
export const updateStudent = (student) => axios.put(`${API_URL}/update`, student);

// Delete student
export const deleteStudent = (id) => axios.delete(`${API_URL}/delete/${id}`);

// Search student by id
export const searchStudent = (id) => axios.get(`${API_URL}/search-by-id/${id}`);
