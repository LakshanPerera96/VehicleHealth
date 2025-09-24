const express = require('express');
const { body } = require('express-validator');
const {
  getAllMonthlyReports,
  getMonthlyReportById,
  createMonthlyReport,
  updateMonthlyReport,
  deleteMonthlyReport,
  getMonthlyReportsByVehicle,
  getMonthlyReportStats
} = require('../controllers/monthlyReportController');

const router = express.Router();

// Validation middleware
const monthlyReportValidation = [
  body('vehicleId').notEmpty().withMessage('Vehicle ID is required'),
  body('driverId').isMongoId().withMessage('Valid driver ID is required'),
  body('odometerReading').optional().isNumeric().withMessage('Odometer reading must be a number'),
  body('issues').optional().notEmpty().withMessage('Issues cannot be empty'),
  body('actionsTaken').optional().notEmpty().withMessage('Actions taken cannot be empty'),
  body('serviceProvider').optional().notEmpty().withMessage('Service provider cannot be empty'),
  body('totalCost').optional().isNumeric().withMessage('Total cost must be a number'),
  body('completedBy').notEmpty().withMessage('Completed by is required')
];

// Routes
router.get('/', getAllMonthlyReports);
router.get('/stats', getMonthlyReportStats);
router.get('/vehicle/:vehicleId', getMonthlyReportsByVehicle);
router.get('/:id', getMonthlyReportById);
router.post('/', monthlyReportValidation, createMonthlyReport);
router.put('/:id', monthlyReportValidation, updateMonthlyReport);
router.delete('/:id', deleteMonthlyReport);

module.exports = router;