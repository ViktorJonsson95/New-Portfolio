import { useLanguage } from '../i18n/useLanguage'
import { TechStack } from './TechStack'

export function About() {
  const { t } = useLanguage()

  return (
    <section className="section" id="about">
      <h2 className="section__title">{t.about.title}</h2>
      <div className="about">
        <div className="about__text">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <TechStack />
      </div>
    </section>
  )
}
