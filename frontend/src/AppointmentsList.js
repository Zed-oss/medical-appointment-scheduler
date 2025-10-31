import React, { useEffect, useState } from "react";

function AppointmentsList() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/appointments")
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((err) => console.error("❌ Error fetching:", err));
  }, []);

  return (
    React.createElement("div", null,
      React.createElement("h2", null, "📅 Appointments"),
      React.createElement("ul", null,
        appointments.map(function(a) {
          return React.createElement(
            "li",
            { key: a._id },
            a.patientName + " with " + a.doctorName + " on " + new Date(a.date).toDateString()
          );
        })
      )
    )
  );
}

export default AppointmentsList;
