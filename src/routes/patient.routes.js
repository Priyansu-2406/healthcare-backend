import { Router } from 'express';
import { body, param } from 'express-validator';
import { auth } from '../middleware/auth.js';
import { createPatient, getPatients, getPatientById, updatePatient, deletePatient } from '../controllers/patient.controller.js';

const router = Router();

// POST /api/patients - Authenticated only
router.post('/', auth, [
  body('name').isString().trim().notEmpty(),
  body('age').isInt({ min: 0 }),
  body('gender').isIn(['male','female','other']),
  body('address').optional().isString()
], createPatient);

// GET /api/patients - only patients created by the authenticated user
router.get('/', auth, getPatients);

// GET /api/patients/:id
router.get('/:id', auth, [
  param('id').isMongoId()
], getPatientById);

// PUT /api/patients/:id
router.put('/:id', auth, [
  param('id').isMongoId(),
  body('name').optional().isString().trim().notEmpty(),
  body('age').optional().isInt({ min: 0 }),
  body('gender').optional().isIn(['male','female','other']),
  body('address').optional().isString()
], updatePatient);

// DELETE /api/patients/:id
router.delete('/:id', auth, [
  param('id').isMongoId()
], deletePatient);

export default router;
