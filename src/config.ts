// Personal details and settings used across the site.
// Change things here instead of hunting through the components.

export const siteConfig = {
  name: 'Viktor Jonsson',
  githubUser: 'ViktorJonsson95',
  email: 'jonsson.viktor@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/viktor-jonsson-227006188/',

  // Path to the CV inside /public, e.g. '/cv.pdf'.
  // Leave as null to hide the CV button until a CV is ready.
  cvUrl: null as string | null,

  // Repos that should never be listed, even if they are public
  // (compared case-insensitively). The portfolio repo itself goes here.
  excludedRepos: ['ViktorJonsson95.github.io', 'portfolio'],

  // Repos with this GitHub topic are shown first.
  featuredTopic: 'featured',

  techStack: [
    'JavaScript',
    'TypeScript',
    'React',
    'Node.js',
    'Express',
    'NestJS',
    'HTML',
    'CSS',
    'Git',
    'Raspberry Pi',
  ],
}
