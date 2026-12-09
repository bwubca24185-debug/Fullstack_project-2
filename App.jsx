import { useCallback, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import DoctorsPage from "./pages/DoctorsPage";
import DoctorBookingPage from "./pages/DoctorBookingPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import {
  cancelAppointment,
  createAppointment,
  fetchAppointments,
  fetchDoctors,
} from "./services/doctorApi";
import "./styles/app.css";

export default function App() {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState("");

  const syncData = useCallback(async (initial = false) => {
    if (initial) setLoading(true);
    else setIsSyncing(true);

    try {
      const [docsData, aptsData] = await Promise.all([fetchDoctors(), fetchAppointments()]);
      setDoctors(docsData);
      setAppointments(aptsData);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    syncData(true);
    const interval = setInterval(() => {
      syncData(false);
    }, 15000);
    return () => clearInterval(interval);
  }, [syncData]);

  const handleBookAppointment = async (payload) => {
    const { appointment, doctor } = await createAppointment(payload);
    setAppointments((prev) => [appointment, ...prev]);
    setDoctors((prev) => prev.map((d) => (d.id === doctor.id ? doctor : d)));
    return doctor;
  };

  const handleCancelAppointment = async (appointmentId) => {
    await cancelAppointment(appointmentId);
    await syncData(false);
  };

  return (
    <div className="app-shell">
      <Navbar
        appointmentCount={appointments.length}
        onRefresh={() => syncData(false)}
        isSyncing={isSyncing}
      />

      <main className="main-container">
        <Routes>
          <Route path="/" element={<DoctorsPage doctors={doctors} loading={loading} error={error} />} />
          <Route
            path="/doctor/:id"
            element={<DoctorBookingPage onBookAppointment={handleBookAppointment} />}
          />
          <Route
            path="/appointments"
            element={
              <AppointmentsPage
                appointments={appointments}
                onCancelAppointment={handleCancelAppointment}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}