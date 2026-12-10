// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.teleco = {
 "sector": "Teleco",
 "marcas": [
  "Movistar",
  "Vodafone",
  "Lowi",
  "Orange",
  "Jazztel",
  "O2",
  "Digi",
  "MásMóvil",
  "Yoigo"
 ],
 "marca_media": "operadora media",
 "marcas_txt": "nueve operadoras",
 "separado": "Operadoras por separado",
 "una_marca": "una operadora",
 "activos": [
  "TV",
  "Exterior",
  "Radio",
  "Diarios",
  "Digital"
 ],
 "aviso": "En teleco solo la curva de TV es fiable. Exterior, radio, diarios y digital son curvas débiles: el efecto es significativo en el sector, pero explica poco de los cambios de cada operadora. Entran en el cálculo por defecto, pero son orientativas.",
 "limites": [
  "Solo TV tiene curva fiable (R² dentro 0,23). Exterior, radio, diarios y digital son débiles (R² dentro entre 0,00 y 0,03): úsalas como orientación.",
  "Solo operadoras (marca principal, sin co-brandings ni submarcas como Movistar Plus+ u Orange TV). Las plataformas (Netflix, Prime Video…) quedan fuera.",
  "Digital: IOPE lo mide agregado e InfoAdex no recoge search.",
  "Revistas y cine no tienen curva: el efecto no es significativo o la inversión es mínima."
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
   "beta": 1.090629950742441,
   "p": 9.323602724473414e-37,
   "r2w": 0.2325243994265585,
   "inv_sector_M": 66.22442350319454,
   "activo": true,
   "panel": {
    "B": 31.81849864531588,
    "A": 1.5306836424726362,
    "techo": 4.621335083559412,
    "x80": 142.59205994490995,
    "xm": 113.966276484571,
    "r2": 0.3104379933098609,
    "n": 585,
    "xmax": 795.462466132897
   },
   "bancos": {
    "B": 13.475464027238354,
    "A": 1.5094614997735454,
    "techo": 4.524293804974961,
    "x80": 60.38921558733946,
    "xm": 120.1923205948056,
    "r2": 0.1512406067019646,
    "n": 556,
    "xmax": 2695.092805447671
   },
   "xm": 113.966276484571
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.5,
   "lw": 0.8521803964285746,
   "beta": 0.8369763411632313,
   "p": 1.889850498373967e-19,
   "r2w": 0.01896523339187873,
   "inv_sector_M": 7.1365682,
   "activo": true,
   "panel": {
    "B": 20.077542564730788,
    "A": 1.1346317705356725,
    "techo": 3.1100281280386874,
    "x80": 89.97590316405552,
    "xm": 16.147125368480978,
    "r2": 0.6850044723632782,
    "n": 507,
    "xmax": 138.4658107912468
   },
   "bancos": {
    "B": 13.935466196218302,
    "A": 1.0636389288557633,
    "techo": 2.8968934215291084,
    "x80": 62.45067856160312,
    "xm": 29.143081721443625,
    "r2": 0.46852695181347637,
    "n": 260,
    "xmax": 146.6891178549295
   },
   "xm": 16.147125368480978
  },
  {
   "medio": "Radio",
   "curva": "Débil",
   "lam": 0.4,
   "lw": 0.8094083685794372,
   "beta": 1.241802870589218,
   "p": 8.73214717375816e-23,
   "r2w": 0.02966701562006578,
   "inv_sector_M": 7.99096878,
   "activo": true,
   "panel": {
    "B": 4.218336452095489,
    "A": 0.7957268923125618,
    "techo": 2.2160512421078384,
    "x80": 18.90413783975153,
    "xm": 16.257445745573463,
    "r2": 0.49080493011073534,
    "n": 512,
    "xmax": 120.5238986312997
   },
   "bancos": {
    "B": 1.2998007538917136,
    "A": 0.9065926511807435,
    "techo": 2.47587198509283,
    "x80": 5.824953247523863,
    "xm": 25.6666547221602,
    "r2": 0.10748630540275128,
    "n": 325,
    "xmax": 64.99003769458568
   },
   "xm": 16.257445745573463
  },
  {
   "medio": "Revistas",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 2.091663319661488,
   "p": 0.2898020652099529,
   "r2w": 0.001559818013228201,
   "inv_sector_M": 0.33049991000000006,
   "activo": false
  },
  {
   "medio": "Diarios",
   "curva": "Débil",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 0.9679692420870668,
   "p": 2.598979811098047e-16,
   "r2w": 0.01398378976152747,
   "inv_sector_M": 2.0604611200000003,
   "activo": true,
   "panel": {
    "B": 0.7821529704638621,
    "A": 0.21035641755052942,
    "techo": 1.234117842837528,
    "x80": 3.505156056974768,
    "xm": 5.728320536413217,
    "r2": 0.5245105716446448,
    "n": 338,
    "xmax": 52.14353136425748
   },
   "bancos": {
    "B": 20.335977232060415,
    "A": 1.0901100315099546,
    "techo": 2.974601354435617,
    "x80": 91.13405748134397,
    "xm": 27.651398215447145,
    "r2": 0.6417733757328008,
    "n": 65,
    "xmax": 52.14353136425748
   },
   "xm": 5.728320536413217
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 2.040441854555925,
   "p": 7.267491330628636e-07,
   "r2w": 0.003775185615152634,
   "inv_sector_M": 1.0720747499999992,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.3937571322616547,
   "p": 5.442604598773681e-38,
   "r2w": 0.001389259194120806,
   "inv_sector_M": 50.448646,
   "activo": true,
   "panel": {
    "B": 4.411815265237756,
    "A": 1.0960126143628477,
    "techo": 2.9922111057649627,
    "x80": 19.771197685320754,
    "xm": 92.88562145595279,
    "r2": 0.0014901254649903883,
    "n": 585,
    "xmax": 220.5907632618878
   },
   "bancos": {
    "B": 9.3909375,
    "A": 0.9945319060540948,
    "techo": 2.703458572462429,
    "x80": 42.084736236793894,
    "xm": 84.14075507740168,
    "r2": 0.033159879176485774,
    "n": 573,
    "xmax": 313.03125
   },
   "xm": 92.88562145595279
  }
 ],
 "pres_ref": 2700000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 223.5,
 "pres_ref_marcas": 9
};
