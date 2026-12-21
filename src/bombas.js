// Selección hidráulica de bombas. El caudal de diseño es el de UNA zona:
// las zonas se riegan de a una, no en simultáneo.

export const BAR_A_METROS = 10.2;
export const PERDIDAS_M = 8;
// Cisterna al lado de la bomba: la succión corta entra en las pérdidas.
export const NIVEL_TANQUE_M = 0;

// Mínimo de cada rango aprobado: la bomba tiene que cubrir al menos esta presión real.
export const PRESION_BAR = {
  drip: 1.2,
  spray: 2.0,
  mp: 2.5,
  rotor: 3.0,
};

export const PROFUNDIDAD_M = {
  "hasta-15": 15,
  "15-35": 35,
  "35-60": 60,
  "mas-60": 75,
};

const CAUDAL_CABEZAL = {
  spray: 0.72,
  mp: 0.16,
  rotor: 0.42,
};

export const BOMBAS_SUPERFICIE = [
  {
    id: "bomba-centrifuga-qc-75-075-hp-vasser",
    hMax: 23,
    soloGoteoBajo: true,
    curva: [[6, 4.5], [8, 3.6], [10, 3], [14, 1.8], [16, 1.1], [18, 0.3], [23, 0]],
  },
  {
    id: "bomba-centrifuga-motorarg-bc-70-3-4-hp",
    hMax: 30,
    curva: [[6, 5.6], [20, 3.1], [30, 0.15]],
  },
  {
    id: "bomba-centrifuga-motorarg-bc-100-1-hp",
    hMax: 32,
    curva: [[6, 5.6], [20, 4.25], [28, 2.1], [32, 0.5]],
  },
  {
    id: "bomba-centrifuga-leo-acm65-1-hp-caudal-90-l-min-altura-36m-5xalq",
    hMax: 36,
    curva: [[10, 5.4], [20, 3.4], [28, 1.6], [36, 0]],
  },
  {
    id: "bomba-centrifuga-motorarg-bc-150-15-hp",
    hMax: 36,
    curva: [[6, 5.7], [22, 4.45], [28, 3.1], [36, 0.3]],
  },
  {
    id: "bomba-centrifuga-pedrollo-cp158-1-hp",
    hMax: 36,
    curva: [[10, 6.2], [25, 5.4], [36, 0]],
  },
  {
    id: "bomba-centrifuga-leo-acm110-1-5-hp-elevadora-agua-limpia-hierro-fundido-40m-fx2j7",
    hMax: 40,
    curva: [[10, 8.0], [20, 7.2], [30, 3.6], [40, 0]],
  },
  {
    id: "bomba-centrifuga-pedrollo-cp170-15-hp",
    hMax: 41,
    curva: [[10, 8.4], [22, 7.2], [32, 3.4], [41, 0]],
  },
];

