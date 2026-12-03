export const github = 'https://github.com/doyosogo'

export const welcome = {
  heading: "Hi, I'm Victor, and I love computers :)",
  introduction: "I'm a software developer based in Adelaide with a background in graphic design. I turn curiosity and creativity into useful web applications, from pet boarding with PAWTEL to hospitality rostering with Rostaroo.",
}

export const about = [
  "I've spent a good part of my life in front of a screen, from a Game Boy and my old Xbox to the desktop PC I've been upgrading, one part at a time, since 2013. I call it Frankie, short for Frankenstein. At this point, it's probably a Ship of Theseus situation.",
  "I've always liked taking things apart to understand how they work, then figuring out how to put them back together. That curiosity has followed me through hardware, graphic design and now software development. As long as I'm creating something and learning along the way, I'm happy to keep going.",
  "These days, I put that energy into building useful applications. PAWTEL is my take on a pet-boarding marketplace, and Rostaroo is a tool I'm building to make staff rostering easier for hospitality managers. I enjoy bringing creativity and practical problem-solving together, and there's always something new I want to learn.",
]

export const profile = ['Based in Adelaide', 'Brazilian', 'Design background']
export const oonaIntroduction = "Hi, I'm Oona, Victor's Ragdoll and desktop supervisor."

type Project = {
  id: 'pawtel' | 'rostaroo'
  name: string
  description: string
  stack: readonly string[]
}

const stack = ['React / TypeScript', 'FastAPI / Python', 'PostgreSQL']

export const projects: readonly Project[] = [
  { id: 'pawtel', name: 'PAWTEL', description: 'My take on a pet-boarding marketplace.', stack },
  { id: 'rostaroo', name: 'Rostaroo', description: 'A tool I’m building to make staff rostering easier for hospitality managers.', stack },
]

export const skills = ['React', 'TypeScript', 'JavaScript', 'Python', 'FastAPI', 'PostgreSQL', 'SQL', 'Git/GitHub', 'Docker', 'Interface design']
