import { siteConfig } from '../config'
import { useTheme } from '../hooks/useTheme'
import { useLanguage } from '../i18n/useLanguage'

export function Header() {
  const { language, setLanguage, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      <a href="#top" className="header__logo">
        {siteConfig.name.split(' ')[0]}
        <span className="header__logo-dot">.</span>
      </a>

      <nav className="header__nav" aria-label="Main">
        <a href="#about">{t.nav.about}</a>
        <a href="#projects">{t.nav.projects}</a>
        <a href="#contact">{t.nav.contact}</a>
      </nav>

      <div className="header__actions">
        <button
          type="button"
          className="icon-button"
          onClick={() => setLanguage(language === 'sv' ? 'en' : 'sv')}
          aria-label={t.header.switchLanguage}
          title={t.header.switchLanguage}
        >
          {language === 'sv' ? 'EN' : 'SV'}
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={t.header.toggleTheme}
          title={t.header.toggleTheme}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </div>
    </header>
  )
}
