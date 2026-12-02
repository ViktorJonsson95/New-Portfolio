import { siteConfig } from '../config'
import { useLanguage } from '../i18n/useLanguage'

export function TechStack() {
  const { t } = useLanguage()

  return (
    <div className="tech-stack">
      <h3 className="tech-stack__title">{t.about.stackTitle}</h3>
      <ul className="tag-list">
        {siteConfig.techStack.map((tech) => (
          <li key={tech} className="tag">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  )
}
