import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchDoctorById } from "../services/doctorApi";

export default function DoctorBookingPage({ onBookAppointment }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSlotId, setSelectedSlotId] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchDoctorById(id)
      .then((data) => {
        if (!active) return;
        setDoctor(data);
        const firstFree = data.slots.find((s) => !s.booked);
        setSelectedSlotId(firstFree ? firstFree.id : "");
        setError("");
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSlotId || !patientName.trim() || !patientPhone.trim()) return;

    setSubmitting(true);
    setError("");
    try {
      const updatedDoctor = await onBookAppointment({
        doctorId: doctor.id,
        slotId: selectedSlotId,
        patientName: patientName.trim(),
        patientPhone: patientPhone.trim(),
        reason: reason.trim() || "General Consultation",
      });
      setDoctor(updatedDoctor);
      navigate("/appointments");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="status-msg">Checking live availability...</p>;
  if (error && !doctor) return <p className="status-msg error-text">{error}</p>;

  return (
    <section className="booking-layout">
      <div className="detail-card">
        <Link to="/" className="back-link">← Back to Doctors</Link>
        <div className="detail-header">
          <img src={doctor.image} alt={doctor.name} className="detail-avatar" />
          <div>
            <h2>{doctor.name}</h2>
            <p className="specialty">{doctor.specialty} • {doctor.experience}</p>
            <p className="hospital">{doctor.hospital} • Fee: ₹{doctor.fee}</p>
          </div>
        </div>
        <p className="bio">{doctor.bio}</p>

        <h3>Today&apos;s Slot Availability</h3>
        <div className="slot-grid">
          {doctor.slots.map((slot) => {
            const isSelected = selectedSlotId === slot.id && !slot.booked;
            const slotDynamicStyle = {
              borderColor: slot.booked ? "#fca5a5" : isSelected ? "#0f766e" : "#cbd5e1",
              backgroundColor: slot.booked ? "#fef2f2" : isSelected ? "#0f766e" : "#ffffff",
              color: slot.booked ? "#991b1b" : isSelected ? "#ffffff" : "#0f172a",
              cursor: slot.booked ? "not-allowed" : "pointer",
            };

            return (
              <button
                key={slot.id}
                type="button"
                disabled={slot.booked}
                style={slotDynamicStyle}
                className="slot-btn"
                onClick={() => setSelectedSlotId(slot.id)}
              >
                <span>{slot.time}</span>
                <small>{slot.booked ? "Booked" : "Available"}</small>
              </button>
            );
          })}
        </div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <h3>Confirm Appointment</h3>
        {error && <p className="error-text">{error}</p>}

        <label>
          Patient Full Name *
          <input
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="e.g., Subham Roy"
          />
        </label>

        <label>
          Phone Number *
          <input
            type="tel"
            required
            value={patientPhone}
            onChange={(e) => setPatientPhone(e.target.value)}
            placeholder="e.g., 9830011223"
          />
        </label>

        <label>
          Reason for Visit
          <textarea
            rows="3"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Symptoms or checkup note..."
          />
        </label>

        <button type="submit" className="primary-btn full-width" disabled={!selectedSlotId || submitting}>
          {submitting ? "Booking Slot..." : "Confirm Appointment"}
        </button>
      </form>
    </section>
  );
}