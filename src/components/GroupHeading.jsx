import styles from './GroupHeading.module.css'

// cabecera reutilizable de sección: "LABEL  Título ————  meta"
export default function GroupHeading({ label = 'Materia', title, meta }) {
  return (
    <header className={`${styles.head} rise`}>
      <span className={styles.label}>{label}</span>
      <h2 className={styles.title}>{title}</h2>
      <span className={styles.rule} />
      {meta && <span className={styles.meta}>{meta}</span>}
    </header>
  )
}
