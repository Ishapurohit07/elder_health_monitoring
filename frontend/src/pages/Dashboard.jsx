import Alerts from "./Alerts";
import AddHealthData from "./AddHealthData";

function Dashboard() {
  return (
    <div className="p-5">
      <h1 className="text-3xl text-primary mb-5">Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-5">
        <AddHealthData />
        <Alerts />
      </div>
    </div>
  );
}

export default Dashboard;