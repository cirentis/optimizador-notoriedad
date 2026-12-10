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
 "aviso": "En energía, TV y radio tienen curva fiable. Exterior, diarios y digital son orientativas: el efecto es significativo en el sector, pero explica poco de los cambios de cada marca. Entran en el cálculo por defecto.",
 "limites": [
  "TV (R² dentro 0,36) y radio (0,16) tienen un modelo de sector sólido. Su curva media ajusta mal (R² 0,09 y 0,04) porque cada marca tiene una curva muy distinta, como en otros sectores; se dan por fiables.",
  "Exterior tiene un modelo fiable (R² dentro 0,10), pero su curva llega al techo con muy poca inversión: orientativa. Diarios y digital son orientativas (R² dentro 0,03 y 0,04).",
  "Cepsa y Moeve van juntas (Cepsa se llama Moeve desde oct-2024). Su suelo se calcula desde el lanzamiento de Moeve (nov-24): el escalón de recuerdo no se debe solo a la publicidad, sino también a otras acciones del cambio de marca. Holaluz y EDP quedan fuera: no tienen GRP en Kantar.",
  "Digital: suma de vídeo corto, redes y blogs de IOPE; InfoAdex no recoge search.",
  "Revistas y cine no tienen curva: la relación no se sostiene dentro de cada marca o la inversión es mínima."
 ],
 "metodo": "suelo p10: notoriedad − percentil 10 = b · inversión con arrastre",
 "periodo": "ene-2025 a mar-2026 (curvas semanales); modelos mensuales ene-2024 a mar-2026",
 "generado": "2026-12-10",
 "medios": [
  {
   "medio": "TV",
   "curva": "Sí",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.4426105057935609,
   "p": 1.121984266090667e-49,
   "r2w": 0.3563749879200981,
   "inv_sector_M": 25.172865566218302,
   "activo": true,
   "panel": {
    "B": 4.2107368170521,
    "A": 1.2588427212641409,
    "techo": 3.5213439519207306,
    "x80": 18.87008068238072,
    "xm": 72.67268899090153,
    "r2": 0.09133849299552643,
    "n": 449,
    "xmax": 280.7157878034733
   },
   "bancos": {
    "B": 14.9874529021909,
    "A": 1.3781212344429306,
    "techo": 3.967440730057435,
    "x80": 67.16507294932751,
    "xm": 72.75364271244997,
    "r2": 0.21343122120027158,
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
   "beta": 0.2558001409136549,
   "p": 2.961147258526365e-29,
   "r2w": 0.1009131883315371,
   "inv_sector_M": 5.914729309999997,
   "activo": true,
   "panel": {
    "B": 0.2310700564388371,
    "A": 1.450100616646457,
    "techo": 4.263543477034786,
    "x80": 1.035521999528752,
    "xm": 13.477367611573872,
    "r2": -0.06192136725365116,
    "n": 416,
    "xmax": 46.21401128776742
   },
   "bancos": {
    "B": 6.509934133567538,
    "A": 1.5539211686832117,
    "techo": 4.729980920066903,
    "x80": 29.173749791231305,
    "xm": 19.455723343864612,
    "r2": 0.14208102047839255,
    "n": 260,
    "xmax": 92.99905905096483
   },
   "xm": 13.477367611573872
  },
  {
   "medio": "Radio",
   "curva": "Sí",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.3015180130867814,
   "p": 4.882472137116464e-34,
   "r2w": 0.1552244543318847,
   "inv_sector_M": 19.967855390000004,
   "activo": true,
   "panel": {
    "B": 107.56172095973324,
    "A": 2.477738984811428,
    "techo": 11.914295537642642,
    "x80": 482.02926020602297,
    "xm": 47.01188178817545,
    "r2": 0.03653648435441903,
    "n": 447,
    "xmax": 122.2292283633332
   },
   "bancos": {
    "B": 0.590577716678509,
    "A": 0.8434415594329647,
    "techo": 2.3243526250597677,
    "x80": 2.6466268606029,
    "xm": 44.502554334882234,
    "r2": -0.03649475621736964,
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
   "beta": 6.109441546235013,
   "p": 1.000571555793952e-10,
   "r2w": 0.008270450051850868,
   "inv_sector_M": 0.62100042,
   "activo": false
  },
  {
   "medio": "Diarios",
   "curva": "Débil",
   "lam": 0.8,
   "lw": 0.9498087165248207,
   "beta": 0.4243323866310937,
   "p": 9.129651841612759e-29,
   "r2w": 0.03320247282930847,
   "inv_sector_M": 6.10609625,
   "activo": true,
   "panel": {
    "B": 42.73963301155398,
    "A": 2.569363368201503,
    "techo": 13.057508968849712,
    "x80": 191.53425120214231,
    "xm": 19.09117551284521,
    "r2": 0.37526980301535906,
    "n": 398,
    "xmax": 71.831315985805
   },
   "bancos": {
    "B": 27.388777237499998,
    "A": 2.2545123759700902,
    "techo": 9.5306448054499,
    "x80": 122.74061731200874,
    "xm": 27.32103760990737,
    "r2": 0.6438419126892543,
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
   "beta": 0.4839586081812275,
   "p": 0.009029615617821417,
   "r2w": 0.004888461341025505,
   "inv_sector_M": 1.15239506,
   "activo": false
  },
  {
   "medio": "Digital",
   "curva": "Débil",
   "lam": 0.7,
   "lw": 0.9209867747923107,
   "beta": 0.2064132820647508,
   "p": 6.599070957253965e-34,
   "r2w": 0.04323080411995207,
   "inv_sector_M": 45.439160000000015,
   "activo": true,
   "panel": {
    "B": 3.5210422052552133,
    "A": 1.1010194500675887,
    "techo": 3.0072301828157,
    "x80": 15.77926937398793,
    "xm": 122.92154511420455,
    "r2": 0.01024597362117119,
    "n": 390,
    "xmax": 352.1042205255213
   },
   "bancos": {
    "B": 3.171282666573916,
    "A": 1.0782736838509681,
    "techo": 2.9396004884980327,
    "x80": 14.211849940975506,
    "xm": 119.94790282834404,
    "r2": -0.08360130030255197,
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
