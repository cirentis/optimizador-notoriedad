// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.automocion = {
 "sector": "Automoción",
 "marcas": [
  "Kia",
  "Renault",
  "Seat",
  "Audi",
  "Mercedes",
  "Hyundai",
  "Peugeot",
  "BMW",
  "Volkswagen",
  "Toyota",
  "Citroën",
  "Ford",
  "Opel",
  "Nissan",
  "Skoda",
  "Volvo",
  "Lexus",
  "Mazda"
 ],
 "marca_media": "marca media",
 "marcas_txt": "dieciocho marcas",
 "separado": "Marcas por separado",
 "una_marca": "una marca",
 "activos": [
  "TV",
  "Exterior",
  "Radio",
  "Revistas",
  "Diarios",
  "Digital"
 ],
 "aviso": "En automoción solo la curva de TV es fiable. Exterior, radio, revistas, diarios y digital son curvas débiles: el efecto es significativo en el sector, pero explica poco de los cambios de cada marca. Entran en el cálculo por defecto, pero son orientativas.",
 "limites": [
  "Solo TV tiene curva fiable (R² dentro 0,22). Exterior, radio, revistas, diarios y digital son débiles (R² dentro entre 0,00 y 0,04): úsalas como orientación.",
  "Digital: IOPE lo mide agregado e InfoAdex no recoge search.",
  "Cine no tiene curva: la inversión del sector es mínima."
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
   "beta": 1.007063415294714,
   "p": 9.361836440999623e-96,
   "r2w": 0.2211751877263,
   "inv_sector_M": 95.34329299583648,
   "activo": true,
   "panel": {
    "B": 50.86092937067995,
    "A": 1.3384788913198158,
    "techo": 3.8132387410982207,
    "x80": 227.9291920879326,
    "xm": 79.846218837301,
    "r2": 0.5078570386482316,
    "n": 1170,
    "xmax": 308.2480567919997
   },
   "bancos": {
    "B": 46.72847245127623,
    "A": 1.3491110735387655,
    "techo": 3.8539980866690358,
    "x80": 209.40991651368677,
    "xm": 83.74001819424984,
    "r2": 0.4393723641941415,
    "n": 1086,
    "xmax": 424.8042950116021
   },
   "xm": 79.846218837301
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 0.984208579119795,
   "p": 6.214459334422059e-14,
   "r2w": 0.002458098037035874,
   "inv_sector_M": 11.727197789999996,
   "activo": true,
   "panel": {
    "B": 10.5774726,
    "A": -0.15948152154044365,
    "techo": 0.8525857217216422,
    "x80": 47.40209850432021,
    "xm": 12.177775482866046,
    "r2": 0.4888160238639,
    "n": 963,
    "xmax": 176.29121
   },
   "bancos": {
    "B": 2.050562099999997,
    "A": -0.003003974489749727,
    "techo": 0.9970005329270998,
    "x80": 9.189430247583488,
    "xm": 18.095008968060032,
    "r2": 0.14473445214038239,
    "n": 638,
    "xmax": 136.7041399999998
   },
   "xm": 12.177775482866046
  },
  {
   "medio": "Radio",
   "curva": "Débil",
   "lam": 0.4,
   "lw": 0.8094083685794372,
   "beta": 1.13381626713082,
   "p": 9.711715536873317e-52,
   "r2w": 0.02708486875165193,
   "inv_sector_M": 25.508104050000004,
   "activo": true,
   "panel": {
    "B": 5.696912025364577,
    "A": 0.2024326067325254,
    "techo": 1.2243775675364823,
    "x80": 25.530256159375732,
    "xm": 21.799837188757515,
    "r2": 0.10843568550660565,
    "n": 1157,
    "xmax": 103.5802186429923
   },
   "bancos": {
    "B": 2.251845316938308,
    "A": 0.3192379777645645,
    "techo": 1.3760787620907764,
    "x80": 10.09146490533115,
    "xm": 23.392368208512412,
    "r2": 0.0906453073878083,
    "n": 1032,
    "xmax": 112.5922658469154
   },
   "xm": 21.799837188757515
  },
  {
   "medio": "Revistas",
   "curva": "Débil",
   "lam": 0.2,
   "lw": 0.6897619444086306,
   "beta": 3.770893943773547,
   "p": 3.584007062247957e-40,
   "r2w": 0.03860804616381933,
   "inv_sector_M": 5.6907326199999995,
   "activo": true,
   "panel": {
    "B": 2.2237940920883896,
    "A": -0.19692398473217831,
    "techo": 0.8212530587111935,
    "x80": 9.965755581961911,
    "xm": 4.8270701232510556,
    "r2": 0.12717189365312187,
    "n": 1129,
    "xmax": 49.4176464908531
   },
   "bancos": {
    "B": 7.08848208332097,
    "A": 0.4231948855126551,
    "techo": 1.5268318243763583,
    "x80": 31.766466212324627,
    "xm": 8.184451491570014,
    "r2": 0.2449995630107108,
    "n": 539,
    "xmax": 37.30780043853142
   },
   "xm": 4.8270701232510556
  },
  {
   "medio": "Diarios",
   "curva": "Débil",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 2.50668385231503,
   "p": 5.632383758409934e-18,
   "r2w": 0.001205182214562866,
   "inv_sector_M": 5.649634540000001,
   "activo": true,
   "panel": {
    "B": 4.880013959999999,
    "A": -0.24809087520360606,
    "techo": 0.7802890311314296,
    "x80": 21.86939273512065,
    "xm": 4.86394664926023,
    "r2": 0.3298617339635119,
    "n": 1149,
    "xmax": 81.33356599999999
   },
   "bancos": {
    "B": 2.3646230054919486,
    "A": 0.013529817945991432,
    "techo": 1.013621760118499,
    "x80": 10.59686910764591,
    "xm": 8.863618735021095,
    "r2": 0.1185194321036237,
    "n": 455,
    "xmax": 26.27358894991054
   },
   "xm": 4.86394664926023
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 1.632516640518991,
   "p": 1.37855595957704e-07,
   "r2w": 0.002674971774739873,
   "inv_sector_M": 1.8995738299999883,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.6,
   "lw": 0.8888001816734287,
   "beta": 0.3477819796037191,
   "p": 1.973016834128958e-61,
   "r2w": 0.006739541031401633,
   "inv_sector_M": 93.785123,
   "activo": true,
   "panel": {
    "B": 23.744770248345926,
    "A": 0.6454853468692427,
    "techo": 1.9069123186343813,
    "x80": 106.4102910816848,
    "xm": 85.19962677580163,
    "r2": 0.06290802543258023,
    "n": 1157,
    "xmax": 249.9449499825887
   },
   "bancos": {
    "B": 22.56426,
    "A": 0.6142948168296848,
    "techo": 1.8483527126470425,
    "x80": 101.11992870556738,
    "xm": 82.31504116150148,
    "r2": 0.09909218695488475,
    "n": 1133,
    "xmax": 282.05325
   },
   "xm": 85.19962677580163
  }
 ],
 "pres_ref": 2500000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 207.7,
 "pres_ref_marcas": 18
};