export const BOMBAS_POZO_MONO = [
  {
    id: "bomba-sumergible-vasser-bs4-100-1-hp-2a",
    hMax: 55,
    curva: [[10, 6.4], [30, 5.1], [50, 2.7], [55, 0]],
  },
  {
    id: "bomba-sumergible-motorarg-sub4-1-hp-c-tablero",
    hMax: 55,
    curva: [[10, 6.1], [30, 4.7], [50, 2.5], [55, 1.4]],
  },
  {
    id: "bomba-sumergible-motorarg-407-1-hp-c-tablero",
    hMax: 53,
    curva: [[15, 7.1], [30, 5.3], [50, 1.1], [53, 0]],
  },
  {
    id: "bomba-sumergible-vasser-bs4-250-2-hp-2a",
    hMax: 51,
    curva: [[10, 12], [30, 7.5], [45, 3.0], [51, 0]],
  },
  {
    id: "bomba-sumergible-leo-1-5-hp-c-tablero",
    hMax: 79,
    curva: [[20, 8.4], [57, 4.8], [79, 0]],
  },
  {
    id: "bomba-sumergible-motorarg-sub4-15-hp-c-tablero",
    hMax: 85,
    curva: [[10, 6.5], [40, 4.4], [70, 2.6], [85, 2.3]],
  },
  {
    id: "bomba-sumergible-motorarg-407-15-hp-de-2-alambres",
    hMax: 88,
    curva: [[20, 7.3], [40, 6.0], [80, 1.6], [88, 0]],
  },
  {
    id: "bomba-sumergible-motorarg-407-15-hp-c-tablero",
    hMax: 88,
    curva: [[20, 7.3], [40, 6.0], [80, 1.6], [88, 0]],
  },
  {
    id: "bomba-sumergible-vasser-bs4-150-1-5-hp-2a",
    hMax: 90,
    curva: [[20, 6.4], [60, 4.5], [80, 2.7], [90, 0]],
  },
  {
    id: "bomba-sumergible-motorarg-407-2-hp-c-tablero",
    hMax: 110,
    curva: [[25, 7.1], [50, 5.6], [100, 0.4], [110, 0]],
  },
];

export const BOMBAS_POZO_TRI = [
  {
    id: "bomba-sumergible-motorarg-15-hp-trifasica-407",
    hMax: 88,
    curva: [[20, 7.3], [40, 6.0], [80, 1.6], [88, 0]],
  },
  {
    id: "bomba-sumergible-motorarg-2-hp-trifasica-407",
    hMax: 110,
    curva: [[25, 7.1], [50, 5.6], [100, 0.4], [110, 0]],
  },
];

export function caudalEnAltura(bomba, altura) {
  const curva = [...bomba.curva].sort((a, b) => a[0] - b[0]);
  if (altura <= curva[0][0]) return curva[0][1];
  if (altura >= bomba.hMax) return 0;
  for (let i = 1; i < curva.length; i++) {
    const [h0, q0] = curva[i - 1];
    const [h1, q1] = curva[i];
    if (altura <= h1) {
      const t = (altura - h0) / (h1 - h0 || 1);
      return q0 + (q1 - q0) * t;
    }
  }
  return 0;
}

function cabezalesPorZona(kind, system) {
  if (kind === "spray" || kind === "mp") return system === "canilla" ? 4 : 6;
  return system === "canilla" ? 2 : 4;
}

function caudalGoteo(dripMeters, pots, dripType, microSprayStakes) {
  let q = 0;
  const usaEurodrip = dripType === "eurodrip16mm" || (dripType !== "micro4mm" && dripMeters > 60);
  if (dripMeters > 0 && !usaEurodrip) q += dripMeters * 0.0073;
  else if (dripMeters > 0) q += dripMeters * 0.012;
  if (pots > 0) q += pots * 0.004;
  if (microSprayStakes > 0) q += microSprayStakes * 0.04;
  return q;
}

export function alturaNecesaria(inputs, presionBar) {
  const nivel = inputs.water === "pozo"
    ? (PROFUNDIDAD_M[inputs.wellDepth] || 15)
    : inputs.water === "tanque"
      ? NIVEL_TANQUE_M
      : 0;
  return nivel + presionBar * BAR_A_METROS + PERDIDAS_M;
}

