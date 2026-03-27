function EmergencyButton() {
  const handleEmergency = () => {
    alert("🚨 Emergency Alert Sent to Care Manager!");
  };

  return (
    <div className="neu p-5 mb-4 text-center">
      <h2 className="text-primary mb-3">Emergency</h2>

      <button
        onClick={handleEmergency}
        className="bg-red-500 text-white px-6 py-3 rounded-lg"
      >
        🚨 Emergency Button
      </button>
    </div>
  );
}

export default EmergencyButton;