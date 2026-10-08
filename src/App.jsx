import { useCallback, useEffect, useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import Tools from './components/Tools.jsx'
import MapGroup from './components/MapGroup.jsx'
import AtlasTeaser from './components/AtlasTeaser.jsx'
import Footer from './components/Footer.jsx'
import Lightbox from './components/Lightbox.jsx'
import Atlas from './components/Atlas.jsx'
import { maps } from './data/maps.js'
import { materiaNav } from './lib/nav.js'
import { slug } from './lib/slug.js'

// agrupo las láminas por materia, respetando el orden del array
function groupByMateria(items) {
  const groups = []
  for (const m of items) {
    let g = groups.find((x) => x.materia === m.materia)
    if (!g) {
      g = { materia: m.materia, maps: [], startOrder: 0 }
      groups.push(g)
    }
    g.maps.push(m)
  }
  // dentro de cada materia: más nuevo primero (fecha descendente)
  for (const g of groups) {
    g.maps.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
  }
  // startOrder corrido para mantener el flip/animación entre grupos
  let order = 0
  for (const g of groups) {
    g.startOrder = order
    order += g.maps.length
  }
  return groups
}

const groups = groupByMateria(maps)

// hash router simple: #/atlas es una página; #<ancla> salta a una sección.
// uso hash para que ande en GitHub Pages sin reescrituras del server.
function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#/, ''))
  useEffect(() => {
    const onChange = () => setRoute(window.location.hash.replace(/^#/, ''))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export default function App() {
  const route = useHashRoute()

  // lightbox: null = cerrado, { src, caption } = abierto
  const [lightbox, setLightbox] = useState(null)
  const openLightbox = useCallback((src, caption) => setLightbox({ src, caption }), [])
  const closeLightbox = useCallback(() => setLightbox(null), [])

  // al cambiar de ruta/ancla: páginas y home van arriba; anclas hacen scroll a la sección.
  // reajusto varias veces: las imágenes pesan y, al cargar, empujan el layout hacia abajo.
  useEffect(() => {
    if (route === '' || route === '/' || route.startsWith('/')) {
      window.scrollTo(0, 0)
      return
    }
    const el = document.getElementById(route)
    if (!el) return
    let n = 0
    let timer
    const align = () => {
      el.scrollIntoView({ behavior: n === 0 ? 'smooth' : 'auto', block: 'start' })
      n += 1
      if (n < 10) timer = setTimeout(align, 150)
    }
    timer = setTimeout(align, 0)
    return () => clearTimeout(timer)
  }, [route])

  if (route === '/atlas') {
    return <Atlas nav={materiaNav} />
  }

  return (
    <>
      <div className="wrap">
        <TopBar nav={materiaNav} />
        <Hero />
        <Tools />
        <main>
          {groups.map((g) => (
            <MapGroup
              key={g.materia}
              id={slug(g.materia)}
              materia={g.materia}
              maps={g.maps}
              startOrder={g.startOrder}
              onOpen={openLightbox}
            />
          ))}
          <AtlasTeaser />
        </main>
        <Footer />
      </div>

      <Lightbox data={lightbox} onClose={closeLightbox} />
    </>
  )
}
