import styles from './PdfViewer.module.css'

// visor de pdf reutilizable. recibe la ruta y una etiqueta accesible
export default function PdfViewer({ src, label = 'Documento PDF' }) {
  return (
    <div className={styles.viewer}>
      <object data={src} type="application/pdf" className={styles.frame} aria-label={label}>
        <iframe src={src} title={label} className={styles.frame} />
        <p className={styles.fallback}>
          Tu navegador no puede mostrar el PDF embebido.{' '}
          <a href={src} target="_blank" rel="noreferrer">Abrilo en otra pestaña</a>.
        </p>
      </object>
    </div>
  )
}
