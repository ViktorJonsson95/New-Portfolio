import { siteConfig } from '../config'
import { useLanguage } from '../i18n/useLanguage'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero" id="top">
      <div className="hero__blob" aria-hidden="true" />

      <p className="hero__badge">
        <span className="hero__badge-dot" aria-hidden="true" />
        {t.hero.availability}
      </p>

      <h1 className="hero__title">
        <span className="hero__greeting">{t.hero.greeting}</span>
        <span className="gradient-text">{siteConfig.name}</span>
      </h1>

      <p className="hero__role">{t.hero.role}</p>
      <p className="hero__tagline">{t.hero.tagline}</p>

      <div className="hero__buttons">
        <a href="#projects" className="button button--primary">
          {t.hero.viewProjects}
        </a>
        <a href="#contact" className="button button--secondary">
          {t.hero.contactMe}
        </a>
      </div>
    </section>
  )
}
