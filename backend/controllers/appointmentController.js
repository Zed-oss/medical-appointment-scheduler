const Appointment = require('../models/Appointment');

// Create Appointment (with authentication and triage)
const createAppointment = async (req, res) => {
  try {
    const {
      patientName,
      patientEmail,
      patientPhone,
      doctorId,
      doctorName,
      specialization,
      appointmentDate,
      appointmentTime,
      symptoms,
      triageLevel,
      triagePriority,
      triageRecommendation,
      notes,
      reasonForVisit
    } = req.body;

    // Validation
    if (!patientName || !patientEmail || !patientPhone || !doctorName || !appointmentDate || !appointmentTime || !symptoms) {
      return res.status(400).json({
        success: false,
        message: '❌ Please provide all required fields'
      });
    }

    // Create appointment
    const appointment = new Appointment({
      patientId: req.userId || req.body.patientId, // From auth middleware or request body
      patientName,
      patientEmail,
      patientPhone,
      doctorId,
      doctorName,
      specialization,
      appointmentDate,
      appointmentTime,
      symptoms,
      triageLevel: triageLevel || 'routine',
      triagePriority: triagePriority || 3,
      triageRecommendation,
      notes,
      reasonForVisit,
      status: 'pending'
    });

    const savedAppointment = await appointment.save();

    res.status(201).json({
      success: true,
      message: `✅ Appointment booked for ${patientName} with ${doctorName} on ${appointmentDate} at ${appointmentTime}`,
      appointment: savedAppointment
    });
  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({
      success: false,
      message: '❌ Error booking appointment',
      error: error.message
    });
  }
};

// Get All Appointments
const getAppointments = async (req, res) => {
  try {
    let query = {};

    // If user is authenticated, filter by their role
    if (req.user) {
      if (req.user.role === 'patient') {
        query.patientId = req.user._id;
      } else if (req.user.role === 'doctor') {
        query.doctorId = req.user._id;
      }
      // Admin can see all appointments (no filter)
    }

    const appointments = await Appointment.find(query)
      .sort({ appointmentDate: 1, appointmentTime: 1 })
      .populate('patientId', 'name email phone')
      .popula