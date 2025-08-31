import React, { useState, useEffect } from "react";
import { addStudent, updateStudent } from "../services/StudentService";

const StudentForm = ({ selectedStudent, onSuccess }) => {
  const [student, setStudent] = useState({
    id: null,
    name: "",
    address: "",
    age: "",
    gender: ""
  });

  useEffect(() => {
    if (selectedStudent) {
      setStudent(selectedStudent);
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (student.id) {
      await updateStudent(student); // id එකත් object එකේ already තියෙනවා
    } else {
      await addStudent(student);
    }

    onSuccess();
    setStudent({ id: null, name: "", address: "", age: "", gender: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="address"
        placeholder="Address"
        value={student.address}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="age"
        placeholder="Age"
        value={student.age}
        onChange={handleChange}
        required
      />
      <select
        name="gender"
        value={student.gender}
        onChange={handleChange}
        required
      >
        <option value="">Select Gender</option>
        <option value="MALE">Male</option>
        <option value="FEMALE">Female</option>
      </select>
      <button type="submit">{student.id ? "Update" : "Add"} Student</button>
    </form>
  );
};

export default StudentForm;
