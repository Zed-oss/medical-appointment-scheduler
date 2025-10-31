const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const { authenticate, isAdmin } = require('../middleware/auth');

// @route   GET /doctors
// @desc    Get all doctors
// @access  Public
router.get('/', async (req, res) => {
  try {
    const doctors = await Doctor.find({ isAvailable: true })
      .sort({ rating: -1 })
      .select('-__v');

    res.json({
      success: true,
      count: doctors.length,
      doctors
    });
  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching doctors'
    });
  }
});

// @route   GET /doctors/:id
// @desc    Get single doctor by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        error: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      doctor
    });
  } catch (error) {
    console.error('Get doctor error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching doctor'
    });
  }
});

// @route   GET /doctors/specialization/:spec
// @desc    Get doctors by specialization
// @access  Public
router.get('/specialization/:spec', async (req, res) => {
  try {
    const specialization = req.params.spec;
    
    const doctors = await Doctor.find({
      specialization: new RegExp(specialization, 'i'),
      isAvailable: true
    }).sort({ rating: -1 });

    res.json({
      success: true,
      count: doctors.length,
      doctors
    });
  } catch (error) {
    console.error('Get doctors by specialization error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching doctors'
    });
  }
});

// @route   POST /doctors
// @desc    Create a new doctor (Admin only)
// @access  Private/Admin
router.post('/', authenticate, isAdmin, async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      specialization,
      qualification,
      experience,
      hospital,
      consultationFee,
      availability
    } = req.body;

    // Validation
    if (!name || !email || !specialization) {
      return res.status(400).json({
        success: false,
        error: 'Please provide name, email, and specialization'
      });
    }

    const doctor = new Doctor({
      name,
      email,
      phone,
      specialization,
      qualification,
      experience,
      hospital,
      consultationFee,
      availability
    });

    await doctor.save();

    res.status(201).json({
      success: true,
      message: 'Doctor created successfully',
      doctor
    });
  } catch (error) {
    console.error('Create doctor error:', error);
    res.status(500).json({
      success: false,
      error: 'Error creating doctor'
    });
  }
});

// @route   PUT /doctors/:id
// @desc    Update doctor (Admin only)
// @access  Private/Admin
router.put('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        error: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      message: 'Doctor updated successfully',
      doctor
    });
  } catch (error) {
    console.error('Update doctor error:', error);
    res.status(500).json({
      success: false,
      error: 'Error updating doctor'
    });
  }
});

// @route   DELETE /doctors/:id
// @desc    Delete doctor (Admin only)
// @access  Private/Admin
router.delete('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        error: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      message: 'Doctor deleted successfully'
    });
  } catch (error) {
    console.error('Delete doctor error:', error);
    res.status(500).json({
      success: false,
      error: 'Error deleting doctor'
    });
  }
});

// @route   GET /doctors/search/query
// @desc    Search doctors by name, specialization, or hospital
// @access  Public
router.get('/search/query', async (req, res) => {
  try {
    const { name, specialization, hospital } = req.query;
    let query = { isAvailable: true };

    if (name) {
      query.name = new RegExp(name, 'i');
    }
    if (specialization) {
      query.specialization = new RegExp(specialization, 'i');
    }
    if (hospital) {
      query.hospital = new RegExp(hospital, 'i');
    }

    const doctors = await Doctor.find(query).sort({ rating: -1 });

    res.json({
      success: true,
      count: doctors.length,
      doctors
    });
  } catch (error) {
    console.error('Search doctors error:', error);
    res.status(500).json({
      success: false,
      error: 'Error searching doctors'
    });
  }
});

module.exports = router;