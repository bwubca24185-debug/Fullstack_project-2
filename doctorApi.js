const INITIAL_DOCTORS = [
  {
    id: "doc-1",
    name: "Dr. Ananya Sen",
    specialty: "Cardiologist",
    experience: "11 years",
    hospital: "City Heart Care",
    fee: 800,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80",
    bio: "Specialist in preventive cardiology, hypertension, and non-invasive heart diagnostics.",
    slots: [
      { id: "s1", time: "10:00 AM", booked: false },
      { id: "s2", time: "11:30 AM", booked: true },
      { id: "s3", time: "04:00 PM", booked: false },
      { id: "s4", time: "05:30 PM", booked: false },
    ],
  },
  {
    id: "doc-2",
    name: "Dr. Rohan Chatterjee",
    specialty: "Dermatologist",
    experience: "8 years",
    hospital: "Skin & Wellness Clinic",
    fee: 600,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80",
    bio: "Focuses on clinical dermatology, allergy care, and evidence-based skin treatments.",
    slots: [
      { id: "s5", time: "09:30 AM", booked: false },
      { id: "s6", time: "01:00 PM", booked: false },
      { id: "s7", time: "03:30 PM", booked: true },
    ],
  },
  {
    id: "doc-3",
    name: "Dr. Meera Nair",
    specialty: "Neurologist",
    experience: "14 years",
    hospital: "Metro Neuro Institute",
    fee: 1000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964ac31?auto=format&fit=crop&w=400&q=80",
    bio: "Experienced in migraine management, stroke recovery, and neuromuscular disorders.",
    slots: [
      { id: "s8", time: "11:00 AM", booked: false },
      { id: "s9", time: "02:30 PM", booked: false },
      { id: "s10", time: "06:00 PM", booked: false },
    ],
  },
];

let doctorsDB = JSON.parse(JSON.stringify(INITIAL_DOCTORS));
let appointmentsDB = [];

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchDoctors() {
  await delay();
  return JSON.parse(JSON.stringify(doctorsDB));
}

export async function fetchDoctorById(doctorId) {
  await delay(300);
  const found = doctorsDB.find((d) => d.id === doctorId);
  if (!found) throw new Error("Doctor not found");
  return JSON.parse(JSON.stringify(found));
}

export async function fetchAppointments() {
  await delay(250);
  return JSON.parse(JSON.stringify(appointmentsDB));
}

export async function createAppointment({ doctorId, slotId, patientName, patientPhone, reason }) {
  await delay(500);
  const doctor = doctorsDB.find((d) => d.id === doctorId);
  if (!doctor) throw new Error("Doctor not found");

  const slot = doctor.slots.find((s) => s.id === slotId);
  if (!slot) throw new Error("Slot not found");
  if (slot.booked) throw new Error("This time slot was just booked by someone else.");

  slot.booked = true;

  const newAppointment = {
    id: `apt-${Date.now()}`,
    doctorId: doctor.id,
    doctorName: doctor.name,
    specialty: doctor.specialty,
    hospital: doctor.hospital,
    fee: doctor.fee,
    slotId: slot.id,
    time: slot.time,
    patientName,
    patientPhone,
    reason,
    status: "Confirmed",
    createdAt: new Date().toLocaleTimeString(),
  };

  appointmentsDB = [newAppointment, ...appointmentsDB];
  return {
    appointment: JSON.parse(JSON.stringify(newAppointment)),
    doctor: JSON.parse(JSON.stringify(doctor)),
  };
}

export async function cancelAppointment(appointmentId) {
  await delay(350);
  const apt = appointmentsDB.find((a) => a.id === appointmentId);
  if (!apt) return;

  const doctor = doctorsDB.find((d) => d.id === apt.doctorId);
  if (doctor) {
    const slot = doctor.slots.find((s) => s.id === apt.slotId);
    if (slot) slot.booked = false;
  }

  appointmentsDB = appointmentsDB.filter((a) => a.id !== appointmentId);
}