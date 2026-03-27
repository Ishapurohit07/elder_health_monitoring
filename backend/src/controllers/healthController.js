import HealthData from "../models/HealthData.js";
import Alert from "../models/Alert.js";

export const addHealthData = async (req, res) => {
  const { patientId, heartRate, oxygen, systolic, diastolic } = req.body;

  const data = await HealthData.create({
    patientId,
    heartRate,
    oxygen,
    systolic,
    diastolic
  });

  // ALERT LOGIC
  if (heartRate < 50 || heartRate > 110) {
    await Alert.create({
      patientId,
      message: "Heart Rate Issue",
      level: "alert"
    });
  }

  if (oxygen < 92) {
    await Alert.create({
      patientId,
      message: "Critical Oxygen",
      level: "critical"
    });
  }

  if (systolic > 140 || diastolic > 90) {
    await Alert.create({
      patientId,
      message: "High BP",
      level: "warning"
    });
  }

  res.json(data);
};

export const getPatientData = async (req, res) => {
  const data = await HealthData.find({ patientId: req.params.id });
  res.json(data);
};

export const getAlerts = async (req, res) => {
  const alerts = await Alert.find();
  res.json(alerts);
};