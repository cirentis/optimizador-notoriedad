// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.banca = {
 "sector": "Banca",
 "marcas": [
  "BBVA",
  "Sabadell",
  "CaixaBank",
  "Santander",
  "ING",
  "Bankinter",
  "Abanca"
 ],
 "marca_media": "banco medio",
 "marcas_txt": "siete bancos",
 "separado": "Bancos por separado",
 "una_marca": "un banco",
 "activos": [
  "TV",
  "Exterior",
  "Radio",
  "Diarios",
  "Digital"
 ],
 "aviso": "Exterior y digital son curvas débiles: orientativas, pero entran en el cálculo por defecto. Puedes quitarlas.",
 "limites": [
  "TV, radio y diarios tienen curva fiable. Exterior y digital son débiles: el efecto es significativo, pero su curva semanal no ajusta (R² < 0).",
  "Digital: IOPE lo mide agregado e InfoAdex no recoge search.",
  "Revistas y cine no tienen curva: la relación no se sostiene dentro de cada banco o la inversión es mínima."
 ],
 "metodo": "suelo p10: notoriedad − percentil 10 = b · inversión con arrastre",
 "periodo": "ene-2025 a mar-2026 (curvas semanales); modelos mensuales ene-2024 a mar-2026",
 "generado": "2026-12-10",
 "medios": [
  {
   "medio": "TV",
   "curva": "Sí",
   "lam": 0.5,
   "lw": 0.8521803964285746,
   "beta": 0.835799202612948,
   "p": 1.083677258021757e-36,
   "r2w": 0.3373093470243457,
   "inv_sector_M": 51.70505244163185,
   "activo": true,
   "panel": {
    "B": 97.49216996549177,
    "A": 2.98469502603088,
    "techo": 19.78046878831737,
    "x80": 436.90337180397603,
    "xm": 117.53196660909326,
    "r2": 0.6056426904146985,
    "n": 455,
    "xmax": 541.6231664749544
   },
   "bancos": {
    "B": 172.59977892655442,
    "A": 3.3751865305063062,
    "techo": 29.229735510126158,
    "x80": 773.492121596271,
    "xm": 119.05030313745229,
    "r2": 0.7805055553065202,
    "n": 455,
    "xmax": 396.7811009805849
   },
   "xm": 117.53196660909326
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 0.7386135392730675,
   "p": 1.620595726472789e-21,
   "r2w": 0.1384906596076911,
   "inv_sector_M": 3.6171986000000005,
   "activo": true,
   "panel": {
    "B": 0.28560209300069694,
    "A": 0.423936558144347,
    "techo": 1.5279646537960543,
    "x80": 1.2799029652375613,
    "xm": 9.841964230709811,
    "r2": -0.09060899700829128,
    "n": 447,
    "xmax": 57.12041860013939
   },
   "bancos": {
    "B": 0.8568062790020909,
    "A": 0.48533522922955363,
    "techo": 1.6247195710525895,
    "x80": 3.839708895712685,
    "xm": 15.567593742568631,
    "r2": 0.020524755624746316,
    "n": 260,
    "xmax": 57.12041860013939
   },
   "xm": 9.841964230709811
  },
  {
   "medio": "Radio",
   "curva": "Sí",
   "lam": 0.3,
   "lw": 0.7574180911642515,
   "beta": 1.344127574652972,
   "p": 2.651826478846328e-41,
   "r2w": 0.4053964555120406,
   "inv_sector_M": 21.605914820000002,
   "activo": true,
   "panel": {
    "B": 50.8706256096451,
    "A": 2.355101118187143,
    "techo": 10.53919451205926,
    "x80": 227.9726450082973,
    "xm": 50.84131959508024,
    "r2": 0.8387367843384467,
    "n": 447,
    "xmax": 339.1375040643007
   },
   "bancos": {
    "B": 76.30593841446766,
    "A": 2.5632140139965682,
    "techo": 12.97746009784778,
    "x80": 341.958967512446,
    "xm": 60.27327867348906,
    "r2": 0.7281067043123737,
    "n": 390,
    "xmax": 339.1375040643007
   },
   "xm": 50.84131959508024
  },
  {
   "medio": "Revistas",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 1.595353384453925,
   "p": 4.822619781291201e-07,
   "r2w": 0.0006353326151641393,
   "inv_sector_M": 2.07170772,
   "activo": false
  },
  {
   "medio": "Diarios",
   "curva": "Sí",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 0.735417571346138,
   "p": 3.989958826468941e-30,
   "r2w": 0.1971761697592544,
   "inv_sector_M": 12.51205823,
   "activo": true,
   "panel": {
    "B": 42.17309320850801,
    "A": 2.211731996012935,
    "techo": 9.131518458094668,
    "x80": 188.9953483312804,
    "xm": 28.117282599610448,
    "r2": 0.7592851696338583,
    "n": 450,
    "xmax": 120.4945520243086
   },
   "bancos": {
    "B": 34.1162775322671,
    "A": 2.077129600681769,
    "techo": 7.981525835833045,
    "x80": 152.88937247497586,
    "xm": 36.644614457032525,
    "r2": 0.679877485984183,
    "n": 320,
    "xmax": 90.97674008604558
   },
   "xm": 28.117282599610448
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.9,
   "lw": 0.9759792381800543,
   "beta": 0.4853249245504768,
   "p": 3.605159508099041e-19,
   "r2w": 0.04814182861715383,
   "inv_sector_M": 0.25526156999999744,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 0.1826179089873559,
   "p": 2.432024369652515e-32,
   "r2w": 0.1122603270847015,
   "inv_sector_M": 71.556829,
   "activo": true,
   "panel": {
    "B": 1.7864114963609423,
    "A": 0.8993971881128445,
    "techo": 2.458120879962036,
    "x80": 8.005660418326345,
    "xm": 182.151233680808,
    "r2": -0.011079797871254238,
    "n": 455,
    "xmax": 357.2822992721885
   },
   "bancos": {
    "B": 3.0318975,
    "A": 0.9967549757009213,
    "techo": 2.709475234407715,
    "x80": 13.587206451378771,
    "xm": 179.47673738373922,
    "r2": -0.01159763497285593,
    "n": 451,
    "xmax": 606.3795
   },
   "xm": 182.151233680808
  }
 ],
 "pres_ref": 4300000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 357.7,
 "pres_ref_marcas": 7
};
