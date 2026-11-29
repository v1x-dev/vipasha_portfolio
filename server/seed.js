// Run once: npm run seed   (re-run after editing to reset the projects list)
import 'dotenv/config'
import mongoose from 'mongoose'
import { Project } from './models.js'

const projects = [
  { title: 'AI Voice Agent – Hair Coaction', cat: 'AI', desc: 'ElevenLabs voice assistant that answers customer queries and guides visitors.',img:'/images/voice-agent.png',tall:true },
  { title: 'Dental Dark', cat: 'Full Stack', desc: 'React, Node, Express, MongoDB: auth, contact forms, APIs (in progress).',img:'/images/dental-dark.png',tall:false },
  { title: 'Berry Bliss', cat: 'Full Stack', desc: 'Full stack bakery website with a landing page and cake menu.', img: '/images/berry.jpg', tall: true },
  { title: 'Campus Explore', cat: 'Frontend', desc: 'Interactive campus map with Leaflet and OpenStreetMap markers.', img: '/images/campus.jpg',tall:true },
  { title: 'Marquee Strip', cat: 'Frontend', desc: 'Continuous scrolling marquee using CSS keyframes.',video:'/images/vedio.mp4',tall:true },
].map((p, i) => ({ ...p, order: i }))

await mongoose.connect(process.env.MONGODB_URI)
await Project.deleteMany({})
await Project.insertMany(projects)
console.log(`Seeded ${projects.length} projects`)
await mongoose.disconnect()
