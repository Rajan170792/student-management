import React, { useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

function Students() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Management</h2>
      <StudentForm onAdd={addStudent} />
      <StudentTable data={students} />
    </div>
  );
}

export default Students;
