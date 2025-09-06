import { validationResult } from 'express-validator';
import Doctor from '../models/Doctor.js';

export const createDoctor = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, specialization, phone } = req.body;
    const d = await Doctor.create({ name, specialization, phone });
    res.status(201).json(d);
  } catch (err) { next(err); }
};

export const getDoctors = async (req, res, next) => {
  try {
    const docs = await Doctor.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) { next(err); }
};

export const getDoctorById = async (req, res, next) => {
  try {
    const d = await Doctor.findById(req.params.id);
    if (!d) return res.status(404).json({ error: 'Doctor not found' });
    res.json(d);
  } catch (err) { next(err); }
};

export const updateDoctor = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const d = await Doctor.findById(req.params.id);
    if (!d) return res.status(404).json({ error: 'Doctor not found' });
    const { name, specialization, phone } = req.body;
    if (name !== undefined) d.name = name;
    if (specialization !== undefined) d.specialization = specialization;
    if (phone !== undefined) d.phone = phone;
    await d.save();
    res.json(d);
  } catch (err) { next(err); }
};

export const deleteDoctor = async (req, res, next) => {
  try {
    const d = await Doctor.findById(req.params.id);
    if (!d) return res.status(404).json({ error: 'Doctor not found' });
    await d.deleteOne();
    res.json({ message: 'Doctor deleted' });
  } catch (err) { next(err); }
};
