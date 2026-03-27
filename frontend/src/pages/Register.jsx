import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "child"
  });

  const handleSubmit = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered Successfully");
      navigate("/");
    } catch {
      alert("Error");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="neu p-8 w-80 text-center">
        <h2 className="text-2xl text-primary mb-4">Register</h2>

        <input className="neu-inset w-full p-2 mb-2" placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input className="neu-inset w-full p-2 mb-2" placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <input type="password" className="neu-inset w-full p-2 mb-2" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <select className="neu-inset w-full p-2 mb-3"
          onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="care_manager">Care Manager</option>
          <option value="parent">Parent</option>
          <option value="child">Child</option>
        </select>

        <button className="bg-primary text-white px-4 py-2 rounded"
          onClick={handleSubmit}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;