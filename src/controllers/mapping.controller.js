import { validationResult } from 'express-validator';
import Mapping from '../models/Mapping.js';
import Patient from '../models/Patient.js';
import Doctor from '../models/Doctor.js';

export const createMapping = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { patientId, doctorId } = req.body;

    const patient = await Patient.findById(patientId);
    if (!patient) return res.status(404).json({ error: 'Patient not found' });
    // ensure only owner can map their patient
    if (String(patient.createdBy) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ error: 'Doctor not found' });

    const existing = await Mapping.findOne({ patient: patientId, doctor: doctorId });
    if (existing) return res.status(409).json({ error: 'Mapping already exists' });

    const m = await Mapping.create({ patient: patientId, doctor: doctorId });
    const populated = await m.populate('patient').populate('doctor');
    res.status(201).json(populated);
  } catch (err) { next(err); }
};

export const getMappings = async (req, res, next) => {
  try {
    const list = await Mapping.find().populate('patient').populate('doctor').sort({ createdAt: -1 });
    res.json(list);
  } catch (err) { next(err); }
};

export const getDoctorsForPatient = async (req, res, next) => {
  try {
    const patientId = req.params.patient_id;
    const patient = await Patient.findById(patientId);
    if (!patient) return res.status(404).json({ error: 'Patient not found' });
    if (String(patient.createdBy) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    const list = await Mapping.find({ patient: patientId }).populate('doctor');
    res.json(list.map(m => m.doctor));
  } catch (err) { next(err); }
};

export const deleteMapping = async (req, res, next) => {
  try {
    const m = await Mapping.findById(req.params.id).populate('patient');
    if (!m) return res.status(404).json({ error: 'Mapping not found' });
    if (String(m.patient.createdBy) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    await m.deleteOne();
    res.json({ message: 'Mapping deleted' });
  } catch (err) { next(err); }
};
