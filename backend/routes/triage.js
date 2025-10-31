const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');

// AI Triage Assessment Algorithm (Rule-based)
const assessTriage = (symptoms) => {
  const symptomsLower = symptoms.toLowerCase();

  // Emergency keywords
  const emergencyKeywords = [
    'chest pain', 'heart attack', 'stroke', 'difficulty breathing',
    'severe bleeding', 'unconscious', 'seizure', 'cannot breathe',
    'severe head injury', 'poisoning', 'choking', 'severe burns',
    'suicide', 'overdose', 'loss of consciousness'
  ];

  // Urgent keywords
  const urgentKeywords = [
    'high fever', 'severe pain', 'broken bone', 'deep cut',
    'vomiting blood', 'severe headache', 'dehydration',
    'infection', 'severe allergic reaction', 'eye injury',
    'moderate bleeding', 'dizziness', 'fainting'
  ];

  // Check for emergency
  for (const keyword of emergencyKeywords) {
    if (symptomsLower.includes(keyword)) {
      return {
        triageLevel: 'emergency',
        priority: 1,
        recommendation: '🚨 EMERGENCY: Seek immediate medical attention. Call 911 or go to the nearest emergency room immediately.',
        estimatedWaitTime: 'Immediate',
        suggestedAction: 'Go to Emergency Room',
        color: 'red'
      };
    }
  }

  // Check for urgent
  for (const keyword of urgentKeywords) {
    if (symptomsLower.includes(keyword)) {
      return {
        triageLevel: 'urgent',
        priority: 2,
        recommendation: '⚠️ URGENT: Schedule an appointment within 24-48 hours. If symptoms worsen, seek emergency care.',
        estimatedWaitTime: '1-2 days',
        suggestedAction: 'Book Urgent Appointment',
        color: 'orange'
      };
    }
  }

  // Default to routine
  return {
    triageLevel: 'routine',
    priority: 3,
    recommendation: '✅ ROUTINE: Schedule a regular appointment at your convenience. Monitor symptoms and contact doctor if they worsen.',
    estimatedWaitTime: '3-7 days',
    suggestedAction: 'Book Regular Appointment',
    color: 'green'
  };
};

// @route   POST /triage/assess
// @desc    Get AI triage assessment (authenticated users)
// @access  Private
router.post('/assess', authenticate, async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms || symptoms.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide symptoms for assessment'
      });
    }

    // Get triage assessment
    const assessment = assessTriage(symptoms);

    res.json({
      success: true,
      assessment: {
        ...assessment,
        symptoms: symptoms,
        assessedAt: new Date(),
        assessedBy: req.user.name
      }
    });
  } catch (error) {
    console.error('Triage assessment error:', error);
    res.status(500).json({
      success: false,
      error: 'Error processing triage assessment'
    });
  }
});

// @route   POST /triage/quick-check
// @desc    Quick symptom checker (no authentication required)
// @access  Public
router.post('/quick-check', async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms || symptoms.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide symptoms for assessment'
      });
    }

    const assessment = assessTriage(symptoms);

    res.json({
      success: true,
      assessment: {
        ...assessment,
        symptoms: symptoms,
        note: 'This is a preliminary assessment. Please consult a healthcare professional for accurate diagnosis.',
        disclaimer: 'This tool does not replace professional medical advice.'
      }
    });
  } catch (error) {
    console.error('Quick check error:', error);
    res.status(500).json({
      success: false,
      error: 'Error processing symptom check'
    });
  }
});

module.exports = router;