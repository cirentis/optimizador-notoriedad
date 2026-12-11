// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.belleza = {
 "sector": "Belleza",
 "marcas": [
  "L'Oréal",
  "Yves Saint Laurent",
  "Garnier",
  "Dior",
  "Chanel",
  "Lancôme",
  "Rabanne",
  "Carolina Herrera",
  "Dolce & Gabbana",
  "Hugo Boss",
  "Loewe",
  "Jean Paul Gaultier"
 ],
 "marca_media": "marca media",
 "marcas_txt": "doce marcas",
 "separado": "Marcas por separado",
 "una_marca": "una marca",
 "activos": [
  "TV",
  "Exterior",
  "Revistas",
  "Digital"
 ],
 "aviso": "En belleza solo la curva de TV es fiable. Exterior, revistas y digital son orientativas: el efecto es significativo en el sector, pero explica poco de los cambios de cada marca. Entran en el cálculo por defecto.",
 "limites": [
  "TV tiene curva de sector fiable (R² dentro 0,32). Exterior (0,02), revistas (0,03) y digital (0,08) son orientativas: úsalas como orientación.",
  "Digital: suma de vídeo corto, redes y blogs de IOPE; InfoAdex no recoge search.",
  "Radio, diarios y cine no tienen curva: la relación no se sostiene dentro de cada marca.",
  "Las marcas de la hoja de perfumería del funnel IOPE. J'Adore queda fuera (InfoAdex la incluye en Dior) y Cacharel también (0,2 M€ en 15 meses, sin TV).",
  "L'Oréal incluye Elvive, Excellence Crème y Men Expert; Garnier, Fructis y Delial; Hugo Boss, Boss."
 ],
 "metodo": "suelo p10: notoriedad − percentil 10 = b · inversión con arrastre",
 "periodo": "ene-2025 a mar-2026 (curvas semanales); modelos mensuales ene-2024 a mar-2026",
 "generado": "2026-12-11",
 "medios": [
  {
   "medio": "TV",
   "curva": "Sí",
   "lam": 0.1,
   "lw": 0.5878016072274913,
   "beta": 1.103258186805407,
   "p": 9.18476477672976e-48,
   "r2w": 0.3155618635380423,
   "inv_sector_M": 70.91111286291697,
   "activo": true,
   "panel": {
    "B": 74.34197985566574,
    "A": 2.895584054519919,
    "techo": 18.09406627693017,
    "x80": 333.1576441166537,
    "xm": 99.74802757379196,
    "r2": 0.4633321312596719,
    "n": 780,
    "xmax": 1239.032997594429
   },
   "bancos": {
    "B": 392.04427746826025,
    "A": 4.549420189610131,
    "techo": 94.57755536505657,
    "x80": 1756.9151120850472,
    "xm": 119.97731184123028,
    "r2": 0.34219414669769055,
    "n": 609,
    "xmax": 1600.180724360246
   },
   "xm": 99.74802757379196
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.3943645153427576,
   "p": 2.0684206493532e-40,
   "r2w": 0.01948750616334794,
   "inv_sector_M": 19.7469758,
   "activo": true,
   "panel": {
    "B": 3.891173321918218,
    "A": 0.7976384751952874,
    "techo": 2.2202914592015035,
    "x80": 17.43798240639737,
    "xm": 30.038571175373725,
    "r2": 0.1257344798897556,
    "n": 753,
    "xmax": 111.1763806262348
   },
   "bancos": {
    "B": 4.624143000712532,
    "A": 0.8706797378236999,
    "techo": 2.3885338786665136,
    "x80": 20.722727470628314,
    "xm": 32.0968454019686,
    "r2": 0.12562242334851292,
    "n": 641,
    "xmax": 132.1183714489295
   },
   "xm": 30.038571175373725
  },
  {
   "medio": "Radio",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 4.741957887233125,
   "p": 0.03267410967463091,
   "r2w": 0.00757649653435592,
   "inv_sector_M": 8.736e-05,
   "activo": false
  },
  {
   "medio": "Revistas",
   "curva": "Débil",
   "lam": 0.3,
   "lw": 0.7574180911642515,
   "beta": 2.876314883750615,
   "p": 1.566198131424114e-40,
   "r2w": 0.02944899935883848,
   "inv_sector_M": 7.262184129999999,
   "activo": true,
   "panel": {
    "B": 3.9458660658591906,
    "A": 0.9866458011647677,
    "techo": 2.6822226589727984,
    "x80": 17.683083569388003,
    "xm": 9.516633811115277,
    "r2": 0.18517234160132934,
    "n": 756,
    "xmax": 56.36951522655987
   },
   "bancos": {
    "B": 3.07793625,
    "A": 1.103129702418893,
    "techo": 3.0135828979384387,
    "x80": 13.793525431823662,
    "xm": 13.205891099598654,
    "r2": 0.08447147775491015,
    "n": 528,
    "xmax": 61.558725
   },
   "xm": 9.516633811115277
  },
  {
   "medio": "Diarios",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 3.215441804005255,
   "p": 1.577367759948568e-06,
   "r2w": 0.002284090628430986,
   "inv_sector_M": 0.8197913,
   "activo": false
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 1.378810732661497,
   "p": 4.858073730550849e-11,
   "r2w": 0.0154375740243571,
   "inv_sector_M": 0.3225835799999989,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.711103239012674,
   "p": 5.190504440168832e-49,
   "r2w": 0.07791294952708107,
   "inv_sector_M": 15.573832,
   "activo": true,
   "panel": {
    "B": 14.07403737076967,
    "A": 1.4698461060395827,
    "techo": 4.348565871541686,
    "x80": 63.07167421097434,
    "xm": 24.27419468849597,
    "r2": 0.4061597245971986,
    "n": 505,
    "xmax": 140.7403737076967
   },
   "bancos": {
    "B": 9.669054520257498,
    "A": 1.422287460747368,
    "techo": 4.146594772816341,
    "x80": 43.33109544645746,
    "xm": 25.64196155503694,
    "r2": 0.23264420749495318,
    "n": 384,
    "xmax": 101.7795212658684
   },
   "xm": 24.27419468849597
  }
 ],
 "pres_ref": 1800000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 147.9,
 "pres_ref_marcas": 12
};
