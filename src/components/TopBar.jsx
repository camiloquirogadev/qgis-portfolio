import ThemeToggle from './ThemeToggle.jsx'
import styles from './TopBar.module.css'

// barra superior reutilizable. la marca lleva a home (#/).
//  - nav: array de { key, label, href } -> botones por materia
//  - active: key de la materia activa (se resalta)
export default function TopBar({ nav = [], active = null }) {
  return (
    <div className={styles.topbar}>
      <a className={styles.mark} href="#/">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 1 L8 15 M1 8 L15 8" stroke="currentColor" strokeWidth="1" />
          <circle cx="8" cy="8" r="4.2" stroke="var(--accent)" strokeWidth="1.3" />
          <circle cx="8" cy="8" r="1.1" fill="var(--accent)" />
        </svg>
        Portafolio cartográfico
      </a>

      <div className={styles.right}>
        {nav.length > 0 && (
          <nav className={styles.nav}>
            {nav.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={`${styles.navlink} ${active === item.key ? styles.active : ''}`}
                aria-current={active === item.key ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
        <ThemeToggle />
      </div>
    </div>
  )
}
