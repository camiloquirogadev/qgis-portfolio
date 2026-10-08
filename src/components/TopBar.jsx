import ThemeToggle from './ThemeToggle.jsx'
import styles from './TopBar.module.css'

// barra superior reutilizable:
//  - sin props: muestra la marca del portafolio
//  - back={{ href, label }}: muestra un link de volver en vez de la marca
//  - nav={{ href, label }}: agrega un link a la derecha, antes del toggle
export default function TopBar({ back = null, nav = null }) {
  return (
    <div className={styles.topbar}>
      {back ? (
        <a className={styles.back} href={back.href}>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 2 L4 8 L10 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {back.label}
        </a>
      ) : (
        <div className={styles.mark}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 1 L8 15 M1 8 L15 8" stroke="currentColor" strokeWidth="1" />
            <circle cx="8" cy="8" r="4.2" stroke="var(--accent)" strokeWidth="1.3" />
            <circle cx="8" cy="8" r="1.1" fill="var(--accent)" />
          </svg>
          Portafolio cartográfico
        </div>
      )}

      <div className={styles.right}>
        {nav && (
          <a className={styles.nav} href={nav.href}>{nav.label}</a>
        )}
        <ThemeToggle />
      </div>
    </div>
  )
}
