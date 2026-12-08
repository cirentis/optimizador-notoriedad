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
 "generado": "2026-12-08",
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
    "A": 1.4790677157910115,
    "techo": 4.388852115509182,
    "x80": 142.59205994490995,
    "xm": 113.966276484571,
    "r2": 0.34141346853972887,
    "n": 585,
    "xmax": 795.462466132897
   },
   "bancos": {
    "B": 13.475464027238354,
    "A": 1.4764801005633856,
    "techo": 4.377510135611829,
    "x80": 60.38921558733946,
    "xm": 120.1923205948056,
    "r2": 0.1554990343703374,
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
    "B": 18.69288445681832,
    "A": 1.1615953333955915,
    "techo": 3.1950263446922818,
    "x80": 83.77066846308618,
    "xm": 16.147125368480978,
    "r2": 0.5925864062273694,
    "n": 507,
    "xmax": 138.4658107912468
   },
   "bancos": {
    "B": 17.60269414259154,
    "A": 1.187909466447009,
    "techo": 3.2802166316406742,
    "x80": 78.88506765676185,
    "xm": 29.143081721443625,
    "r2": 0.3915682404598264,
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
    "A": 0.8833050676933238,
    "techo": 2.4188810753657095,
    "x80": 18.90413783975153,
    "xm": 16.257445745573463,
    "r2": 0.4585096148393166,
    "n": 512,
    "xmax": 120.5238986312997
   },
   "bancos": {
    "B": 2.274651319310499,
    "A": 0.993251452229811,
    "techo": 2.6999991338928635,
    "x80": 10.19366818316676,
    "xm": 25.6666547221602,
    "r2": 0.1307650595889116,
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
    "B": 0.5214353136425748,
    "A": -0.018800073276469036,
    "techo": 0.9813755458284127,
    "x80": 2.3367707046498456,
    "xm": 5.728320536413217,
    "r2": 0.4783086479111698,
    "n": 338,
    "xmax": 52.14353136425748
   },
   "bancos": {
    "B": 20.335977232060415,
    "A": 0.8702553832110108,
    "techo": 2.3875205083269333,
    "x80": 91.13405748134397,
    "xm": 27.651398215447145,
    "r2": 0.6339406916982802,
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
    "B": 3.308861448928317,
    "A": 1.1065824932327561,
    "techo": 3.024006153590641,
    "x80": 14.828398263990566,
    "xm": 92.88562145595279,
    "r2": 0.0013680751996903995,
    "n": 585,
    "xmax": 220.5907632618878
   },
   "bancos": {
    "B": 10.95609375,
    "A": 1.060161951876578,
    "techo": 2.8868384803206752,
    "x80": 49.09885894292622,
    "xm": 84.14075507740168,
    "r2": 0.03733349072631875,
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
