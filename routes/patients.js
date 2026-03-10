// routes/patientRoutes.js
const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patients');

// ✅ CRUD routes
router.post('/create', patientController.createpatients);
router.get('/count', patientController.countpatients);
router.get('/Allpatients', patientController.getAllpatients);
router.get('/:id', patientController.getpatientsById);
router.put('/:id', patientController.updatepatients);
router.delete('/:id', patientController.deletepatients);

// ✅ Decision routes
router.patch('/:id/approve', patientController.approvePatient);
router.patch('/:id/reject', patientController.rejectPatient);

module.exports = router;
