export type Municipio = {
  municipio: string
  caficultores: number
  fincas: number
  areaCafe: number
  areaTotal: number
  porcentajeCafeEnvejecido: number
  densidad: number
  inversion: number
  lat: number
  lng: number
}

// Coordenadas aproximadas (centroides municipales) para los municipios cafeteros del Cauca.
// Datos cuantitativos tomados de DBCaficultores.xlsx (Hoja2), con fórmulas resueltas.
export const municipios: Municipio[] = [
  { municipio: 'ALMAGUER', caficultores: 1730, fincas: 2321, areaCafe: 125913, areaTotal: 243524, porcentajeCafeEnvejecido: 0.05, densidad: 5451, inversion: 100000000, lat: 1.914, lng: -76.855 },
  { municipio: 'ARGELIA', caficultores: 1644, fincas: 1817, areaCafe: 149036, areaTotal: 684674, porcentajeCafeEnvejecido: 0.06, densidad: 4934, inversion: 105000000, lat: 2.255, lng: -77.279 },
  { municipio: 'BALBOA', caficultores: 3091, fincas: 3612, areaCafe: 310366, areaTotal: 6999, porcentajeCafeEnvejecido: 0.07, densidad: 5094, inversion: 110000000, lat: 2.043, lng: -77.216 },
  { municipio: 'BOLÍVAR', caficultores: 2908, fincas: 4146, areaCafe: 295169, areaTotal: 584149, porcentajeCafeEnvejecido: 0.08, densidad: 5358, inversion: 115000000, lat: 1.846, lng: -76.983 },
  { municipio: 'BUENOS AIRES', caficultores: 1859, fincas: 2098, areaCafe: 203322, areaTotal: 874234, porcentajeCafeEnvejecido: 0.09, densidad: 5366, inversion: 120000000, lat: 3.014, lng: -76.643 },
  { municipio: 'CAJIBÍO', caficultores: 7798, fincas: 907, areaCafe: 75504, areaTotal: 219101, porcentajeCafeEnvejecido: 0.1, densidad: 5287, inversion: 125000000, lat: 2.623, lng: -76.573 },
  { municipio: 'CALDONO', caficultores: 5243, fincas: 6148, areaCafe: 536594, areaTotal: 1205824, porcentajeCafeEnvejecido: 0.05, densidad: 5335, inversion: 130000000, lat: 2.797, lng: -76.483 },
  { municipio: 'CALOTO', caficultores: 2031, fincas: 2393, areaCafe: 182794, areaTotal: 588021, porcentajeCafeEnvejecido: 0.06, densidad: 5269, inversion: 135000000, lat: 3.036, lng: -76.408 },
  { municipio: 'CORINTO', caficultores: 1824, fincas: 2015, areaCafe: 179148, areaTotal: 622321, porcentajeCafeEnvejecido: 0.07, densidad: 4868, inversion: 140000000, lat: 3.174, lng: -76.259 },
  { municipio: 'EL TAMBO', caficultores: 8873, fincas: 10852, areaCafe: 850042, areaTotal: 2601843, porcentajeCafeEnvejecido: 0.08, densidad: 5069, inversion: 145000000, lat: 2.452, lng: -76.810 },
  { municipio: 'FLORENCIA', caficultores: 1865, fincas: 2329, areaCafe: 162728, areaTotal: 589932, porcentajeCafeEnvejecido: 0.09, densidad: 5162, inversion: 150000000, lat: 1.683, lng: -77.073 },
  { municipio: 'INZÁ', caficultores: 11772, fincas: 16378, areaCafe: 1189453, areaTotal: 2092600, porcentajeCafeEnvejecido: 0.1, densidad: 5583, inversion: 155000000, lat: 2.551, lng: -76.064 },
  { municipio: 'JAMBALÓ', caficultores: 1996, fincas: 2728, areaCafe: 146568, areaTotal: 140243, porcentajeCafeEnvejecido: 0.11, densidad: 5549, inversion: 160000000, lat: 2.777, lng: -76.324 },
  { municipio: 'LA SIERRA', caficultores: 2749, fincas: 3281, areaCafe: 215083, areaTotal: 491113, porcentajeCafeEnvejecido: 0.12, densidad: 5187, inversion: 165000000, lat: 2.179, lng: -76.763 },
  { municipio: 'LA VEGA', caficultores: 3665, fincas: 5015, areaCafe: 376346, areaTotal: 173486, porcentajeCafeEnvejecido: 0.13, densidad: 5420, inversion: 170000000, lat: 2.001, lng: -76.780 },
  { municipio: 'MERCADERES', caficultores: 1025, fincas: 1250, areaCafe: 98816, areaTotal: 356753, porcentajeCafeEnvejecido: 0.14, densidad: 4967, inversion: 175000000, lat: 1.801, lng: -77.167 },
  { municipio: 'MIRANDA', caficultores: 1646, fincas: 1930, areaCafe: 141966, areaTotal: 369542, porcentajeCafeEnvejecido: 0.15, densidad: 4844, inversion: 180000000, lat: 3.251, lng: -76.229 },
  { municipio: 'MORALES', caficultores: 2676, fincas: 3403, areaCafe: 304005, areaTotal: 559744, porcentajeCafeEnvejecido: 0.16, densidad: 5240, inversion: 185000000, lat: 2.757, lng: -76.628 },
  { municipio: 'PÁEZ', caficultores: 7734, fincas: 8950, areaCafe: 584062, areaTotal: 1616327, porcentajeCafeEnvejecido: 0.17, densidad: 4950, inversion: 190000000, lat: 2.647, lng: -75.971 },
  { municipio: 'PATÍA', caficultores: 2247, fincas: 2649, areaCafe: 259970, areaTotal: 156004, porcentajeCafeEnvejecido: 0.18, densidad: 4526, inversion: 195000000, lat: 2.068, lng: -77.052 },
  { municipio: 'PIENDAMÓ TUNIA', caficultores: 5123, fincas: 6827, areaCafe: 440084, areaTotal: 918734, porcentajeCafeEnvejecido: 0.19, densidad: 5294, inversion: 200000000, lat: 2.640, lng: -76.527 },
  { municipio: 'POPAYÁN', caficultores: 3669, fincas: 4781, areaCafe: 338518, areaTotal: 487234, porcentajeCafeEnvejecido: 0.2, densidad: 5477, inversion: 205000000, lat: 2.444, lng: -76.614 },
  { municipio: 'PURACÉ', caficultores: 3276, fincas: 4387, areaCafe: 235040, areaTotal: 422187, porcentajeCafeEnvejecido: 0.21, densidad: 5182, inversion: 210000000, lat: 2.342, lng: -76.496 },
  { municipio: 'ROSAS', caficultores: 1376, fincas: 1662, areaCafe: 131158, areaTotal: 411674, porcentajeCafeEnvejecido: 0.22, densidad: 5029, inversion: 215000000, lat: 2.261, lng: -76.740 },
  { municipio: 'SAN SEBASTIÁN', caficultores: 1615, fincas: 1936, areaCafe: 147753, areaTotal: 282792, porcentajeCafeEnvejecido: 0.23, densidad: 5136, inversion: 220000000, lat: 1.841, lng: -76.771 },
  { municipio: 'SANTANDER DE QUILICHAO', caficultores: 967, fincas: 1050, areaCafe: 71333, areaTotal: 435940, porcentajeCafeEnvejecido: 0.24, densidad: 4984, inversion: 225000000, lat: 3.009, lng: -76.484 },
  { municipio: 'SILVIA', caficultores: 450, fincas: 549, areaCafe: 30741, areaTotal: 292494, porcentajeCafeEnvejecido: 0.25, densidad: 5210, inversion: 230000000, lat: 2.613, lng: -76.382 },
  { municipio: 'SOTARÁ', caficultores: 2364, fincas: 2825, areaCafe: 137232, areaTotal: 384305, porcentajeCafeEnvejecido: 0.26, densidad: 5437, inversion: 235000000, lat: 2.254, lng: -76.613 },
  { municipio: 'SUÁREZ', caficultores: 2672, fincas: 3755, areaCafe: 305758, areaTotal: 704689, porcentajeCafeEnvejecido: 0.27, densidad: 5171, inversion: 240000000, lat: 2.953, lng: -76.696 },
  { municipio: 'SUCRE', caficultores: 1468, fincas: 1995, areaCafe: 148307, areaTotal: 368931, porcentajeCafeEnvejecido: 0.28, densidad: 5257, inversion: 245000000, lat: 2.039, lng: -76.925 },
  { municipio: 'TIMBÍO', caficultores: 2626, fincas: 3180, areaCafe: 206514, areaTotal: 145741, porcentajeCafeEnvejecido: 0.29, densidad: 5441, inversion: 250000000, lat: 2.353, lng: -76.684 },
  { municipio: 'TORIBÍO', caficultores: 2745, fincas: 3273, areaCafe: 211376, areaTotal: 529857, porcentajeCafeEnvejecido: 0.01, densidad: 5339, inversion: 255000000, lat: 2.954, lng: -76.271 },
  { municipio: 'TOTORÓ', caficultores: 1100, fincas: 1295, areaCafe: 9167, areaTotal: 342941, porcentajeCafeEnvejecido: 0.02, densidad: 5134, inversion: 260000000, lat: 2.510, lng: -76.402 },
]

export type MetricKey =
  | 'caficultores'
  | 'fincas'
  | 'areaCafe'
  | 'areaTotal'
  | 'porcentajeCafeEnvejecido'
  | 'densidad'
  | 'inversion'

export const metricLabels: Record<MetricKey, string> = {
  caficultores: 'CAFICULTORES',
  fincas: 'FINCAS',
  areaCafe: 'ÁREA EN CAFÉ',
  areaTotal: 'ÁREA TOTAL',
  porcentajeCafeEnvejecido: '% CAFÉ ENVEJECIDO',
  densidad: 'DENSIDAD',
  inversion: 'INVERSIÓN',
}

export const metricUnits: Record<MetricKey, string> = {
  caficultores: '',
  fincas: '',
  areaCafe: 'ha',
  areaTotal: 'ha',
  porcentajeCafeEnvejecido: '%',
  densidad: 'árb/ha',
  inversion: 'COP',
}
