# Cartografía en QGIS

Portfolio de los mapas que hago en QGIS durante la tecnicatura (TUSIGyT). El sitio es
React + Vite y arma cada lámina a partir de un archivo de datos.

[Ver el portfolio](https://camiloquirogadev.github.io/qgis-portfolio/)

![Portada del portfolio: título "Cartografía en QGIS", el stack de herramientas y el listado de materias](docs/captura.png)

## Las láminas

| | |
|---|---|
| <img src="src/assets/atlantico.jpg" width="380" alt="Batimetría del Atlántico Sur con rampa magma y perfil del transecto"> | **Batimetría del Atlántico Sur** · Geografía Física, Unidad 2<br>MDE del fondo oceánico entre Sudamérica y África con rampa magma por altitud, más el perfil batimétrico del transecto Maceió–Luanda cruzando la dorsal mesoatlántica.<br>*MDE, rampa de color por altitud, Profile Tools.* |
| <img src="src/assets/precipitacion.png" width="380" alt="Coropletas de precipitación media anual por provincia de Argentina"> | **Precipitación media anual por provincia** · Unidad 3<br>Coropletas de la variable bioclimática BIO12 (WorldClim v2.1) por provincia. El gradiente cae de este a oeste: la Mesopotamia pasa los 1.000 mm y Cuyo ronda los 200 mm.<br>*Coropletas, estadística zonal, base ArgenMap, EPSG:4326.* |
| <img src="src/assets/temperatura.png" width="380" alt="Superficie continua de temperatura interpolada por IDW sobre Misiones"> | **Temperatura media interpolada** · Unidad 4<br>Superficie continua de temperatura media mensual sobre Misiones, generada desde estaciones meteorológicas y recortada al límite provincial.<br>*Interpolación IDW potencia 2, ráster continuo, rampa viridis.* |
| <img src="src/assets/fragmentacion.png" width="380" alt="Comparación 1985 contra 2024 de la vegetación nativa en General Taboada"> | **Fragmentación de la vegetación nativa** · Unidad 5<br>El Depto. General Taboada (Santiago del Estero) en 1985 y en 2024 con datos de MapBiomas: los parches de monte se multiplicaron por 4,4 y su área media cayó un 92 %.<br>*Teledetección multitemporal, métricas de paisaje con LecoS, EPSG:5346.* |
| <img src="src/assets/moreno.jpg" width="380" alt="Mapa temático del Partido de Moreno con hidrografía, red vial y estudiantes por localidad"> | **Estudiantes de TUSIGyT en Moreno** · SIG I, Unidad 8<br>El partido de Moreno en el noroeste del AMBA, con hidrografía, red vial jerarquizada y la cantidad de estudiantes de la tecnicatura por localidad.<br>*Mapa temático, símbolos proporcionales, EPSG:5347 POSGAR 07 Faja 5.* |

## Correr en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # queda en dist/
```

## Tests

```bash
npm test
```

Chequean que `slug()` genere siempre el mismo ancla (de eso dependen el nav y los
id de cada sección) y que cada lámina de `maps.js` tenga lo que el `<Plate>`
necesita: título, imagen, epígrafe, alt y fecha ISO. Es la red para cuando sumo
un mapa nuevo.

## Cómo está armado

- `src/data/maps.js` — los mapas (esto es lo que toco para sumar uno)
- `src/components/` — cada parte (Hero, Plate, MapFrame, TitleBlock, Lightbox, etc.)
- `src/hooks/` — `useTheme` (claro/oscuro) y `useTilt` (el 3d)
- `src/styles/` — `tokens.css` (colores/fuentes/tema) y `global.css`
- `src/assets/` — las imágenes de las láminas
- `docs/` — capturas del sitio

## Sumar un mapa

1. Exporto el PNG del compositor de QGIS y lo paso a jpg (~1600px de ancho).
2. Lo dejo en `src/assets/`.
3. Agrego un objeto en `src/data/maps.js` con sus datos: título, ficha técnica (zona, SRC,
   fuente, fecha), las técnicas usadas y el epígrafe.

El `<Plate>` lo dibuja solo, alternando el lado del mapa.

## Licencia

El código, MIT: ver [LICENSE](LICENSE). Las láminas son trabajos académicos propios; si las
usás, citá la fuente.
