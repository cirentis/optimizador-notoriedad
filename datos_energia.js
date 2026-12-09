// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.energia = {
 "sector": "Energía",
 "marcas": [
  "Iberdrola",
  "Repsol",
  "Endesa",
  "Cepsa/Moeve",
  "Naturgy",
  "TotalEnergies",
  "BP",
  "Factor Energía"
 ],
 "marca_media": "marca media",
 "marcas_txt": "ocho marcas",
 "separado": "Marcas por separado",
 "una_marca": "una marca",
 "activos": [
  "TV",
  "Exterior",
  "Radio",
  "Diarios",
  "Digital"
 ],
 "aviso": "En energía ninguna curva es fiable todavía. TV, radio y exterior tienen un efecto sólido en el sector, pero su curva semanal ajusta mal (R² de la curva < 0,2): llegan al techo con poca inversión. Diarios y digital son débiles. Todas entran en el cálculo por defecto, pero son orientativas.",
 "limites": [
  "TV (R² dentro 0,36), radio (0,16) y exterior (0,10) tienen un modelo de sector fiable, pero la curva semanal ajusta mal (R² de la curva 0,09, 0,04 y −0,06). Diarios y digital son débiles (R² dentro 0,03 y 0,04). Úsalas como orientación.",
  "Cepsa y Moeve van juntas (Cepsa se llama Moeve desde oct-2024). Su suelo sale de los 27 meses, como en el resto: el salto de recuerdo desde el lanzamiento de Moeve (nov-24) se atribuye a su publicidad. Holaluz y EDP quedan fuera: no tienen GRP en Kantar.",
  "Digital: suma de vídeo corto, redes y blogs de IOPE; InfoAdex no recoge search.",
  "Revistas y cine no tienen curva: la relación no se sostiene dentro de cada marca o la inversión es mínima."
 ],
 "metodo": "suelo p10: notoriedad − percentil 10 = b · inversión con arrastre",
 "periodo": "ene-2025 a mar-2026 (curvas semanales); modelos mensuales ene-2024 a mar-2026",
 "generado": "2026-12-09",
 "medios": [
  {
   "medio": "TV",
   "curva": "Débil",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.4599261123965141,
   "p": 1.816162204973757e-53,
   "r2w": 0.3563749879200981,
   "inv_sector_M": 25.172865566218302,
   "activo": true,
   "panel": {
    "B": 5.614315756069466,
    "A": 1.4674581938790383,
    "techo": 4.33819426638549,
    "x80": 25.160107576507627,
    "xm": 72.67268899090153,
    "r2": 0.08593792850728033,
    "n": 449,
    "xmax": 280.7157878034733
   },
   "bancos": {
    "B": 18.317997991566656,
    "A": 1.7217910283644786,
    "techo": 5.594539475484231,
    "x80": 82.09064471584473,
    "xm": 72.75364271244997,
    "r2": 0.1701823646451135,
    "n": 423,
    "xmax": 333.0545089375756
   },
   "xm": 72.67268899090153
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.9,
   "lw": 0.9759792381800543,
   "beta": 0.2600881026985221,
   "p": 8.648114094392645e-30,
   "r2w": 0.100913188331537,
   "inv_sector_M": 5.914729309999997,
   "activo": true,
   "panel": {
    "B": 0.2310700564388371,
    "A": 1.4638688846184025,
    "techo": 4.322651056910679,
    "x80": 1.035521999528752,
    "xm": 13.477367611573872,
    "r2": -0.06312848453670217,
    "n": 416,
    "xmax": 46.21401128776742
   },
   "bancos": {
    "B": 5.57994354305789,
    "A": 1.55017427618565,
    "techo": 4.712291351195955,
    "x80": 25.00607124962684,
    "xm": 19.455723343864612,
    "r2": 0.15710300108937691,
    "n": 260,
    "xmax": 92.99905905096483
   },
   "xm": 13.477367611573872
  },
  {
   "medio": "Radio",
   "curva": "Débil",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.3238420737299541,
   "p": 1.380813743106778e-39,
   "r2w": 0.1552244543318845,
   "inv_sector_M": 19.967855390000004,
   "activo": true,
   "panel": {
    "B": 120.3957899378832,
    "A": 2.6208223266450554,
    "techo": 13.74702348203746,
    "x80": 539.5441151169688,
    "xm": 47.01188178817545,
    "r2": 0.04439586615391322,
    "n": 447,
    "xmax": 122.2292283633332
   },
   "bancos": {
    "B": 0.590577716678509,
    "A": 0.8518264067985903,
    "techo": 2.3439239034717243,
    "x80": 2.6466268606029,
    "xm": 44.502554334882234,
    "r2": -0.0334369356081079,
    "n": 447,
    "xmax": 118.1155433357018
   },
   "xm": 47.01188178817545
  },
  {
   "medio": "Revistas",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 6.161563980973184,
   "p": 8.159380380735907e-11,
   "r2w": 0.008270450051850833,
   "inv_sector_M": 0.62100042,
   "activo": false
  },
  {
   "medio": "Diarios",
   "curva": "Débil",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 0.4325873445647569,
   "p": 1.308118807132466e-29,
   "r2w": 0.03320247282930848,
   "inv_sector_M": 6.10609625,
   "activo": true,
   "panel": {
    "B": 37.3522843126186,
    "A": 2.4312624908969043,
    "techo": 11.373231621403207,
    "x80": 167.39127836153614,
    "xm": 19.09117551284521,
    "r2": 0.3335240137989526,
    "n": 398,
    "xmax": 71.831315985805
   },
   "bancos": {
    "B": 24.035049412499998,
    "A": 2.148677032274789,
    "techo": 8.573508416077694,
    "x80": 107.71115396768113,
    "xm": 27.32103760990737,
    "r2": 0.6371760059083976,
    "n": 246,
    "xmax": 111.7909275
   },
   "xm": 19.09117551284521
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 0.5295050924175008,
   "p": 0.004477819068914124,
   "r2w": 0.004888461341025514,
   "inv_sector_M": 1.15239506,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.2124317537929944,
   "p": 6.363208595788431e-36,
   "r2w": 0.04323080411995197,
   "inv_sector_M": 45.439160000000015,
   "activo": true,
   "panel": {
    "B": 5.281563307882821,
    "A": 1.2326538801752724,
    "techo": 3.4303211281927792,
    "x80": 23.668904060981898,
    "xm": 122.92154511420455,
    "r2": 0.024123769589566746,
    "n": 390,
    "xmax": 352.1042205255213
   },
   "bancos": {
    "B": 3.171282666573916,
    "A": 1.2299186943865237,
    "techo": 3.4209513824312707,
    "x80": 14.211849940975506,
    "xm": 119.94790282834404,
    "r2": -0.05999828424722953,
    "n": 386,
    "xmax": 634.2565333147833
   },
   "xm": 122.92154511420455
  }
 ],
 "pres_ref": 2400000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 199.8,
 "pres_ref_marcas": 8
};
