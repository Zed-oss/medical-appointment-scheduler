import React, { useState } from "react";
import styles from "./AppointmentForm.module.css";


function AppointmentForm({ fetchAppointments }) {
  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [date, setDate] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!patientName || !doctorName || !date) {
      setResponse("❌ Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patientName, doctorName, date }),
      });

      const data = await res.json();
      setResponse(data.message);

      // Refresh appointments in App.js
      if (fetchAppointments) {
        fetchAppointments();
      }

      // Clear form after booking
      setPatientName("");
      setDoctorName("");
      setDate("");

    } catch (error) {
      setResponse("❌ Error booking appointment");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="text"
          placeholder="Doctor Name"
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
          required
        />
        <br /><br />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <br /><br />
        <button type="submit">Book Appointment</button>
      </form>
      {response && <p>{response}</p>}
    </div>
  );
}

export default AppointmentForm;
