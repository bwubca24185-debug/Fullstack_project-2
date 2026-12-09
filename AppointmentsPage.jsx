import { Link } from "react-router-dom";

export default function AppointmentsPage({ appointments, onCancelAppointment }) {
  return (
    <section>
      <div className="section-header">
        <h2>Booked Appointments</h2>
        <Link to="/" className="secondary-btn">+ Book Another</Link>
      </div>

      {appointments.length === 0 ? (
        <div className="empty-state">
          <p>No appointments booked yet.</p>
          <Link to="/" className="primary-btn">Browse Doctors</Link>
        </div>
      ) : (
        <div className="appointment-list">
          {appointments.map((apt) => (
            <div key={apt.id} className="appointment-card">
              <div>
                <h3>{apt.doctorName} <span className="tag">{apt.specialty}</span></h3>
                <p><strong>Time:</strong> {apt.time} • <strong>Hospital:</strong> {apt.hospital}</p>
                <p><strong>Patient:</strong> {apt.patientName} ({apt.patientPhone})</p>
                <p className="muted">Reason: {apt.reason} • Booked at {apt.createdAt}</p>
              </div>
              <div className="apt-actions">
                <span className="status-pill">{apt.status}</span>
                <button type="button" className="danger-btn" onClick={() => onCancelAppointment(apt.id)}>
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}