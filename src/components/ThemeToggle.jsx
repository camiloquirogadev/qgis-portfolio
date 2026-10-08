import { useTheme } from '../hooks/useTheme.js'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle() {
  const { active, toggle } = useTheme()
  const dark = active === 'dark'
  return (
    <button
      className={styles.toggle}
      type="button"
      onClick={toggle}
      aria-label={`Cambiar a tema ${dark ? 'claro' : 'oscuro'}`}
      title={`Cambiar a tema ${dark ? 'claro' : 'oscuro'}`}
    >
      {dark ? (
        // sol → pasar a claro
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
          <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M12 2.6v2.4M12 19v2.4M4.6 4.6l1.7 1.7M17.7 17.7l1.7 1.7M2.6 12h2.4M19 12h2.4M4.6 19.4l1.7-1.7M17.7 6.3l1.7-1.7" />
          </g>
        </svg>
      ) : (
        // luna → pasar a oscuro
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 14.6A8 8 0 1 1 9.4 4 6.3 6.3 0 0 0 20 14.6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  )
}
