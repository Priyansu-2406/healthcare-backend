import { validationResult } from 'express-validator';
import Patient from '../models/Patient.js';

export const createPatient = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, age, gender, address } = req.body;
    const patient = await Patient.create({ name, age, gender, address, createdBy: req.user.id });
    res.status(201).json(patient);
  } catch (err) { next(err); }
};

export const getPatients = async (req, res, next) => {
  try {
    const patients = await Patient.find({ createdBy: req.user.id }).sort({ createdAt: -1 });
    res.json(patients);
  } catch (err) { next(err); }
};

export const getPatientById = async (req, res, next) => {
  try {
    const p = await Patient.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Patient not found' });
    if (String(p.createdBy) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    res.json(p);
  } catch (err) { next(err); }
};

export const updatePatient = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const p = await Patient.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Patient not found' });
    if (String(p.createdBy) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    const { name, age, gender, address } = req.body;
    if (name !== undefined) p.name = name;
    if (age !== undefined) p.age = age;
    if (gender !== undefined) p.gender = gender;
    if (address !== undefined) p.address = address;
    await p.save();
    res.json(p);
  } catch (err) { next(err); }
};

export const deletePatient = async (req, res, next) => {
  try {
    const p = await Patient.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Patient not found' });
    if (String(p.createdBy) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    await p.deleteOne();
    res.json({ message: 'Patient deleted' });
  } catch (err) { next(err); }
};
