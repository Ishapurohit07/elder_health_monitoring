import AddHealthData from "./AddHealthData";
import Alerts from "./Alerts";
import EmergencyButton from "./EmergencyButton";
import decodeToken from "../utils/decodeToken";
import PatientData from "./PatientData";

// Add below all roles
<PatientData />

function Dashboard() {
  const user = decodeToken();

  return (
    <div>
      <h1 className="text-3xl text-primary mb-5">Dashboard</h1>

      {/* CARE MANAGER */}
      {user?.role === "care_manager" && (
        <AddHealthData />
      )}

      {/* PARENT */}
      {user?.role === "parent" && (
        <>
          <EmergencyButton />
          <Alerts />
        </>
      )}

      {/* CHILD */}
      {user?.role === "child" && (
        <Alerts />
      )}
    </div>
  );
}

export default Dashboard;