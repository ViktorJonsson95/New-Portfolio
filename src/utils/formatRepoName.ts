// Turns repo names into readable titles:
// 'quiz-app' → 'Quiz App', 'slotMachine' → 'Slot Machine',
// 'FRK25M_Projekt' → 'FRK25M Projekt'
export function formatRepoName(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
}
