import React, { useState, useEffect } from "react";
import AppointmentForm from "./AppointmentForm";

function App() {
  const [appointments, setAppointments] = useState([]);

  // Fetch all appointments from backend
  const fetchAppointments = async () => {
    try {
      const res = await fetch("http://localhost:5000/appointments");
      const data = await res.json();
      setAppointments(data);
    } catch (error) {
      console.error("❌ Error fetching appointments:", error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🚑 Medical Appointment Scheduler</h1>
      <AppointmentForm fetchAppointments={fetchAppointments} />
      
      <h2>All Booked Appointments</h2>
      {appointments.length === 0 ? (
        <p>No appointments yet.</p>
      ) : (
        <ul>
          {appointments.map((appt) => (
            <li key={appt._id}>
              {appt.patientName} with {appt.doctorName} on {new Date(appt.date).toLocaleDateString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
