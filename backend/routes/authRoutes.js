const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/add-contact', authController.addContact);
router.get('/contacts/:user_id', authController.getContacts);
router.post('/trigger-emergency', authController.triggerEmergency);
router.post('/send-emergency-sms', authController.sendEmergencySMS);
router.get('/logs/:user_id', authController.getLogs);
router.post('/ai-advice', authController.getAIAdvice);
router.get('/public-event/:eventId', authController.getEventDetails); // NEW

module.exports = router;