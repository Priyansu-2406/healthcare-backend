import { Router } from 'express';
import { body, param } from 'express-validator';
import { auth } from '../middleware/auth.js';
import { createDoctor, getDoctors, getDoctorById, updateDoctor, deleteDoctor } from '../controllers/doctor.controller.js';

const router = Router();

// POST /api/doctors - Authenticated only
router.post('/', auth, [
  body('name').isString().trim().notEmpty(),
  body('specialization').isString().trim().notEmpty(),
  body('phone').optional().isString()
], createDoctor);

// GET /api/doctors - Authenticated per security instruction
router.get('/', auth, getDoctors);

// GET /api/doctors/:id
router.get('/:id', auth, [ param('id').isMongoId() ], getDoctorById);

// PUT /api/doctors/:id
router.put('/:id', auth, [
  param('id').isMongoId(),
  body('name').optional().isString().trim().notEmpty(),
  body('specialization').optional().isString().trim().notEmpty(),
  body('phone').optional().isString()
], updateDoctor);

// DELETE /api/doctors/:id
router.delete('/:id', auth, [ param('id').isMongoId() ], deleteDoctor);

export default router;
