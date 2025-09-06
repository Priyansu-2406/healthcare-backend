import { Router } from 'express';
import { body, param } from 'express-validator';
import { auth } from '../middleware/auth.js';
import { createMapping, getMappings, getDoctorsForPatient, deleteMapping } from '../controllers/mapping.controller.js';

const router = Router();

// POST /api/mappings - assign doctor to patient
router.post('/', auth, [
  body('patientId').isMongoId(),
  body('doctorId').isMongoId()
], createMapping);

// GET /api/mappings - all mappings
router.get('/', auth, getMappings);

// GET /api/mappings/:patient_id - doctors assigned to specific patient
router.get('/:patient_id', auth, [ param('patient_id').isMongoId() ], getDoctorsForPatient);

// DELETE /api/mappings/:id - remove a doctor from a patient
router.delete('/:id', auth, [ param('id').isMongoId() ], deleteMapping);

export default router;
