import { siteConfig } from '../config'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import { useLanguage } from '../i18n/useLanguage'
import { ProjectCard } from './ProjectCard'

export function ProjectList() {
  const { t } = useLanguage()
  const state = useGitHubRepos()
  const githubProfileUrl = `https://github.com/${siteConfig.githubUser}`

  return (
    <section className="section" id="projects">
      <h2 className="section__title">{t.projects.title}</h2>
      <p className="section__intro">{t.projects.intro}</p>

      {state.status === 'loading' && (
        <p className="status-message" role="status">
          {t.projects.loading}
        </p>
      )}

      {state.status === 'error' && (
        <p className="status-message status-message--error" role="alert">
          {t.projects.error}{' '}
          <a href={githubProfileUrl} target="_blank" rel="noreferrer">
            {t.projects.errorLink} ↗
          </a>
        </p>
      )}

      {state.status === 'success' && state.repos.length === 0 && (
        <p className="status-message">{t.projects.empty}</p>
      )}

      {state.status === 'success' && state.repos.length > 0 && (
        <div className="project-grid">
          {state.repos.map((repo) => (
            <ProjectCard key={repo.id} repo={repo} />
          ))}
        </div>
      )}
    </section>
  )
}
