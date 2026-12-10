// Generado por opt_datos.py. No editar a mano.
window.SECTORES = window.SECTORES || {};
window.SECTORES.bebidas = {
 "sector": "Bebidas",
 "marcas": [
  "Coca-Cola",
  "Mahou",
  "Red Bull",
  "Damm",
  "El Águila",
  "Alhambra",
  "Cruzcampo",
  "Heineken",
  "Fanta",
  "Voll Damm",
  "Aquarius",
  "Schweppes",
  "La Casera",
  "Estrella Galicia",
  "San Miguel",
  "Pepsi",
  "Amstel"
 ],
 "marca_media": "marca media",
 "marcas_txt": "diecisiete marcas",
 "separado": "Marcas por separado",
 "una_marca": "una marca",
 "activos": [
  "TV",
  "Exterior",
  "Radio",
  "Digital"
 ],
 "aviso": "En bebidas solo la curva de TV es fiable. Exterior, radio y digital son orientativas: el efecto es significativo en el subsector, pero explica poco de los cambios de cada marca. Entran en el cálculo por defecto.",
 "limites": [
  "TV tiene curva de subsector fiable (R² dentro 0,25). Exterior (0,09), radio (0,00) y digital (0,01) son orientativas: úsalas como orientación.",
  "Exterior, radio y digital llegan al 80 % de su techo con muy poca inversión: en la práctica, un aporte casi fijo.",
  "Digital: suma de vídeo corto, redes y blogs de IOPE; InfoAdex no recoge search.",
  "Revistas, diarios y cine no tienen curva: la relación no se sostiene dentro de cada marca.",
  "Subsector de alimentación y bebidas: cervezas, refrescos y bebidas energéticas del funnel IOPE. 1906 queda fuera: su notoriedad por medio es casi nula."
 ],
 "metodo": "suelo p10: notoriedad − percentil 10 = b · inversión con arrastre",
 "periodo": "ene-2025 a mar-2026 (curvas semanales); modelos mensuales ene-2024 a mar-2026",
 "generado": "2026-12-10",
 "medios": [
  {
   "medio": "TV",
   "curva": "Sí",
   "lam": 0.6,
   "lw": 0.8888001816734287,
   "beta": 0.9450328647500105,
   "p": 6.538465862175885e-61,
   "r2w": 0.2509719032232013,
   "inv_sector_M": 31.095549877317605,
   "activo": true,
   "panel": {
    "B": 9.680042330557278,
    "A": 2.4476945314549594,
    "techo": 11.561660923824135,
    "x80": 43.38033644058463,
    "xm": 28.25227294495291,
    "r2": 0.27110086092613817,
    "n": 1001,
    "xmax": 276.5726380159222
   },
   "bancos": {
    "B": 7.625633328237928,
    "A": 2.4742913542740865,
    "techo": 11.873290174803053,
    "x80": 34.17366660755627,
    "xm": 30.438320215624856,
    "r2": 0.24258015876150418,
    "n": 934,
    "xmax": 217.8752379496551
   },
   "xm": 28.25227294495291
  },
  {
   "medio": "Exterior",
   "curva": "Débil",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 0.3541647432218629,
   "p": 4.56340172916077e-55,
   "r2w": 0.08799330990772924,
   "inv_sector_M": 14.94916194,
   "activo": true,
   "panel": {
    "B": 0.58638186555043,
    "A": 1.1895460123457253,
    "techo": 3.285589251786704,
    "x80": 2.6278234889465497,
    "xm": 16.547021141332927,
    "r2": -0.014470137003620653,
    "n": 974,
    "xmax": 117.276373110086
   },
   "bancos": {
    "B": 0.6671766913761804,
    "A": 1.235267613241333,
    "techo": 3.439298799459878,
    "x80": 2.9898990468101188,
    "xm": 24.149093311687555,
    "r2": -0.08480325664865074,
    "n": 613,
    "xmax": 133.4353382752361
   },
   "xm": 16.547021141332927
  },
  {
   "medio": "Radio",
   "curva": "Débil",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 1.833708281905313,
   "p": 1.414542209558939e-33,
   "r2w": 1.837447221329781e-05,
   "inv_sector_M": 2.0613720399999997,
   "activo": true,
   "panel": {
    "B": 0.1089855075667316,
    "A": 0.5237390773262953,
    "techo": 1.6883286537757805,
    "x80": 0.48840984614997224,
    "xm": 3.5094617791007092,
    "r2": 0.12080609109268614,
    "n": 465,
    "xmax": 21.79710151334632
   },
   "bancos": {
    "B": 16.620142407453553,
    "A": -0.05200602466822971,
    "techo": 0.9493231474686546,
    "x80": 74.4818405442093,
    "xm": 15.713531805202752,
    "r2": 0.6458479527306487,
    "n": 65,
    "xmax": 24.80618269769187
   },
   "xm": 3.5094617791007092
  },
  {
   "medio": "Revistas",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 7.495630353600645,
   "p": 0.000292455507841727,
   "r2w": 0.00789524783759505,
   "inv_sector_M": 0.19421542,
   "activo": false
  },
  {
   "medio": "Diarios",
   "curva": "No",
   "lam": 0.0,
   "lw": 0.0,
   "beta": 12.28728414348783,
   "p": 1.1396138575678e-14,
   "r2w": 0.01567657133717272,
   "inv_sector_M": 0.5474834,
   "activo": false
  },
  {
   "medio": "Cine",
   "curva": "No",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 4.490260796073873,
   "p": 3.636441754652331e-60,
   "r2w": 0.01828795956914014,
   "inv_sector_M": 0.7227414599999988,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.6,
   "lw": 0.8888001816734287,
   "beta": 0.5597298286770375,
   "p": 1.747534382433579e-62,
   "r2w": 0.006712283076729377,
   "inv_sector_M": 29.589920000000006,
   "activo": true,
   "panel": {
    "B": 1.613626458652767,
    "A": 1.156742044357568,
    "techo": 3.1795575260446123,
    "x80": 7.231338074299133,
    "xm": 32.13466233131032,
    "r2": -0.2591003020023295,
    "n": 851,
    "xmax": 322.7252917305534
   },
   "bancos": {
    "B": 1.0601653949253405,
    "A": 1.2913678891652325,
    "techo": 3.637759205363419,
    "x80": 4.751046528933814,
    "xm": 33.80712429121439,
    "r2": -0.047590489135731495,
    "n": 726,
    "xmax": 212.0330789850681
   },
   "xm": 32.13466233131032
  }
 ],
 "pres_ref": 900000.0,
 "pres_ref_sem": 12,
 "pres_ref_semanal_k": 73.9,
 "pres_ref_marcas": 17
};
