// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.alimentacion = {
 "sector": "Alimentación",
 "marcas": [
  "Cola Cao",
  "Puleva",
  "Casa Tarradellas",
  "Danone",
  "Nescafé",
  "Pascual",
  "Nespresso",
  "Gallina Blanca",
  "El Pozo",
  "Campofrío",
  "Navidul",
  "Calvo"
 ],
 "marca_media": "marca media",
 "marcas_txt": "doce marcas",
 "separado": "Marcas por separado",
 "una_marca": "una marca",
 "activos": [
  "TV",
  "Exterior",
  "Radio",
  "Digital"
 ],
 "aviso": "En alimentación solo la curva de TV es fiable. Exterior, radio y digital son orientativas: el efecto es significativo en el subsector, pero explica poco de los cambios de cada marca. Entran en el cálculo por defecto.",
 "limites": [
  "TV tiene curva de subsector fiable (R² dentro 0,20). Exterior (0,03), radio (0,01) y digital (0,01) son orientativas: úsalas como orientación.",
  "Digital: suma de vídeo corto, redes y blogs de IOPE; InfoAdex no recoge search.",
  "Revistas, diarios y cine no tienen curva: la relación no se sostiene dentro de cada marca.",
  "Subsector de alimentación y bebidas: las marcas de alimentación del funnel IOPE. La Asturiana y Dr. Oetker quedan fuera: meses con notoriedad nula. Cola Cao: GRP de Nutrexpa en Kantar."
 ],
 "metodo": "suelo p10: notoriedad − percentil 10 = b · inversión con arrastre",
 "periodo": "ene-2025 a mar-2026 (curvas semanales); modelos mensuales ene-2024 a mar-2026",
 "generado": "2026-12-10",
 "medios": [
  {
   "medio": "TV",
   "curva": "Sí",
   "lam": 0.4,
   "lw": 0.8094083685794372,
   "beta": 1.139770517382175,
   "p": 1.055626363616984e-59,
   "r2w": 0.1989443615232451,
   "inv_sector_M": 48.73455057671317,
   "activo": true,
   "panel": {
    "B": 12.73267597538314,
    "A": 2.9559549482586114,
    "techo": 19.220068129571207,
    "x80": 57.06047026855007,
    "xm": 63.1875389299475,
    "r2": 0.2792492855261981,
    "n": 768,
    "xmax": 181.895371076902
   },
   "bancos": {
    "B": 14.645641782439393,
    "A": 3.0100644635299503,
    "techo": 20.28870776480715,
    "x80": 65.63327372081115,
    "xm": 64.168645456262,
    "r2": 0.4464063128693849,
    "n": 763,
    "xmax": 266.2843960443526
   },
   "xm": 63.1875389299475
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.9,
   "lw": 0.9759792381800543,
   "beta": 0.5092842623015084,
   "p": 6.139089365848106e-27,
   "r2w": 0.02671636945780129,
   "inv_sector_M": 2.0228980300000003,
   "activo": true,
   "panel": {
    "B": 1.4144027996064374,
    "A": 1.7555397678084932,
    "techo": 5.786570303523279,
    "x80": 6.338533160722215,
    "xm": 3.630191669372505,
    "r2": 0.11846055932526112,
    "n": 498,
    "xmax": 11.3152223968515
   },
   "bancos": {
    "B": 4.38028755,
    "A": 2.011303161727364,
    "techo": 7.473049596815623,
    "x80": 19.629908747988384,
    "xm": 7.791603213544437,
    "r2": 0.08829378790836284,
    "n": 169,
    "xmax": 23.67723
   },
   "xm": 3.630191669372505
  },
  {
   "medio": "Radio",
   "curva": "Débil",
   "lam": 0.6,
   "lw": 0.8888001816734287,
   "beta": 0.8526349403301353,
   "p": 1.318111150272359e-20,
   "r2w": 0.0109887367788856,
   "inv_sector_M": 4.64354493,
   "activo": true,
   "panel": {
    "B": 14.213603887201623,
    "A": 2.7296294590545296,
    "techo": 15.327206609931283,
    "x80": 63.69713040547323,
    "xm": 7.6009099261374935,
    "r2": 0.36396597380697115,
    "n": 559,
    "xmax": 51.68583231709681
   },
   "bancos": {
    "B": 5.701159120364426,
    "A": 2.534690663833158,
    "techo": 12.612528733242875,
    "x80": 25.54928917634994,
    "xm": 27.49198309716751,
    "r2": 0.13084015031624607,
    "n": 130,
    "xmax": 63.34621244849362
   },
   "xm": 7.6009099261374935
  },
  {
   "medio": "Revistas",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 2.027178305438916,
   "p": 0.03220217565598384,
   "r2w": 0.001975858121261961,
   "inv_sector_M": 0.30930488999999994,
   "activo": false
  },
  {
   "medio": "Diarios",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 1.036470403606522,
   "p": 0.0006706617587016997,
   "r2w": 0.007969043173620172,
   "inv_sector_M": 0.67081488,
   "activo": false
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.9,
   "lw": 0.9759792381800543,
   "beta": 0.209020245853561,
   "p": 1.917102963222895e-05,
   "r2w": 0.01460549186694256,
   "inv_sector_M": 0.5630900400000086,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.6,
   "lw": 0.8888001816734287,
   "beta": 0.5424825432970729,
   "p": 2.397363724723199e-28,
   "r2w": 0.007970739318147345,
   "inv_sector_M": 12.511834999999998,
   "activo": true,
   "panel": {
    "B": 35.18613665405187,
    "A": 3.0487596213897725,
    "techo": 21.089169637648872,
    "x80": 157.68386066647327,
    "xm": 20.118786547250533,
    "r2": 0.13516653304627813,
    "n": 611,
    "xmax": 109.9566770439121
   },
   "bancos": {
    "B": 55.82069614371326,
    "A": 3.7139713397181047,
    "techo": 41.01637346208893,
    "x80": 250.15599068382588,
    "xm": 20.592168450746243,
    "r2": 0.21948390911393512,
    "n": 577,
    "xmax": 84.5768123389595
   },
   "xm": 20.118786547250533
  }
 ],
 "pres_ref": 1100000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 90.9,
 "pres_ref_marcas": 12
};
