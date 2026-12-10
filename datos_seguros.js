// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.seguros = {
 "sector": "Seguros",
 "marcas": [
  "Línea Directa",
  "Mutua Madrileña",
  "Mapfre",
  "Occident",
  "Santa Lucía",
  "Adeslas",
  "AXA",
  "Ocaso",
  "Verti",
  "Allianz",
  "DKV"
 ],
 "marca_media": "aseguradora media",
 "marcas_txt": "once aseguradoras",
 "separado": "Aseguradoras por separado",
 "una_marca": "una aseguradora",
 "activos": [
  "TV",
  "Exterior",
  "Radio",
  "Digital"
 ],
 "aviso": "En seguros solo la curva de TV es fiable. Radio, digital y exterior son curvas débiles: el efecto es significativo en el sector, pero explica poco de los cambios de cada aseguradora. Entran en el cálculo por defecto, pero son orientativas.",
 "limites": [
  "Solo TV tiene curva fiable (R² dentro 0,39). Radio, digital y exterior son débiles (R² dentro entre 0,01 y 0,02): úsalas como orientación.",
  "Exterior: la curva es casi plana (techo 2,1 pts, el 80 % con 1,4 k€ a la semana), así que es casi un aporte fijo si se activa.",
  "Diarios, revistas y cine no tienen curva: la inversión del sector es mínima.",
  "Direct Seguros queda fuera del sector: apenas invierte (0,6 M€ en 15 meses) y su notoriedad es casi toda suelo."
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
   "beta": 0.7182986877064513,
   "p": 1.689412548823441e-56,
   "r2w": 0.3910753238606405,
   "inv_sector_M": 69.973093651187,
   "activo": true,
   "panel": {
    "B": 28.720321409604058,
    "A": 2.462866023915318,
    "techo": 11.738405927942775,
    "x80": 128.70782615251474,
    "xm": 105.92618310569097,
    "r2": 0.3349859349110056,
    "n": 637,
    "xmax": 522.187661992801
   },
   "bancos": {
    "B": 21.714147170897107,
    "A": 2.5190108187216618,
    "techo": 12.416308607001639,
    "x80": 97.31021597088993,
    "xm": 105.05841974016201,
    "r2": 0.1693935270867315,
    "n": 637,
    "xmax": 434.2829434179422
   },
   "xm": 105.92618310569097
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 1.916359517639546,
   "p": 1.255500621662252e-11,
   "r2w": 0.01949727702207229,
   "inv_sector_M": 2.87890885,
   "activo": true,
   "panel": {
    "B": 0.3136022,
    "A": 0.7179098245093589,
    "techo": 2.0501435693131547,
    "x80": 1.405383208042678,
    "xm": 7.628979279999983,
    "r2": -0.12961545004305752,
    "n": 375,
    "xmax": 62.72044
   },
   "bancos": {
    "B": 9.1375910940133,
    "A": 0.8132021383617294,
    "techo": 2.2551176360612226,
    "x80": 40.94938455625189,
    "xm": 14.933321035966008,
    "r2": 0.08091565369201437,
    "n": 65,
    "xmax": 18.45977998790566
   },
   "xm": 7.628979279999983
  },
  {
   "medio": "Radio",
   "curva": "Débil",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 0.3556402693789031,
   "p": 1.352886859629431e-49,
   "r2w": 0.01486485840828458,
   "inv_sector_M": 28.03867487,
   "activo": true,
   "panel": {
    "B": 4.874571416596645,
    "A": 1.6734302961919398,
    "techo": 5.330421395872756,
    "x80": 21.845002411621266,
    "xm": 49.20039710077381,
    "r2": 0.12330181762168924,
    "n": 552,
    "xmax": 139.2734690456184
   },
   "bancos": {
    "B": 2.2442563250000003,
    "A": 1.6053178351033757,
    "techo": 4.979441992717332,
    "x80": 10.05745544418557,
    "xm": 54.11207558630535,
    "r2": 0.12346968876681019,
    "n": 504,
    "xmax": 224.4256325
   },
   "xm": 49.20039710077381
  },
  {
   "medio": "Revistas",
   "curva": "No",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 2.1389126194925,
   "p": 3.785410358436413e-21,
   "r2w": 0.04779845333990945,
   "inv_sector_M": 0.6429184000000001,
   "activo": false
  },
  {
   "medio": "Diarios",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 3.848074145118298,
   "p": 1.191596492402683e-07,
   "r2w": 0.0002453345244237119,
   "inv_sector_M": 0.9706677200000002,
   "activo": false
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.9,
   "lw": 0.9759792381800543,
   "beta": 0.5372102244968315,
   "p": 2.282927325138268e-21,
   "r2w": 0.09112383145432985,
   "inv_sector_M": 0.9474576899999989,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.6,
   "lw": 0.8888001816734287,
   "beta": 0.3660848226668932,
   "p": 2.256283343744306e-29,
   "r2w": 0.008769033760054489,
   "inv_sector_M": 27.962886,
   "activo": true,
   "panel": {
    "B": 3.3707451492240104,
    "A": 0.8101437557941684,
    "techo": 2.2482311597027547,
    "x80": 15.105725123454922,
    "xm": 44.16522956812574,
    "r2": 0.06546730534119771,
    "n": 629,
    "xmax": 337.074514922401
   },
   "bancos": {
    "B": 2.5216332626992046,
    "A": 0.9298174338062878,
    "techo": 2.5340465041599196,
    "x80": 11.300498032983613,
    "xm": 46.34612277941961,
    "r2": -0.03950822320232783,
    "n": 547,
    "xmax": 504.3266525398409
   },
   "xm": 44.16522956812574
  }
 ],
 "pres_ref": 2200000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 182.9,
 "pres_ref_marcas": 11
};
