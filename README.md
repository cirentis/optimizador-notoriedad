# Optimizador de notoriedad · CIRENTIS

Herramienta web gratuita para repartir un presupuesto entre medios y conseguir el máximo recuerdo publicitario. **Versión 0.7: sectores banca, seguros, automoción, teleco, energía, distribución, bebidas, alimentación, chocolates y belleza, modelos con suelo (percentil 10). Máximo por medio = mayor inversión semanal observada, mínimo por defecto la mitad del peso habitual, presupuesto de partida = lo que invierte una marca media del sector en 12 semanas, concentración en semanas de campaña y tabla de inversión necesaria para cada nivel de recuerdo.**

Todo se calcula en el navegador: los datos que se introducen no se envían ni se guardan.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La aplicación (el sector se elige en la propia página o con `?sector=banca` / `?sector=seguros`) |
| `datos_banca.js` | Curvas de respuesta por medio del sector banca |
| `datos_seguros.js` | Curvas de respuesta por medio del sector seguros |
| `datos_automocion.js` | Curvas de respuesta por medio del sector automoción |
| `datos_teleco.js` | Curvas de respuesta por medio del sector teleco (operadoras) |
| `datos_energia.js` | Curvas de respuesta por medio del sector energía |
| `datos_distribucion.js` | Curvas de respuesta por medio del sector distribución y restauración (supermercados, grandes almacenes, comercio online y restauración) |
| `datos_bebidas.js` | Curvas de respuesta por medio del subsector bebidas (cervezas, refrescos y bebidas energéticas) |
| `datos_alimentacion.js` | Curvas de respuesta por medio del subsector alimentación (12 marcas) |
| `datos_chocolates.js` | Curvas de respuesta por medio del subsector chocolates (10 marcas) |
| `datos_belleza.js` | Curvas de respuesta por medio del sector belleza (12 marcas) |
| `cirentis.png` | El logo (cabecera y pie) |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Icono de la pestaña: curva de respuesta con el punto óptimo |

## Cómo funciona

- **Una curva por medio:** recuerdo = e^(A − B / inversión semanal sostenida). Se estima con un modelo de panel de las marcas del sector (7 bancos, 11 aseguradoras (sin Direct Seguros, que apenas invierte), 18 marcas de automoción, 9 operadoras de teleco, 8 marcas de energía, 13 de distribución y restauración, 17 de bebidas (sin 1906, con notoriedad casi nula), 12 de alimentación y 10 de chocolates, con los GRP de Ferrero y Nestlé repartidos entre sus marcas según su inversión en TV, y 12 de belleza, sin J'Adore ni Cacharel), con datos de IOPE, InfoAdex y Kantar.
- **Suelo:** cada marca tiene un suelo de recuerdo (percentil 10 de su notoriedad en el medio); la publicidad explica lo que sube por encima.
- **Curvas fiables por decisión:** TV y radio en energía y TV en distribución tienen un modelo de sector sólido, pero su curva media ajusta mal porque cada marca tiene una curva muy distinta; se dan por fiables.
- **Curvas débiles:** el efecto es significativo en el sector, pero explica poco de los cambios de cada marca. Son orientativas, pero entran en el cálculo por defecto (como en la presentación); se pueden quitar en el optimizador.
- **Optimización:** programación dinámica sobre el presupuesto semanal, dentro de los límites de inversión de cada medio.
- **Límites:** por defecto, ningún medio pasa de la mayor inversión semanal observada en el sector. Mínimo por defecto: la mitad de su peso en el mix habitual del sector (se puede quitar o cambiar por un factor de la media).
- **Semanas en campaña (opcional):** si a un medio le toca menos de B por semana, se concentra en B durante W·x/B semanas; recuerdo medio = (x/B)·e^(A−1).
- **Cuánto invertir:** el optimizador se repite con presupuestos crecientes y se lee el presupuesto necesario para cada nivel de recuerdo, con el mix recomendado y con el del sector.

© CIRENTIS

## Presupuesto de partida
Cada sector arranca con lo que invierte una marca media del sector en 12 semanas: inversión total de sus marcas (InfoAdex; TV = GRP × coste por GRP, ene-25 a mar-26) ÷ número de marcas, pasada a semanas y redondeada a 0,1 M€. Banca 4,3 M€, teleco 2,7, automoción 2,5, seguros 2,2, energía 2,4, distribución 4,0, bebidas 0,9, alimentación 1,1, chocolates 0,8 y belleza 1,8. Lo calcula `opt_presref.py` (o `opt_datos.py` con el `sector.pkl` como quinto argumento) y va en `pres_ref` de cada `datos_<sector>.js`. Al cambiar de sector se carga la referencia del nuevo sector.
