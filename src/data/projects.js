// projects.js — Projects data.
// Array of project objects displayed in the Projects section.
// Each project has: id (unique key), title, description, stack (tech used),
// github (repo URL), and demo (live project or release URL).
export const projects = [
  {
    id: 2,
    slug: 'koperasi-cbl-malaysia',
    title: 'Koperasi CBL Malaysia',
    category: 'Business website',
    accent: '#55d6c2',
    description:
      'A promotional website for Koperasi CBL Malaysia, developed during my internship at Consurv Technic Sdn Bhd.',
    stack: ['React.js', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/KacanggSoyaa/NEW-LOOKS-CBL.git',
    demo: 'https://github.com/KacanggSoyaa/NEW-LOOKS-CBL/releases/tag/1.0',
  },
  {
    id: 1,
    slug: 'number-guessing-game',
    title: 'Number Guessing Game',
    category: 'JavaScript game',
    accent: '#9b8cff',
    description:
      'My first JavaScript project: a simple game where players guess a number from 1 to 100.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/KacanggSoyaa/Numberguessinggame.git',
    demo: 'https://github.com/KacanggSoyaa/Numberguessinggame/releases/tag/1.0',
  },
  {
    id: 3,
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    category: 'Portfolio',
    accent: '#53b8ff',
    description:
      'A personal portfolio showcasing my skills, projects, and experience as a software developer.',
    stack: ['React.js', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/KacanggSoyaa/homepage.git',
    demo: 'https://github.com/KacanggSoyaa/homepage/releases/tag/1.0',
  },
  {
    id: 4,
    slug: 'tetris-game',
    title: 'Tetris Game',
    category: 'Python game',
    accent: '#ff8b6a',
    description:
      'A Tetris game built with Python and Pygame.',
    stack: ['Python', 'Pygame'],
    github: 'https://github.com/KacanggSoyaa/TetrisPython.git',
    demo: 'https://github.com/KacanggSoyaa/TetrisPython/releases/tag/1.0',
  },
  {
    id: 5,
    slug: 'money-tracker',
    title: 'Money Tracker',
    category: 'Mobile app',
    accent: '#f3bd55',
    description:
      'A Flutter app for tracking income and expenses.',
    stack: ['Flutter', 'Dart'],
    github: 'https://github.com/KacanggSoyaa/moneytracker.git',
    demo: '',
  },
  {
    id: 6,
    slug: 'xsoya-music',
    title: 'xSoya Music',
    category: 'Music platform',
    accent: '#f47fa5',
    description:
      'A music-streaming website built with Svelte and TypeScript, offering ad-free listening.',
    stack: ['Svelte', 'Typescript'],
    github: 'https://github.com/KacanggSoyaa/xsoya-music.git',
    demo: '',
  },
  {
    id: 7,
    slug: 'automate-procurement',
    title: 'automate-procurement',
    category: 'Workflow automation',
    accent: '#86a5ff',
    description:
      'A tool for automating the procurement process and streamlining its workflow.',
    stack: ['Python', 'Typescript'],
    github: 'https://github.com/KacanggSoyaa/automate-procurement.git',
    demo: '',
  },
  {
    id: 8,
    slug: 'astro-portfolio',
    title: 'Portfolio',
    category: 'Portfolio',
    accent: '#ff9a61',
    description:
      'A personal portfolio built with Astro and TypeScript.',
    stack: ['Typescript', 'Astro'],
    github: 'https://github.com/KacanggSoyaa/portfolio.git',
    demo: '',
  },
]
