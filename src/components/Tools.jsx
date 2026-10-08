import { toolGroups } from '../data/tools.js'
import GroupHeading from './GroupHeading.jsx'
import styles from './Tools.module.css'

// aplano las categorías en una sola tira para el carrusel
const items = toolGroups.flatMap((g) => g.items)

export default function Tools() {
  return (
    <section id="herramientas" className={`${styles.tools} rise`}>
      <GroupHeading label="Stack" title="Herramientas y técnicas" meta={`${items.length} herramientas`} />

      <div className={styles.marquee}>
        {/* dos copias iguales: la animación corre -50% y loopea sin cortes */}
        <ul className={styles.track}>
          {items.map((it, i) => (
            <li className={styles.chip} key={`a${i}`}>{it}</li>
          ))}
          {items.map((it, i) => (
            <li className={styles.chip} key={`b${i}`} aria-hidden="true">{it}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
