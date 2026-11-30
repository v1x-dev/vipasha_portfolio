// ✏️ EDIT YOUR CONTENT HERE. No need to touch App.jsx for text changes.
export const ME = {
  name: 'Vipasha Kushwaha',
  role: 'UI/UX · Full Stack Developer',
  intro:
    'B.Tech Computer Science student building responsive UIs, full-stack projects and AI-powered voice agents. Interested in Deep Learning and user-focused digital solutions.',
  linkedin: 'https://www.linkedin.com/in/vipasha-kushwaha-440755326/',
  github: 'https://github.com/v1x-dev',
  email: 'vipashakushwaha.v1xdev@gmail.com',
  resume: '/Vipasha_Kushwaha_Resume.pdf', // file lives in client/public/
  photo: '/images/me.png',
}

export const STATS = [['5', 'Projects'], ['2', 'Internships'], ['8.5', 'CGPA'], ['1', 'AI voice agent']]

export const WHAT = [
  ['UI/UX Design', 'Wireframes, prototypes, design systems'],
  ['Frontend Developer', 'React.js, Tailwind CSS, HTML, CSS'],
  ['Backend Developer', 'Node.js, Express.js, MongoDB'],
  ['AI Voice Agent', 'ElevenLabs + prompt engineering'],
]

export const SKILLS = {
  Frontend: ['JavaScript', 'HTML5', 'CSS3', 'React.js', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'MongoDB', 'MySQL'],
  'Tools & AI': ['Git', 'GitHub', 'Vite', 'ElevenLabs', 'Prompt Engineering', 'Deep Learning'],
}

export const EDUCATION = {
  degree: 'B.Tech, Computer Science & Engineering',
  place: 'Dr. Akhilesh Das Gupta Institute of Professional Studies, Delhi · 2024 – 2028 · CGPA 8.5',
}

export const EXPERIENCE = [
  ['Web Developer Intern · SynthexHub', 'May – Jun 2026 · E-commerce product page, weather dashboard'],
  ['Developer Intern · CodeAlpha', 'May – Jun 2025 · Responsive calculator, regex, exception handling'],
  ['Full-Stack Industrial Training', '1 month · ADGIPS, Delhi'],
]

// Fallback list, used if the backend is not running. The live list comes from MongoDB (see server/seed.js).
export const PROJECTS = [
  { title: 'AI Voice Agent – Hair Coaction', cat: 'AI', desc: 'ElevenLabs voice assistant that answers customer queries and guides visitors.',img:'/images/voice-agent.png',tall:true,github: "https://github.com/username/campus-explore", },
  { title: 'Dental Dark', cat: 'Full Stack', desc: 'React, Node, Express, MongoDB: auth, contact forms, APIs (in progress).',img:'/images/dental-dark.png',tall:false,github: "https://github.com/v1x-dev/dentry-dark", },
  { title: 'Berry Bliss', cat: 'Full Stack', desc: 'Full stack bakery website with a landing page and cake menu.', img: '/images/berry.jpg', tall: true,github: "https://github.com/username/campus-explore", },
  { title: 'Campus Explore', cat: 'Frontend', desc: 'Interactive campus map with Leaflet and OpenStreetMap markers.', img: '/images/campus.jpg',tall:true,github: "https://github.com/username/campus-explore", },
  { title: 'Marquee Strip', cat: 'Frontend', desc: 'Continuous scrolling marquee using CSS keyframes.',video:'/images/vedio.mp4',tall:true,github: "https://github.com/username/campus-explore", },
]
