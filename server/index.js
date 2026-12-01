import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import { Message, Project } from './models.js'

// const app = express()
// app.use(cors({ origin: process.env.CLIENT_URL || '*' }))
// app.use(express.json({ limit: '20kb' }))
const app = express()

app.use(cors({
  origin: [
    'https://vipasha-portfolio.vercel.app',
    'https://vipasha-portfolio-m8l4d5b8o-v1x-dev.vercel.app'
  ]
}))

app.use(express.json({ limit: '20kb' }))
app.get('/api/health', (_req, res) => res.json({ ok: true }))

// Portfolio projects (stored in MongoDB)
app.get('/api/projects', async (_req, res) => {
  try { res.json(await Project.find().sort({ order: 1 }).lean()) }
  catch { res.status(500).json({ error: 'Could not load projects' }) }
})

// Contact form: saves the message in MongoDB
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {}
  if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ error: 'Please fill all fields with a valid email' })
  try {
    await Message.create({ name, email, message })
    res.status(201).json({ ok: true })
  } catch { res.status(500).json({ error: 'Could not save message' }) }
})

const PORT = process.env.PORT || 5000
mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
  .catch((e) => { console.error('MongoDB connection failed:', e.message); process.exit(1) })
