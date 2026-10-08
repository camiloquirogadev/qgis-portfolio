import TopBar from './TopBar.jsx'
import PdfViewer from './PdfViewer.jsx'
import Footer from './Footer.jsx'
import { atlas } from '../data/atlas.js'
import styles from './Atlas.module.css'

export default function Atlas() {
  return (
    <div className="wrap">
      <TopBar back={{ href: '#/', label: 'Volver al portafolio' }} />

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
          <a className={styles.download} href={atlas.file} download>
            Descargar PDF ({atlas.sizeLabel})
          </a>
        </div>
      </header>

      <div className="rise" style={{ animationDelay: '.1s' }}>
        <PdfViewer src={atlas.file} label={`${atlas.title} — PDF`} />
      </div>

      <Footer />
    </div>
  )
}
