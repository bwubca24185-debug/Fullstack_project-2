import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  const availableCount = doctor.slots.filter((slot) => !slot.booked).length;

  const availabilityStyle = {
    color: availableCount > 0 ? "#15803d" : "#b91c1c",
    backgroundColor: availableCount > 0 ? "#dcfce7" : "#fee2e2",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "0.82rem",
    fontWeight: 600,
  };

  return (
    <article className="doctor-card">
      <img src={doctor.image} alt={doctor.name} className="doctor-avatar" />
      <div className="doctor-body">
        <div className="doctor-top">
          <div>
            <h3>{doctor.name}</h3>
            <p className="specialty">{doctor.specialty} • {doctor.experience}</p>
          </div>
          <span style={availabilityStyle}>
            {availableCount > 0 ? `${availableCount} slots open` : "Full today"}
          </span>
        </div>

        <p className="hospital">{doctor.hospital}</p>
        <p className="bio">{doctor.bio}</p>

        <div className="doctor-footer">
          <strong>Consultation Fee: ₹{doctor.fee}</strong>
          <Link to={`/doctor/${doctor.id}`} className="primary-btn">
            Check Availability & Book
          </Link>
        </div>
      </div>
    </article>
  );
}