import TopBar from './TopBar.jsx'
import PdfViewer from './PdfViewer.jsx'
import Footer from './Footer.jsx'
import { atlas } from '../data/atlas.js'
import styles from './Atlas.module.css'

export default function Atlas({ nav = [] }) {
  return (
    <div className="wrap">
      <TopBar nav={nav} active={atlas.materia} />

      <header className={`${styles.head} rise`}>
        <p className={styles.eyebrow}>{atlas.eyebrow}</p>
        <h1>{atlas.title}</h1>
        <p className={styles.lede}>{atlas.lede}</p>

        <div className={styles.meta}>
          {atlas.specs.map((s) => (
            <span className={styles.spec} key={s.k}>
              <b>{s.v}</b> {s.k}
            </span>
          ))}
          <span className={styles.actions}>
            <a className={styles.repo} href={atlas.repo} target="_blank" rel="noreferrer">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 .2a8 8 0 0 0-2.5 15.6c.4.1.5-.2.5-.4v-1.3c-2 .5-2.5-.9-2.5-.9-.3-.8-.8-1-.8-1-.7-.5 0-.5 0-.5.8 0 1.2.8 1.2.8.7 1.2 1.8.9 2.3.7 0-.5.3-.9.5-1.1-1.7-.2-3.4-.8-3.4-3.6 0-.8.3-1.5.8-2 0-.2-.4-1 .1-2 0 0 .6-.2 2 .8a7 7 0 0 1 3.6 0c1.4-1 2-.8 2-.8.5 1 .1 1.8.1 2 .5.5.8 1.2.8 2 0 2.8-1.7 3.4-3.4 3.6.3.3.5.7.5 1.4v2c0 .2.1.5.6.4A8 8 0 0 0 8 .2Z" />
              </svg>
              Ver repositorio
            </a>
            <a className={styles.download} href={atlas.file} download>
              Descargar PDF ({atlas.sizeLabel})
            </a>
          </span>
        </div>
      </header>

      <figure className={`${styles.preview} rise`} style={{ animationDelay: '.08s' }}>
        <a href={atlas.preview} target="_blank" rel="noreferrer" className={styles.previewLink}>
          <img src={atlas.preview} alt={atlas.previewAlt} />
        </a>
        <figcaption className={styles.previewCap}>{atlas.previewCaption}</figcaption>
      </figure>

      <div className="rise" style={{ animationDelay: '.14s' }}>
        <PdfViewer src={atlas.file} label={`${atlas.title} — PDF`} />
      </div>

      <Footer />
    </div>
  )
}
