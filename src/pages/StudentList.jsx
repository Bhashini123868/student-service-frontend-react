import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent, searchStudent } from "../services/StudentService";
import StudentForm from "./StudentForm";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchId, setSearchId] = useState("");

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    fetchStudents();
  };

  const handleSuccess = () => {
    fetchStudents();
    setSelectedStudent(null);
  };

  const handleSearch = async () => {
    if (searchId) {
      const res = await searchStudent(searchId);
      setStudents([res.data]); // එක result එකක් පමණක්
    } else {
      fetchStudents();
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      <h2>Student Management</h2>
      <StudentForm selectedStudent={selectedStudent} onSuccess={handleSuccess} />

      {/* Search */}
      <div style={{ marginTop: "20px" }}>
        <input
          type="number"
          placeholder="Search by ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={fetchStudents}>Reset</button>
      </div>

      {/* Table */}
      <table border="1" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Address</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.address}</td>
              <td>{s.age}</td>
              <td>{s.gender}</td>
              <td>
                <button onClick={() => setSelectedStudent(s)}>Edit</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
