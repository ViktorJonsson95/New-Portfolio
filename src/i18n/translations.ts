// All UI text in both languages.
// The English object defines the shape; Swedish must have the same keys.

const en = {
  nav: {
    about: 'About',
    projects: 'Projects',
    contact: 'Contact',
  },
  header: {
    switchLanguage: 'Byt till svenska',
    toggleTheme: 'Toggle light/dark mode',
  },
  hero: {
    greeting: "Hi, I'm",
    role: 'Fullstack developer',
    tagline:
      'I build web apps, backends and small tools that make everyday work easier.',
    availability: 'Looking for internship (LIA) and job opportunities',
    viewProjects: 'See my projects',
    contactMe: 'Get in touch',
  },
  about: {
    title: 'About me',
    paragraphs: [
      "I'm a fullstack developer in training, studying at a Swedish vocational college (YH). I like building things that people actually use – internal tools, Slack bots and a VS Code extension that explains syntax on hover.",
      "On the backend I've mostly worked with Node.js and Express and I'm currently learning NestJS. On the frontend I'm at home with React and TypeScript.",
      'Outside of code I enjoy tinkering with hardware, like a Raspberry Pi that keeps score in Wii golf.',
    ],
    stackTitle: 'Tech I work with',
  },
  projects: {
    title: 'Projects',
    intro: 'Fetched live from my GitHub – what you see here is what is public right now.',
    loading: 'Loading projects from GitHub…',
    error: 'Could not load projects from GitHub right now.',
    errorLink: 'See them on GitHub instead',
    empty: 'No public projects yet.',
    noDescription: 'No description yet.',
    code: 'Code',
    liveDemo: 'Live demo',
    updated: 'Updated',
    featured: 'Featured',
  },
  contact: {
    title: 'Contact',
    text: "I'm looking for an internship (LIA) or a job as a developer. Feel free to reach out!",
    email: 'Email',
    cv: 'Download CV',
  },
  footer: {
    builtWith: 'Built with React, TypeScript and Vite.',
    source: 'Source code',
  },
}

export type Dictionary = typeof en

const sv: Dictionary = {
  nav: {
    about: 'Om mig',
    projects: 'Projekt',
    contact: 'Kontakt',
  },
  header: {
    switchLanguage: 'Switch to English',
    toggleTheme: 'Växla ljust/mörkt läge',
  },
  hero: {
    greeting: 'Hej, jag heter',
    role: 'Fullstackutvecklare',
    tagline:
      'Jag bygger webbappar, backends och små verktyg som gör vardagen enklare.',
    availability: 'Söker LIA-plats och jobb',
    viewProjects: 'Se mina projekt',
    contactMe: 'Kontakta mig',
  },
  about: {
    title: 'Om mig',
    paragraphs: [
      'Jag utbildar mig till fullstackutvecklare på YH. Jag gillar att bygga saker som faktiskt används – interna verktyg, Slack-bottar och ett VS Code-tillägg som förklarar syntax när man hovrar över koden.',
      'På backend-sidan har jag mest jobbat med Node.js och Express och lär mig nu NestJS. På frontend trivs jag med React och TypeScript.',
      'Utanför kodandet pillar jag gärna med hårdvara, som en Raspberry Pi som håller koll på poängen i Wii-golf.',
    ],
    stackTitle: 'Tekniker jag jobbar med',
  },
  projects: {
    title: 'Projekt',
    intro: 'Hämtas direkt från min GitHub – det du ser här är det som är publikt just nu.',
    loading: 'Hämtar projekt från GitHub…',
    error: 'Kunde inte hämta projekten från GitHub just nu.',
    errorLink: 'Se dem på GitHub istället',
    empty: 'Inga publika projekt ännu.',
    noDescription: 'Ingen beskrivning ännu.',
    code: 'Kod',
    liveDemo: 'Live-demo',
    updated: 'Uppdaterad',
    featured: 'Utvalt',
  },
  contact: {
    title: 'Kontakt',
    text: 'Jag söker LIA-plats eller jobb som utvecklare. Hör gärna av dig!',
    email: 'E-post',
    cv: 'Ladda ner CV',
  },
  footer: {
    builtWith: 'Byggd med React, TypeScript och Vite.',
    source: 'Källkod',
  },
}

export type Language = 'en' | 'sv'

export const translations: Record<Language, Dictionary> = { en, sv }
