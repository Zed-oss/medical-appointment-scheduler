const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');

// Import controller functions
const {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  cancelAppointment,
  deleteAppointment
} = require('../controllers/appointmentController');

// All routes require authentication
router.post('/', authenticate, createAppointment);
router.get('/', authenticate, getAppointments);
router.get('/:id', authenticate, getAppointmentById);
router.put('/:id', authenticate, updateAppointment);
router.delete('/:id', authenticate, cancelAppointment);

module.exports = router;