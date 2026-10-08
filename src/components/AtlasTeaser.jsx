import GroupHeading from './GroupHeading.jsx'
import { atlas } from '../data/atlas.js'
import { slug } from '../lib/slug.js'
import styles from './AtlasTeaser.module.css'

// sección de SIG II en el home: muestra una vista previa del atlas
// y un botón que lleva a la página completa (#/atlas).
export default function AtlasTeaser() {
  return (
    <section id={slug(atlas.materia)} className={styles.group}>
      <GroupHeading title={atlas.materia} meta={`Atlas · ${atlas.pages} láminas`} />

      <div className={`${styles.card} rise`}>
        <a className={styles.media} href="#/atlas" aria-label={`Ver ${atlas.title}`}>
          <img src={atlas.preview} alt={atlas.previewAlt} />
          <span className={styles.badge}>Atlas · {atlas.pages} láminas</span>
        </a>

        <div className={styles.body}>
          <p className={styles.eyebrow}>{atlas.eyebrow}</p>
          <h3 className={styles.title}>{atlas.title}</h3>
          <p className={styles.desc}>{atlas.lede}</p>
          <a className={styles.cta} href="#/atlas">
            Ver atlas completo
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
