import mongoose from 'mongoose'

export const Message = mongoose.model('Message', new mongoose.Schema(
  { name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 3000 } },
  { timestamps: true }))

export const Project = mongoose.model('Project', new mongoose.Schema({
  title: { type: String, required: true },
  cat: { type: String, required: true }, // AI | Full Stack | Frontend ...
  desc: String,
  img: String,
  video: String,
  tall: Boolean,
  order: { type: Number, default: 0 },
}))
