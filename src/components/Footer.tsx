import { siteConfig } from '../config'
import { useLanguage } from '../i18n/useLanguage'

// Read once when the page loads
const currentYear = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <p>
        © {currentYear} {siteConfig.name} · {t.footer.builtWith}{' '}
        <a
          href={`https://github.com/${siteConfig.githubUser}/${siteConfig.githubUser}.github.io`}
          target="_blank"
          rel="noreferrer"
        >
          {t.footer.source} ↗
        </a>
      </p>
    </footer>
  )
}
