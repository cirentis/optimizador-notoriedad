// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.chocolates = {
 "sector": "Chocolates",
 "marcas": [
  "Nestlé",
  "Nocilla",
  "Milka",
  "Oreo",
  "Kinder",
  "Lindt",
  "Nutella",
  "Ferrero Rocher",
  "Valor",
  "Kit Kat"
 ],
 "marca_media": "marca media",
 "marcas_txt": "diez marcas",
 "separado": "Marcas por separado",
 "una_marca": "una marca",
 "activos": [
  "TV",
  "Exterior",
  "Digital"
 ],
 "aviso": "En chocolates solo la curva de TV es fiable. Exterior y digital son orientativas: el efecto es significativo en el subsector, pero su curva no se sostiene marca a marca. Entran en el cálculo por defecto.",
 "limites": [
  "TV tiene curva de subsector fiable (R² dentro 0,31). Exterior (0,26) y digital (0,02) son orientativas: úsalas como orientación.",
  "Exterior: el modelo del subsector es sólido, pero su curva media ajusta mal (R² negativo) y llega al 80 % de su techo con muy poca inversión; en la práctica, un aporte casi fijo.",
  "Digital: suma de vídeo corto, redes y blogs de IOPE; InfoAdex no recoge search.",
  "Radio, revistas, diarios y cine no tienen curva: la relación no se sostiene dentro de cada marca.",
  "Kantar da los GRP de Ferrero (Rocher, Kinder y Nutella) y de Nestlé (Nestlé y Kit Kat) por empresa: se reparten cada mes según la inversión en TV de cada marca.",
  "Subsector de alimentación y bebidas: las marcas de chocolates del funnel IOPE. Mikado, M&M's y Suchard quedan fuera: meses sin notoriedad por medio."
 ],
 "metodo": "suelo p10: notoriedad − percentil 10 = b · inversión con arrastre",
 "periodo": "ene-2025 a mar-2026 (curvas semanales); modelos mensuales ene-2024 a mar-2026",
 "generado": "2026-12-10",
 "medios": [
  {
   "medio": "TV",
   "curva": "Sí",
   "lam": 0.3,
   "lw": 0.7574180911642515,
   "beta": 1.203501851728792,
   "p": 6.941282199269556e-32,
   "r2w": 0.3073781536008214,
   "inv_sector_M": 30.007209251938498,
   "activo": true,
   "panel": {
    "B": 21.92451830623275,
    "A": 3.4863190968929683,
    "techo": 32.66548764636725,
    "x80": 98.25297740897163,
    "xm": 47.879963047671545,
    "r2": 0.26944594725688464,
    "n": 625,
    "xmax": 219.2451830623275
   },
   "bancos": {
    "B": 14.11559410938773,
    "A": 3.42420932786916,
    "techo": 30.69836291322409,
    "x80": 63.257907415444336,
    "xm": 49.24645338925104,
    "r2": 0.1525056533655672,
    "n": 609,
    "xmax": 282.3118821877546
   },
   "xm": 47.879963047671545
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 1.300753704292393,
   "p": 6.373857770933591e-31,
   "r2w": 0.2638702589947268,
   "inv_sector_M": 2.0077775,
   "activo": true,
   "panel": {
    "B": 0.09509526273240185,
    "A": 2.159062501399419,
    "techo": 8.66301228839985,
    "x80": 0.4261618235092874,
    "xm": 4.559492481944261,
    "r2": -0.11667060808937468,
    "n": 390,
    "xmax": 19.01905254648037
   },
   "bancos": {
    "B": 0.1116088071658657,
    "A": 2.5525999202578036,
    "techo": 12.840444554124122,
    "x80": 0.5001659537483506,
    "xm": 6.863432995133914,
    "r2": -0.018397801966482996,
    "n": 185,
    "xmax": 22.32176143317314
   },
   "xm": 4.559492481944261
  },
  {
   "medio": "Radio",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 1.211763826349574,
   "p": 0.07502328587700247,
   "r2w": 0.002913049249035262,
   "inv_sector_M": 0.40147959,
   "activo": false
  },
  {
   "medio": "Revistas",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 6.826606795205445,
   "p": 0.01165421689323165,
   "r2w": 0.004983354404710922,
   "inv_sector_M": 0.10824739,
   "activo": false
  },
  {
   "medio": "Diarios",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 22.48545335148443,
   "p": 1.589300920858181e-07,
   "r2w": 0.02416506731676969,
   "inv_sector_M": 0.04131859,
   "activo": false
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 0.1753404371473419,
   "p": 0.2678155399930011,
   "r2w": 7.149299299983764e-05,
   "inv_sector_M": 0.1838259200000011,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.9,
   "lw": 0.9759792381800543,
   "beta": 0.1961880936376942,
   "p": 6.176195657172914e-25,
   "r2w": 0.01570293133237737,
   "inv_sector_M": 8.848338000000002,
   "activo": true,
   "panel": {
    "B": 0.2255379940590706,
    "A": 1.9955436726444042,
    "techo": 7.356201306331989,
    "x80": 1.0107305038875591,
    "xm": 14.854517737865308,
    "r2": -0.006550342306610668,
    "n": 385,
    "xmax": 45.10759881181412
   },
   "bancos": {
    "B": 0.5427833971102425,
    "A": 2.2606107340470145,
    "techo": 9.588943673185321,
    "x80": 2.4324404353767144,
    "xm": 18.737606248279377,
    "r2": 0.023369680463914744,
    "n": 334,
    "xmax": 108.5566794220485
   },
   "xm": 14.854517737865308
  }
 ],
 "pres_ref": 800000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 65.8,
 "pres_ref_marcas": 10
};
