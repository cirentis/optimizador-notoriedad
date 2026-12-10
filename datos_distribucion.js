// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.distribucion = {
 "sector": "Distribución y restauración",
 "marcas": [
  "El Corte Inglés",
  "Lidl",
  "McDonald's",
  "Amazon",
  "Burger King",
  "Aldi",
  "Carrefour",
  "MediaMarkt",
  "Vinted",
  "Dia",
  "Domino's",
  "Glovo",
  "Wallapop"
 ],
 "marca_media": "marca media",
 "marcas_txt": "trece marcas",
 "separado": "Marcas por separado",
 "una_marca": "una marca",
 "activos": [
  "TV",
  "Exterior",
  "Radio",
  "Diarios",
  "Digital"
 ],
 "aviso": "En distribución y restauración solo la curva de TV es fiable. Exterior, radio, diarios y digital son orientativas: el efecto es significativo en el sector, pero explica poco de los cambios de cada marca. Entran en el cálculo por defecto.",
 "limites": [
  "TV tiene un modelo de sector sólido (R² dentro 0,24). Su curva media ajusta mal (R² 0,08) porque cada marca tiene una curva muy distinta, como en otros sectores; se da por fiable.",
  "Exterior, radio, diarios y digital son orientativas (R² dentro entre 0,01 y 0,07): úsalas como orientación.",
  "Digital: suma de vídeo corto, redes y blogs de IOPE; InfoAdex no recoge search.",
  "Revistas y cine no tienen curva: la relación no se sostiene dentro de cada marca.",
  "Sin campañas conjuntas con fabricantes. El Corte Inglés incluye Hipercor; Carrefour, Classic y Extra."
 ],
 "metodo": "suelo p10: notoriedad − percentil 10 = b · inversión con arrastre",
 "periodo": "ene-2025 a mar-2026 (curvas semanales); modelos mensuales ene-2024 a mar-2026",
 "generado": "2026-12-10",
 "medios": [
  {
   "medio": "TV",
   "curva": "Sí",
   "lam": 0.1,
   "lw": 0.5878016072274913,
   "beta": 1.381910238739558,
   "p": 2.178055586108548e-73,
   "r2w": 0.2399863750303021,
   "inv_sector_M": 131.5349736981227,
   "activo": true,
   "panel": {
    "B": 32.34403486698045,
    "A": 2.0181440735185845,
    "techo": 7.52434733150513,
    "x80": 144.9472085412705,
    "xm": 157.46719327778442,
    "r2": 0.08376422604911404,
    "n": 840,
    "xmax": 718.7563303773434
   },
   "bancos": {
    "B": 19.310967593996086,
    "A": 1.982694985919672,
    "techo": 7.262288401006295,
    "x80": 86.54055866846092,
    "xm": 151.34644848123142,
    "r2": 0.09576917557074172,
    "n": 830,
    "xmax": 965.5483796998043
   },
   "xm": 157.46719327778442
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 0.7146556601774616,
   "p": 2.277774343626359e-48,
   "r2w": 0.07080418597876795,
   "inv_sector_M": 23.789932629999996,
   "activo": true,
   "panel": {
    "B": 20.87747980073332,
    "A": 1.9743573755118697,
    "techo": 7.201989991280866,
    "x80": 93.56075798639424,
    "xm": 34.296270476541494,
    "r2": 0.22537835267474193,
    "n": 742,
    "xmax": 154.6479985239505
   },
   "bancos": {
    "B": 19.33099981549381,
    "A": 1.9058814692948156,
    "techo": 6.72533319035518,
    "x80": 86.63033146888354,
    "xm": 45.13212928511341,
    "r2": 0.42517456246970076,
    "n": 516,
    "xmax": 154.6479985239505
   },
   "xm": 34.296270476541494
  },
  {
   "medio": "Radio",
   "curva": "Débil",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.688523036400782,
   "p": 7.56247825028777e-46,
   "r2w": 0.02596272273664957,
   "inv_sector_M": 30.499772900000007,
   "activo": true,
   "panel": {
    "B": 42.0738982528821,
    "A": 1.252916599350261,
    "techo": 3.5005377492985095,
    "x80": 188.55081406156168,
    "xm": 42.49694669116059,
    "r2": -0.09911833954883842,
    "n": 718,
    "xmax": 205.2385280628395
   },
   "bancos": {
    "B": 3.8937785529256597,
    "A": 0.8177067964079495,
    "techo": 2.265299084620991,
    "x80": 17.44965754104544,
    "xm": 53.97811688659987,
    "r2": 0.11370311945321498,
    "n": 520,
    "xmax": 194.688927646283
   },
   "xm": 42.49694669116059
  },
  {
   "medio": "Revistas",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 3.082281213988913,
   "p": 2.167151992652044e-05,
   "r2w": 0.002040335510942393,
   "inv_sector_M": 1.8075305300000002,
   "activo": false
  },
  {
   "medio": "Diarios",
   "curva": "Débil",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 1.821966817834918,
   "p": 1.804446287353917e-11,
   "r2w": 0.005442117295644157,
   "inv_sector_M": 7.55428063,
   "activo": true,
   "panel": {
    "B": 8.6973549,
    "A": 0.1596367029577564,
    "techo": 1.173084615396725,
    "x80": 38.9765012198502,
    "xm": 22.7538573192771,
    "r2": 0.46235802536932336,
    "n": 332,
    "xmax": 289.91183
   },
   "bancos": {
    "B": 1.44955915,
    "A": 1.0717712311530874,
    "techo": 2.9205478868231105,
    "x80": 6.4960835366417,
    "xm": 55.05685076175365,
    "r2": -0.04056482275723661,
    "n": 130,
    "xmax": 289.91183
   },
   "xm": 22.7538573192771
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.9,
   "lw": 0.9759792381800543,
   "beta": 0.7045574051138552,
   "p": 3.224394478289807e-29,
   "r2w": 0.05633719756492287,
   "inv_sector_M": 1.739513380000006,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 1.047273338527396,
   "p": 2.837131149118228e-37,
   "r2w": 0.07319814837494892,
   "inv_sector_M": 90.620376,
   "activo": true,
   "panel": {
    "B": 4.925075,
    "A": 0.7537391009809578,
    "techo": 2.1249305106709326,
    "x80": 22.07133018630224,
    "xm": 118.76851376146791,
    "r2": 0.05786537842272432,
    "n": 763,
    "xmax": 985.015
   },
   "bancos": {
    "B": 4.455367691161456,
    "A": 0.9230523183348683,
    "techo": 2.5169612439896922,
    "x80": 19.966374403030933,
    "xm": 107.84699638391413,
    "r2": -0.030796067023055596,
    "n": 825,
    "xmax": 891.0735382322912
   },
   "xm": 118.76851376146791
  }
 ],
 "pres_ref": 4000000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 337.1,
 "pres_ref_marcas": 13
};
