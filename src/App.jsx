import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Gokul", room: "A101" },
    { id: 2, name: "Karthik", room: "A102" },
  ]);

  const [name, setName] = useState("");
  const [room, setRoom] = useState("");

  const addStudent = () => {
    if (name && room) {
      const newStudent = { id: students.length + 1, name, room };
      setStudents([...students, newStudent]);
      setName("");
      setRoom("");
    }
  };

  return (
    <div className="container">
      <h1>🏨 Hostel Management System</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Room No."
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      <h2>Student List</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Room</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.room}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
