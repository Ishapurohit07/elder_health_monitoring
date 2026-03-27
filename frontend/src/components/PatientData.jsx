import { useState } from "react";
import API from "../api";

function PatientData() {
  const [data, setData] = useState([]);
  const [id, setId] = useState("");

  const fetchData = async () => {
    const res = await API.get(`/api/patient/${id}`);
    setData(res.data);
  };

  return (
    <div className="neu p-5 mt-5">
      <h2 className="text-primary mb-3">Patient Data</h2>

      <input
        placeholder="Enter Patient ID"
        className="neu-inset w-full p-2 mb-2"
        onChange={(e) => setId(e.target.value)}
      />

      <button
        className="bg-primary text-white px-4 py-2 mb-3"
        onClick={fetchData}
      >
        Fetch Data
      </button>

      {data.map((d, i) => (
        <div key={i} className="neu-inset p-2 mb-2">
          ❤️ {d.heartRate} | 🫁 {d.oxygen} | BP {d.systolic}/{d.diastolic}
        </div>
      ))}
    </div>
  );
}

export default PatientData;