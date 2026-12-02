import { siteConfig } from '../config'
import { useLanguage } from '../i18n/useLanguage'

export function Contact() {
  const { t } = useLanguage()

  return (
    <section className="section contact" id="contact">
      <h2 className="section__title">{t.contact.title}</h2>
      <p className="contact__text">{t.contact.text}</p>

      <ul className="contact__links">
        <li>
          <a className="contact-link" href={`mailto:${siteConfig.email}`}>
            <span className="contact-link__label">{t.contact.email}</span>
            {siteConfig.email}
          </a>
        </li>
        <li>
          <a className="contact-link" href={siteConfig.linkedinUrl} target="_blank" rel="noreferrer">
            <span className="contact-link__label">LinkedIn</span>
            viktor-jonsson ↗
          </a>
        </li>
        <li>
          <a
            className="contact-link"
            href={`https://github.com/${siteConfig.githubUser}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-link__label">GitHub</span>
            {siteConfig.githubUser} ↗
          </a>
        </li>
      </ul>

      {siteConfig.cvUrl && (
        <a className="button button--primary" href={siteConfig.cvUrl} download>
          {t.contact.cv}
        </a>
      )}
    </section>
  )
}
