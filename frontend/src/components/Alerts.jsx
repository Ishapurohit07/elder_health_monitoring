import { useEffect, useState } from "react";
import API from "../api";

function Alerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      const res = await API.get("/api/alerts");
      setAlerts(res.data);
    };
    fetchAlerts();
  }, []);

  return (
    <div className="neu p-5">
      <h2 className="text-primary mb-3">Alerts</h2>

      {alerts.map((a, i) => (
        <div key={i} className="neu-inset p-2 mb-2">
          {a.message} ({a.level})
        </div>
      ))}
    </div>
  );
}

export default Alerts;