import { useState } from "react";
import DoctorCard from "../components/DoctorCard";

export default function DoctorsPage({ doctors, loading, error }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const specialties = ["All", ...new Set(doctors.map((d) => d.specialty))];

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSpecialty = selectedSpecialty === "All" || doc.specialty === selectedSpecialty;
    const query = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !query ||
      doc.name.toLowerCase().includes(query) ||
      doc.specialty.toLowerCase().includes(query) ||
      doc.hospital.toLowerCase().includes(query);
    return matchesSpecialty && matchesQuery;
  });

  if (loading) return <p className="status-msg">Loading doctors and real-time slot availability...</p>;
  if (error) return <p className="status-msg error-text">{error}</p>;

  return (
    <section>
      <div className="hero-banner">
        <h1>Find Specialists & Book Instant Appointments</h1>
        <p>Live slot availability updates automatically as appointments are confirmed.</p>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by doctor name, specialty, or hospital..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <div className="chip-group">
          {specialties.map((spec) => (
            <button
              key={spec}
              type="button"
              className={selectedSpecialty === spec ? "chip active" : "chip"}
              onClick={() => setSelectedSpecialty(spec)}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {filteredDoctors.length === 0 ? (
        <p className="status-msg">No matching doctors found.</p>
      ) : (
        <div className="doctor-grid">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      )}
    </section>
  );
}