export function demandaHidraulica(inputs) {
  if (inputs.water !== "tanque" && inputs.water !== "pozo") {
    return { needed: false, puntos: [], caudalM3h: 0, alturaM: 0, exigente: false };
  }
  const puntos = [];
  if (inputs.lawnKind && inputs.lawnHeads > 0) {
    const porZona = Math.min(inputs.lawnHeads, cabezalesPorZona(inputs.lawnKind, inputs.system));
    const presionBar = PRESION_BAR[inputs.lawnKind] || PRESION_BAR.spray;
    puntos.push({
      tipo: inputs.lawnKind,
      presionBar,
      caudalM3h: porZona * (CAUDAL_CABEZAL[inputs.lawnKind] || CAUDAL_CABEZAL.spray),
      alturaM: alturaNecesaria(inputs, presionBar),
    });
  }
  if (inputs.dripMeters > 0 || inputs.pots > 0 || inputs.microSprayStakes > 0) {
    puntos.push({
      tipo: "drip",
      presionBar: PRESION_BAR.drip,
      caudalM3h: Math.max(0.2, caudalGoteo(inputs.dripMeters, inputs.pots, inputs.dripType, inputs.microSprayStakes || 0)),
      alturaM: alturaNecesaria(inputs, PRESION_BAR.drip),
    });
  }
  const caudalM3h = puntos.reduce((m, p) => Math.max(m, p.caudalM3h), 0);
  const alturaM = puntos.reduce((m, p) => Math.max(m, p.alturaM), 0);
  const exigente = (inputs.lawnM2 || 0) >= 400 || caudalM3h >= 4.5;
  return { needed: puntos.length > 0, puntos, caudalM3h, alturaM, exigente, water: inputs.water, wellPhase: inputs.wellPhase };
}

function productoEnStock(catalogo, id) {
  const product = (catalogo.products || []).find((p) => p.id === id);
  const variant = product && product.variants && product.variants[0];
  if (!product || !variant || !variant.available) return null;
  if (variant.stock != null && variant.stock <= 0) return null;
  return { product, variant };
}

function cubre(bomba, demanda) {
  return demanda.puntos.every((punto) => {
    if (bomba.hMax + 1e-9 < punto.presionBar * BAR_A_METROS) return false;
    if (bomba.hMax + 1e-9 < punto.alturaM) return false;
    return caudalEnAltura(bomba, punto.alturaM) + 1e-9 >= punto.caudalM3h;
  });
}

function permitida(bomba, demanda) {
  if (!bomba.soloGoteoBajo) return true;
  const soloGoteo = demanda.puntos.every((p) => p.tipo === "drip");
  return soloGoteo && demanda.alturaM <= 14 && demanda.caudalM3h <= 1.8;
}

function catalogoBombas(demanda) {
  if (demanda.water === "tanque") return BOMBAS_SUPERFICIE;
  if (demanda.wellPhase === "tri") return BOMBAS_POZO_TRI;
  return BOMBAS_POZO_MONO;
}

export function elegirBomba(catalogo, demanda) {
  if (!demanda.needed) return { needed: false, ok: false, product: null, variant: null, consultar: false };
  const aptas = [];
  for (const bomba of catalogoBombas(demanda)) {
    if (!permitida(bomba, demanda) || !cubre(bomba, demanda)) continue;
    const stock = productoEnStock(catalogo, bomba.id);
    if (!stock) continue;
    aptas.push({ bomba, ...stock, precio: stock.variant.effectivePrice || stock.variant.price || 0 });
  }
  aptas.sort((a, b) => a.precio - b.precio || a.bomba.hMax - b.bomba.hMax);
  if (!aptas.length) {
    return {
      needed: true,
      ok: false,
      consultar: true,
      product: null,
      variant: null,
      pump: null,
      alturaM: demanda.alturaM,
      caudalM3h: demanda.caudalM3h,
      motivo: demanda.water === "pozo"
        ? "La altura total del pozo supera las bombas sumergibles en stock. No recomendamos un equipo subdimensionado: escribinos por WhatsApp y lo vemos juntos."
        : "El caudal y la presión de este jardín superan las bombas centrífugas en stock. Escribinos por WhatsApp y te asesoramos.",
    };
  }
  const elegida = aptas[0];
  return {
    needed: true,
    ok: true,
    consultar: false,
    product: elegida.product,
    variant: elegida.variant,
    pump: elegida.bomba,
    alturaM: demanda.alturaM,
    caudalM3h: demanda.caudalM3h,
    exigente: demanda.exigente,
  };
}
