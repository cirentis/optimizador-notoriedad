# Optimizador de notoriedad · CIRENTIS

Herramienta web gratuita para repartir un presupuesto entre medios y conseguir el máximo recuerdo publicitario. **Versión 0.7: sectores banca, seguros, automoción, teleco y energía, modelos con suelo (percentil 10). Máximo por medio = mayor inversión semanal observada, mínimo por defecto la mitad del peso habitual, concentración en semanas de campaña y tabla de inversión necesaria para cada nivel de recuerdo.**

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
| `cirentis.png` | El logo (cabecera y pie) |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Icono de la pestaña: curva de respuesta con el punto óptimo |

## Cómo funciona

- **Una curva por medio:** recuerdo = e^(A − B / inversión semanal sostenida). Se estima con un modelo de panel de las marcas del sector (7 bancos, 12 aseguradoras, 18 marcas de automoción, 9 operadoras de teleco y 8 marcas de energía), con datos de IOPE, InfoAdex y Kantar.
- **Suelo:** cada marca tiene un suelo de recuerdo (percentil 10 de su notoriedad en el medio); la publicidad explica lo que sube por encima.
- **Curvas débiles:** el efecto es significativo en el sector, pero explica poco de los cambios de cada marca. Son orientativas, pero entran en el cálculo por defecto (como en la presentación); se pueden quitar en el optimizador.
- **Optimización:** programación dinámica sobre el presupuesto semanal, dentro de los límites de inversión de cada medio.
- **Límites:** por defecto, ningún medio pasa de la mayor inversión semanal observada en el sector. Mínimo por defecto: la mitad de su peso en el mix habitual del sector (se puede quitar o cambiar por un factor de la media).
- **Semanas en campaña (opcional):** si a un medio le toca menos de B por semana, se concentra en B durante W·x/B semanas; recuerdo medio = (x/B)·e^(A−1).
- **Cuánto invertir:** el optimizador se repite con presupuestos crecientes y se lee el presupuesto necesario para cada nivel de recuerdo, con el mix recomendado y con el del sector.

© CIRENTIS
