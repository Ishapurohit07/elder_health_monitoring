import { useState } from "react";
import API from "../api";

function AddHealthData() {
  const [form, setForm] = useState({
    patientId: "",
    heartRate: "",
    oxygen: "",
    systolic: "",
    diastolic: ""
  });

  const handleSubmit = async () => {
    try {
      await API.post("/api/health", form);
      alert("Data Added");
    } catch {
      alert("Error adding data");
    }
  };

  return (
    <div className="neu p-5">
      <h2 className="text-primary mb-3">Add Health Data</h2>

      {Object.keys(form).map((key) => (
        <input
          key={key}
          placeholder={key}
          className="neu-inset w-full p-2 mb-2"
          onChange={(e) =>
            setForm({ ...form, [key]: e.target.value })
          }
        />
      ))}

      <button className="bg-primary text-white px-4 py-2"
        onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}

export default AddHealthData;