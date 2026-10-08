import { useCallback, useEffect, useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import Plate from './components/Plate.jsx'
import Footer from './components/Footer.jsx'
import Lightbox from './components/Lightbox.jsx'
import Atlas from './components/Atlas.jsx'
import { maps } from './data/maps.js'

// hash router simple: #/atlas muestra el atlas, cualquier otra cosa el portafolio.
// uso hash para que ande en GitHub Pages sin reescrituras del server.
function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#/, ''))
  useEffect(() => {
    const onChange = () => {
      setRoute(window.location.hash.replace(/^#/, ''))
      window.scrollTo(0, 0)
    }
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

  if (route === '/atlas') {
    return <Atlas />
  }

  return (
    <>
      <div className="wrap">
        <TopBar nav={{ href: '#/atlas', label: 'Atlas de provincias' }} />
        <Hero />
        <main>
          {maps.map((map, i) => (
            <Plate key={map.id} map={map} order={i} onOpen={openLightbox} />
          ))}
        </main>
        <Footer />
      </div>

      <Lightbox data={lightbox} onClose={closeLightbox} />
    </>
  )
}
