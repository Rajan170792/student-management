import React from "react";

function StudentTable({ data }) {
  return (
    <table border="1" style={{ marginTop: "20px", width: "100%" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Course</th>
        </tr>
      </thead>
      <tbody>
        {data.map((s, index) => (
          <tr key={index}>
            <td>{s.name}</td>
            <td>{s.age}</td>
            <td>{s.course}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;
