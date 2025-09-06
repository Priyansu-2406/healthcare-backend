import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  specialization: { type: String, required: true, trim: true },
  phone: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Doctor', doctorSchema);
