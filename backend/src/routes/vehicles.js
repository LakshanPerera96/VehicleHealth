const express = require('express');
const { body } = require('express-validator');
const {
  getAllVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle,
  getVehicleStats
} = require('../controllers/vehicleController');

const router = express.Router();

// Validation middleware
const vehicleValidation = [
  body('vehicleId').notEmpty().withMessage('Vehicle ID is required'),
  body('model').notEmpty().withMessage('Model is required'),
  body('year').isNumeric().withMessage('Year must be a number'),
  body('capacity').isNumeric().withMessage('Capacity must be a number'),
  body('licensePlate').notEmpty().withMessage('License plate is required'),
  body('status').isIn(['active', 'inactive', 'maintenance']).withMessage('Invalid status')
];

// Routes
router.get('/', getAllVehicles);
router.get('/stats', getVehicleStats);
router.get('/:id', getVehicleById);
router.post('/', vehicleValidation, createVehicle);
router.put('/:id', vehicleValidation, updateVehicle);
router.delete('/:id', deleteVehicle);

module.exports = router;
