import { useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    rollNo: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.age || !formData.rollNo) {
      alert("Please fill all fields");
      return;
    }

    setStudents([...students, formData]);

    // clear form
    setFormData({
      name: "",
      email: "",
      age: "",
      rollNo: ""
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="rollNo"
          placeholder="Enter Roll No"
          value={formData.rollNo}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add Student</button>
      </form>

      <hr />

      <h2>Student List</h2>
 
      <ul>
        {students.map((s, index) => (
          <li key={index}>
            <p><strong>Name:</strong> {s.name}</p>
            <p><strong>Email:</strong> {s.email}</p>
            <p><strong>Age:</strong> {s.age}</p>
            <p><strong>Roll No:</strong> {s.rollNo}</p>
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default form;
