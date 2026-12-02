import { siteConfig } from '../config'
import { swedishDescriptions } from '../data/projectTranslations'
import type { GitHubRepo } from '../hooks/useGitHubRepos'
import { useLanguage } from '../i18n/useLanguage'
import { formatRepoName } from '../utils/formatRepoName'

interface ProjectCardProps {
  repo: GitHubRepo
}

export function ProjectCard({ repo }: ProjectCardProps) {
  const { language, t } = useLanguage()

  const description =
    (language === 'sv' && swedishDescriptions[repo.name]) ||
    repo.description ||
    t.projects.noDescription

  const isFeatured = repo.topics.includes(siteConfig.featuredTopic)
  const tags = [
    repo.language,
    ...repo.topics.filter((topic) => topic !== siteConfig.featuredTopic),
  ].filter((tag): tag is string => Boolean(tag))

  const updated = new Date(repo.pushed_at).toLocaleDateString(
    language === 'sv' ? 'sv-SE' : 'en-GB',
    { year: 'numeric', month: 'short' },
  )

  return (
    <article className={`project-card${isFeatured ? ' project-card--featured' : ''}`}>
      {isFeatured && <span className="project-card__badge">{t.projects.featured}</span>}

      <h3 className="project-card__title">{formatRepoName(repo.name)}</h3>
      <p className="project-card__description">{description}</p>

      {tags.length > 0 && (
        <ul className="tag-list">
          {tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="project-card__footer">
        <span className="project-card__updated">
          {t.projects.updated} {updated}
        </span>
        <div className="project-card__links">
          <a href={repo.html_url} target="_blank" rel="noreferrer">
            {t.projects.code} ↗
          </a>
          {repo.homepage && (
            <a href={repo.homepage} target="_blank" rel="noreferrer">
              {t.projects.liveDemo} ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
