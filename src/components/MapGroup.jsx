import Plate from './Plate.jsx'
import GroupHeading from './GroupHeading.jsx'
import styles from './MapGroup.module.css'

// agrupa las láminas de una misma materia bajo una cabecera.
// startOrder mantiene la numeración de animación/flip corrida entre grupos.
export default function MapGroup({ id, materia, maps, startOrder = 0, onOpen }) {
  const n = maps.length
  return (
    <section id={id} className={styles.group}>
      <GroupHeading title={materia} meta={`${n} ${n === 1 ? 'lámina' : 'láminas'}`} />

      {maps.map((map, i) => (
        <Plate
          key={map.id}
          map={map}
          index={`Lámina ${String(startOrder + i + 1).padStart(2, '0')}`}
          order={startOrder + i}
          onOpen={onOpen}
        />
      ))}
    </section>
  )
}
