import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function StudentList() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    // Temporary mock data
    setStudents([
      { id: 1, name: "John", email: "john@gmail.com" },
      { id: 2, name: "Priya", email: "priya@gmail.com" },
    ]);
  }, []);

  return (
    <div>
      <h2>Students</h2>
      <table border="1" cellPadding="10" style={{ width: "60%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>
                <Link to={`/edit/${s.id}`}>Edit</Link>
                &nbsp;|&nbsp;
                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
