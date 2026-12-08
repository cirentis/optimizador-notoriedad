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
 "generado": "2026-12-08",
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
    "B": 44.69596823483996,
    "A": 1.1965934307773574,
    "techo": 3.308825957258757,
    "x80": 200.30141122878928,
    "xm": 79.846218837301,
    "r2": 0.4094222232762621,
    "n": 1170,
    "xmax": 308.2480567919997
   },
   "bancos": {
    "B": 40.3564080261022,
    "A": 1.2035712723608294,
    "techo": 3.331995162126881,
    "x80": 180.85401880727494,
    "xm": 83.74001819424984,
    "r2": 0.3401265690020414,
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
    "B": 11.45892865,
    "A": -0.03582079595750858,
    "techo": 0.9648131764134626,
    "x80": 51.35227337968023,
    "xm": 12.177775482866046,
    "r2": 0.4325820675061398,
    "n": 963,
    "xmax": 176.29121
   },
   "bancos": {
    "B": 2.050562099999997,
    "A": 0.094275878710896,
    "techo": 1.0988628569727408,
    "x80": 9.189430247583488,
    "xm": 18.095008968060032,
    "r2": 0.12891282206662014,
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
    "A": 0.2692920948640798,
    "techo": 1.309037448324296,
    "x80": 25.530256159375732,
    "xm": 21.799837188757515,
    "r2": 0.11184417388729351,
    "n": 1157,
    "xmax": 103.5802186429923
   },
   "bancos": {
    "B": 2.251845316938308,
    "A": 0.37851071267982456,
    "techo": 1.4601084483885445,
    "x80": 10.09146490533115,
    "xm": 23.392368208512412,
    "r2": 0.09262737420071132,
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
    "B": 2.717970556996921,
    "A": -0.09163457190119774,
    "techo": 0.9124385193034251,
    "x80": 12.180367933509004,
    "xm": 4.8270701232510556,
    "r2": 0.1775824569091743,
    "n": 1129,
    "xmax": 49.4176464908531
   },
   "bancos": {
    "B": 6.528865076742999,
    "A": 0.4089013784861489,
    "techo": 1.5051632716851107,
    "x80": 29.25858730082532,
    "xm": 8.184451491570014,
    "r2": 0.24643755831813519,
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
    "B": 4.4733461299999995,
    "A": -0.22718546374734713,
    "techo": 0.7967729960804331,
    "x80": 20.04694334052726,
    "xm": 4.86394664926023,
    "r2": 0.31014103371733304,
    "n": 1149,
    "xmax": 81.33356599999999
   },
   "bancos": {
    "B": 2.1018871159928434,
    "A": 0.09216556352118174,
    "techo": 1.096546355128471,
    "x80": 9.419439206796365,
    "xm": 8.863618735021095,
    "r2": 0.09107514386755244,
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
    "B": 26.244219748171812,
    "A": 0.7330635448615427,
    "techo": 2.081447457792963,
    "x80": 117.6113743534411,
    "xm": 85.19962677580163,
    "r2": 0.07233073323040173,
    "n": 1157,
    "xmax": 249.9449499825887
   },
   "bancos": {
    "B": 23.97452625,
    "A": 0.6970976131983766,
    "techo": 2.0079164917652474,
    "x80": 107.43992424966534,
    "xm": 82.31504116150148,
    "r2": 0.10480880155135341,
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
