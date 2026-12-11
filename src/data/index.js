// Edit your real links here. Leave a value as '' and its button is shown disabled (no fake links).
const GH = 'https://github.com/tamirutakele'

// Type the EXACT repository name for each project (copy it from the address bar on GitHub).
// Leave '' until you know it: that project's button then opens your GitHub profile.
const REPOS = {
  jobLinker: '',   // e.g. 'job-linker-mobile-app'
  smartRent: 'smartrent',
  learnQuiz: 'LearnQuiz',
  shopping:  'online-shopping-system',
  gps:       '',   // e.g. 'GPS-Location-System'
}
const repo = name => (name ? `${GH}/${name}` : GH)

export const profile = {
  name: 'Tamiru Takele',
  github: GH,
  linkedin: 'https://www.linkedin.com/in/tamiru-takele-922490451/',
  email: 'tamirutakele1221@gmail.com',
  cv: `${import.meta.env.BASE_URL}cv/Tamiru-Takele-CV.pdf`,
}
export const nav = ['Home','About','Skills','Projects','Education','Services','Contact']
export const interests = ['Full-Stack Web Development','Android Application Development','Database Management','Artificial Intelligence','Machine Learning','UI/UX Design']
export const skills = {
  Frontend: ['HTML5','CSS3','JavaScript','React.js'],
  Backend: ['PHP','Python'],
  Database: ['MySQL','PostgreSQL','Firebase'],
  'Mobile Development': ['Kotlin','Android Studio'],
  Tools: ['Git','GitHub','VS Code'],
  Design: ['Figma','UI/UX Design'],
}
export const projects = [
  { title:'Job Linker', desc:'Mobile app that connects job seekers with employers, making it easier to find and apply for jobs.', tech:[],
    features:['Browse and search job listings','Create a profile and apply for jobs','Connect with employers'], github: repo(REPOS.jobLinker), demo:'', hue:150 },
  { title:'SmartRent', desc:'House rental and property management system.', tech:['PHP','MySQL','HTML','CSS','JavaScript'],
    features:['User authentication','Property management','House booking','Rental management'], github: repo(REPOS.smartRent), demo:'', hue:220 },
  { title:'LearnQuiz', desc:'Android-based educational quiz application.', tech:['Kotlin','Android Studio'],
    features:['Interactive quizzes','Learning functionality','Student-friendly interface'], github: repo(REPOS.learnQuiz), demo:'', hue:270 },
  { title:'Online Shopping System', desc:'An online shopping application.', tech:['HTML','CSS','JavaScript','PHP','MySQL'],
    features:[], github: repo(REPOS.shopping), demo:'', hue:190 },
  { title:'GPS Location System', desc:'A location-based application using GPS technology.', tech:[], features:[], github: repo(REPOS.gps), demo:'', hue:300 },
]
export const education = [{ school:'Debre Markos University', field:'Software Engineering', note:'Bachelor-level studies in software engineering.' }]
export const services = [
  ['Web Development','Globe'],['Frontend Development','Layout'],['Backend Development','Server'],
  ['Android App Development','Smartphone'],['Database Design','Database'],['UI/UX Design','PenTool'],
]