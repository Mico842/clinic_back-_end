// routes/medicines.js
const express = require('express');
const router = express.Router();
const medicinesController = require('../controllers/medicines');

router.post('/createMedicine', medicinesController.createMedicine);
router.get('/getAllMedicines', medicinesController.getAllMedicines);
router.get('/getMedicineById/:id', medicinesController.getMedicineById);
router.put('/updateMedicine/:id', medicinesController.updateMedicine);
router.delete('/deleteMedicine/:id', medicinesController.deleteMedicine);
router.get('/stats/count', medicinesController.countMedicines);
router.get('/stats/total', medicinesController.totalMedicineQuantity);

module.exports = router;
