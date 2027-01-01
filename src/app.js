import { demandaHidraulica, elegirBomba } from "./bombas.js";
function yt(t) {
    const e = new Map;
    for (const n of t.products || []) e.set(n.id, n);
    return {
        ...t,
        byId: e
    }
}

function k(t, e) {
    var n;
    return ((n = t.byId) == null ? void 0 : n.get(e)) || t.products.find(a => a.id === e) || null
}

function A(t) {
    return !t || !t.available ? 0 : t.stock == null ? Number.POSITIVE_INFINITY : Math.max(0, t.stock)
}

function _(t) {
    return t ? [t.label, ...Object.values(t.options || {})].filter(Boolean).join(" ") : ""
}

function Z(t, e) {
    return t && t.variants.find(e) || null
}
const U = 15e4,
    $t = .1,
    wt = 3;

function I(t, {
    cents: e = !1
} = {}) {
    const n = Number(t) || 0;
    return `$${new Intl.NumberFormat("es-AR",{minimumFractionDigits:e?2:0,maximumFractionDigits:e?2:0}).format(e?n:Math.round(n))}`
}

function Lt(t) {
    return Math.round((Number(t) || 0) * (1 - $t))
}

function kt(t) {
    return (Number(t) || 0) / wt
}

function mt(t) {
    const e = Number(t) || 0;
    if (e <= 0) return {
        free: !1,
        missing: U,
        progress: 0,
        label: "Sumá productos para ver el envío"
    };
    if (e >= U) return {
        free: !0,
        missing: 0,
        progress: 1,
        label: "Envío gratis incluido"
    };
    const n = U - e;
    return {
        free: !1,
        missing: n,
        progress: Math.min(1, e / U),
        label: `Te faltan ${I(n)} para el envío gratis`
    }
}

function Q(t, e) {
    return Math.round((Number(t) || 0) * (Number(e) || 0))
}
const SIN_CANO = "El presupuesto no incluye caño. No hacemos envíos de caños, por eso no los vendemos por la web.";
const tt = "Irrigar no realiza instalaciones.",
    p = {
        psu04: "tobera-hunter-psu-04-con-boquilla-a-eleccion",
        uniSpray: "tobera-aspersor-rain-bird-van-regulable-a-eleccion",
        pgj: "rotor-aspersor-hunter-pgj-04-ultra",
        rainBird3504: "rotor-aspersor-rain-bird-3500-2-9-a-10-7mts",
        microgoteo: "tubo-microgoteo-hunter-riego-rollo-30-metros-macetas-huertas-dypf7",
        eurodrip: "manguera-cano-riego-goteo-4-litros-hora-x-100mts-eurodrip",
        conectorInicial16: "conector-inicial-1-2-16-mm-aro-goma-riego-polietileno",
        microtubo: "rollo-de-microtubo-x-50-mts",
        conectores: "conectores-microtubo",
        goteroEstaca: "gotero-con-estaca",
        estacasMicro: "estacas-microaspersion-j63px",
        pgv100: "electrovalvula-hunter-pgv-100-1",
        presscontrol: "controlador-automatico-presion-c-cable-motorarg-inteligente",
        tip1: "bomba-presurizadora-tip-1-motorarg",
        rainHunter: "sensor-de-lluvia-hunter-mini-clik",
        rainRainBird: "sensor-de-lluvia-rain-bird-rsd-automatico-5-a-20mm-3phlk",
        rainRainpoint: "sensor-de-lluvia-inalambrico-rainpoint-para-riego-automatico-blanco-1o3gu",
        soilHunter: "sensor-de-humedad-del-suelo-hunter-soil-clik",
        soilRainpoint: "sensor-de-humedad-de-suelo-temperatura-y-luz-rainpoint-para-jardin-blanco-1co3h",
        rainpointHtv157: "programador-de-riego-rainpoint-htv157b-1-zona-bluetooth-apto-wi-fi-con-hub-no-incluido-1541l",
        rainpointWifi1: "programador-de-riego-rainpoint-1-zona-wi-fi-requiere-hub-no-incluido-gris-j39x3",
        rainpointBt2: "programador-de-riego-de-canilla-rainpoint-2-zonas-bluetooth-negro-140d3",
        rainpointWifi2: "programador-de-riego-de-canilla-rainpoint-2-zonas-wi-fi-con-medidor-de-consumo-requiere-hub-no-incluido-blanco-20h5d",
        rainpointHub: "hub-wi-fi-rainpoint-para-programadores-y-sensores-de-riego-blanco-18gpc",
        itv112: "programador-de-riego-rainpoint-1-zona-con-pantalla-y-medidor-de-caudal-sin-wi-fi-verde-15rho",
        btt101: "programador-riego-hunter-btt-101-de-canilla-con-bluetooth",
        btt201: "programador-de-canilla-hunter-btt-201-bluetooth-2-zonas",
        kitWifi1: "kit-rainpoint-htv113frf-1-zona-wi-fi-hub-1416k",
        kitWifi2: "kit-rainpoint-htv213frf-2-zonas-wi-fi-hub-oni35",
        kitBtWifi1: "kit-rainpoint-htv157b-1-zona-bluetooth-hub-gxjn7",
        kitBtWifi2: "kit-rainpoint-htv210b-2-zonas-bluetooth-hub-90pcc",
        manifoldOne: "colector-manifold-para-valvulas-riego-1",
        pros04: "difusor-emergente-hunter-pro-spray-pros-04-de-4-pulgadas-10-cm",
        mpTool: "llave-herramienta-regulador-mp-rotator-riego-hunter",
        rotorKey: "llave-de-ajuste-y-regulacion-para-aspersores-hunter-pgp-y-pgj",
        pgp: "rotor-aspersor-hunter-pgp-04-ultra",
        rainBird5004: "rotor-aspersor-rain-bird-5004-5-7-a-15-2mts",
        codo12: "codo-aspersor-hunter-rosca-macho-1-2-espiga-1-2",
        codo34: "codo-aspersor-hunter-rosca-macho-3-4-espiga-1-2"
    },
    Pt = ["standard", "bluetooth", "wifi", "bluetooth-wifi"],
    rt = {
        standard: "Estándar (a pilas, sin app)",
        bluetooth: "Bluetooth",
        wifi: "Wi-Fi (control desde cualquier lugar)",
        "bluetooth-wifi": "Bluetooth + Wi-Fi"
    },
    V = {
        canillaHub: "Para sumar sensores en riego de canilla se requiere programador Rainpoint compatible + Hub Wi-Fi Rainpoint (lo sumamos automáticamente al presupuesto)",
        itv112Rain: "El programador Rainpoint ITV112-DLS ya incluye sensor de lluvia integrado.",
        multizonaBoth: "Con ambos sensores juntos se conectan en serie en la entrada de sensor; confirmamos el conexionado por WhatsApp",
        manifoldVariants: 'El colector manifold en T 1" viene en dos variantes: Rosca Macho para electroválvulas Hembra/Hembra y Rosca Hembra para electroválvulas Macho/Espiga.',
        drip16: "Para manguera de goteo de 16 mm sumamos el conector inicial 16 mm; te confirmamos tes, codos y cierres de 16 mm por WhatsApp según tu trazado"
    },
    lt = 60,
    Rt = 100;

function zt(t = "") {
    return /Hembra\s*\/\s*Hembra/i.test(t) ? "Rosca Macho" : /Macho/i.test(t) && /Espiga|Enchufe/i.test(t) ? "Rosca Hembra" : "Rosca Macho"
}
const St = /ITV112|ITV405|BTT|Trebo|ON2000|ON2002/i,
    Tt = 200,
    Et = 16,
    Ht = 50,
    It = 30,
    Ct = 50;

function At() {
    return {
        lawnM2: 0,
        dripMeters: 0,
        pots: 0,
        dripType: null,
        dripTypeManual: !1,
        microSprayByAngle: {},
        system: "canilla",
        bluetooth: !1,
        canillaLink: "standard",
        wifi: !1,
        water: "red-buena",
        hasPump: !1,
        wellPhase: "mono",
        wellDepth: "hasta-15",
        rainSensor: !1,
        soilSensor: !1,
        mpRotator: !1,
        manifold: null
    }
}

function xt(t = {}) {
    if (t.bluetooth != null || t.system !== "multizona" && t.wifi != null && t.canillaLink == null) {
        const e = !!t.bluetooth,
            n = !!t.wifi;
        return e && n ? "bluetooth-wifi" : e ? "bluetooth" : n ? "wifi" : "standard"
    }
    return Pt.includes(t.canillaLink) ? t.canillaLink : "standard"
}

function X(t, e = 0) {
    const n = Number(t);
    return !Number.isFinite(n) || n < e ? e : n
}

function sugerirTipoGoteo(t) {
    return X(t) > lt ? "eurodrip16mm" : "micro4mm"
}

const ANGULOS_ESTACAS = ["90°", "180°", "360°"],
    MAX_ESTACAS = 200;

// Cantidad de estacas por ángulo. El tope es sobre el total, no por ángulo.
// Si solo llegan microSprayStakes y microSprayAngle, van todas en ese ángulo.
function estacasPorAngulo(t, angulo) {
    const pedidas = t.microSprayByAngle || {
        [angulo]: t.microSprayStakes
    };
    let libres = MAX_ESTACAS;
    return Object.fromEntries(ANGULOS_ESTACAS.map(a => {
        const n = Math.min(libres, Math.round(X(pedidas[a])));
        return libres -= n, [a, n]
    }))
}

function totalEstacas(porAngulo) {
    return ANGULOS_ESTACAS.reduce((n, a) => n + (porAngulo[a] || 0), 0)
}

function angulosPedidos(porAngulo) {
    return ANGULOS_ESTACAS.filter(a => porAngulo[a] > 0)
}

// "360°" si hay un solo ángulo; "2 de 90° y 2 de 180°" si hay varios.
function detalleEstacas(porAngulo) {
    const angulos = angulosPedidos(porAngulo);
    return angulos.length === 1 ? angulos[0] : angulos.map(a => `${porAngulo[a]} de ${a}`).join(", ").replace(/, ([^,]*)$/, " y $1")
}

function llevaBomba(water) {
    return water === "tanque" || water === "pozo"
}

function Nt(t = {}) {
    const dripMeters = Math.min(2e3, X(t.dripMeters));
    const dripType = t.dripType === "eurodrip16mm" || t.dripType === "micro4mm" ? t.dripType : sugerirTipoGoteo(dripMeters);
    const microSprayAngle = ANGULOS_ESTACAS.includes(t.microSprayAngle) ? t.microSprayAngle : "360°";
    const microSprayByAngle = estacasPorAngulo(t, microSprayAngle);
    return {
        lawnM2: Math.min(5e3, X(t.lawnM2)),
        dripMeters,
        pots: Math.min(400, Math.round(X(t.pots))),
        dripType,
        dripTypeManual: !!t.dripTypeManual,
        microSprayStakes: totalEstacas(microSprayByAngle),
        microSprayAngle,
        microSprayByAngle,
        system: t.system === "multizona" ? "multizona" : "canilla",
        bluetooth: !!t.bluetooth,
        canillaLink: xt(t),
        wifi: !!t.wifi,
        water: ["red-buena", "red-poca", "tanque", "pozo"].includes(t.water) ? t.water : "red-buena",
        hasPump: !!t.hasPump && llevaBomba(t.water),
        wellPhase: t.wellPhase === "tri" ? "tri" : "mono",
        wellDepth: ["hasta-15", "15-35", "35-60", "mas-60"].includes(t.wellDepth) ? t.wellDepth : "hasta-15",
        rainSensor: !!t.rainSensor,
        soilSensor: !!t.soilSensor,
        mpRotator: !!t.mpRotator,
        manifold: t.manifold === !1 ? !1 : t.manifold === !0 ? !0 : null
    }
}

function Bt(t) {
    return t <= 60 ? {
        coverage: 16,
        variant: "Con MP Rotator MP1000 90°-210° (2,5 a 4,5 m)",
        label: "MP1000"
    } : t <= 300 ? {
        coverage: 28,
        variant: "Con MP Rotator MP2000 90°-210° (4 a 6,4 m)",
        label: "MP2000"
    } : {
        coverage: 50,
        variant: "Con MP Rotator MP3000 90°-210° (6,7 a 9 m)",
        label: "MP3000"
    }
}

function ct(t, e) {
    for (const a of e) {
        const o = k(t, a),
            i = (o == null ? void 0 : o.variants[0]) || null;
        if (o && (i != null && i.available)) return {
            product: o,
            variant: i
        }
    }
    const n = k(t, e[0]);
    return n ? {
        product: n,
        variant: n.variants[0] || null
    } : null
}

function Ft(t) {
    const e = (t == null ? void 0 : t.name) || "";
    return /Rain Bird|ESP-TM2|RC2/i.test(e) ? "rainbird" : "hunter"
}

function Wt(t) {
    return /X-Core|ESP-TM2|RC2/i.test((t == null ? void 0 : t.name) || "")
}

function j(t, e, n, a) {
    const o = k(t, e),
        i = (o == null ? void 0 : o.variants.find(u => u.available)) || (o == null ? void 0 : o.variants[0]) || null;
    return o ? L(o, i, 1, n, a) : {
        lines: [],
        consult: [{
            productId: e,
            name: "Sensor a confirmar",
            variantLabel: "",
            url: "https://irrigar.com.ar/",
            qty: 1,
            unitPrice: null,
            reason: a
        }]
    }
}

function Ot(t, e = !1) {
    if (t <= 0) return {
        kind: null,
        heads: 0
    };
    if (e) {
        const n = Bt(t);
        return {
            kind: "mp",
            heads: Math.max(2, Math.ceil(t / n.coverage)),
            spec: n
        }
    }
    return t <= Tt ? {
        kind: "spray",
        heads: Math.max(2, Math.ceil(t / Et))
    } : {
        kind: "rotor",
        heads: Math.max(2, Math.ceil(t / Ht))
    }
}

function Vt(t, e) {
    return t === "spray" || t === "mp" ? e === "canilla" ? 4 : 6 : e === "canilla" ? 2 : 4
}

function J(t, e) {
    if (e <= 0) return [];
    const n = Math.floor(t / e);
    let a = t % e;
    return Array.from({
        length: e
    }, () => {
        const o = a > 0 ? 1 : 0;
        return a -= o, n + o
    })
}

function jt(t, e, n, a) {
    const o = (e == null ? void 0 : e.effectivePrice) ?? 0;
    return {
        productId: t.id,
        name: t.name,
        variantLabel: (e == null ? void 0 : e.label) || "",
        url: t.url,
        image: (e == null ? void 0 : e.image) || t.image || "",
        qty: n,
        unitPrice: o,
        lineTotal: Q(o, n),
        group: a,
        sku: (e == null ? void 0 : e.sku) || ""
    }
}

function D(t, e, n, a) {
    return {
        productId: (t == null ? void 0 : t.id) || "",
        name: (t == null ? void 0 : t.name) || "Producto a confirmar",
        variantLabel: (e == null ? void 0 : e.label) || "",
        url: (t == null ? void 0 : t.url) || "https://irrigar.com.ar/",
        image: (e == null ? void 0 : e.image) || (t == null ? void 0 : t.image) || "",
        qty: n,
        unitPrice: (e == null ? void 0 : e.effectivePrice) ?? null,
        reason: a
    }
}

function _t(t) {
    const e = _(t);
    return !/MP Rotator|R-VAN/i.test(e)
}

function ut(t, e, n) {
    if (!t) return null;
    const a = t.variants.filter(_t);
    for (const u of n) {
        const r = a.find(c => u.test(_(c)));
        if (r && A(r) >= e) return r
    }
    const o = a.find(u => A(u) >= e);
    return o || a.find(u => A(u) > 0) || a[0] || t.variants[0] || null
}

function L(t, e, n, a, o) {
    const i = [],
        u = [];
    if (!t || n <= 0) return {
        lines: i,
        consult: u,
        used: 0
    };
    const r = A(e),
        c = Math.min(n, Number.isFinite(r) ? r : n);
    c > 0 && e && i.push(jt(t, e, c, a));
    const $ = n - c;
    return $ > 0 && u.push(D(t, e, $, o)), {
        lines: i,
        consult: u,
        used: c
    }
}

function Zt(t, e) {
    const n = k(t, p.psu04),
        a = k(t, p.uniSpray),
        o = [/15A/i, /12A/i, /17A/i, /10A/i],
        i = [/15 VAN/i, /12 VAN/i, /18 VAN/i, /10 VAN/i],
        u = ut(n, e, o);
    if (n && u && A(u) >= e) return {
        product: n,
        variant: u
    };
    const r = ut(a, e, i);
    return a && r && A(r) >= e ? {
        product: a,
        variant: r
    } : n && u && A(u) > 0 ? {
        product: n,
        variant: u
    } : a && r ? {
        product: a,
        variant: r
    } : {
        product: n || a,
        variant: u || r
    }
}

function Dt(t, e) {
    const n = k(t, p.pgj),
        a = k(t, p.rainBird3504),
        o = (n == null ? void 0 : n.variants[0]) || null,
        i = (a == null ? void 0 : a.variants[0]) || null;
    return n && A(o) >= e ? {
        product: n,
        variant: o
    } : a && A(i) >= e ? {
        product: a,
        variant: i
    } : n && A(o) > 0 ? {
        product: n,
        variant: o
    } : a ? {
        product: a,
        variant: i
    } : {
        product: n,
        variant: o
    }
}

function et(t) {
    const e = t.name || "",
        n = e.match(/(\d+)\s*(Zonas?|Estaciones?)/i);
    return n ? Number(n[1]) : /1ZEHTMR/i.test(e) || /BTT-101/i.test(e) ? 1 : /BTT-201/i.test(e) ? 2 : null
}

function qt(t) {
    const e = t.name || "";
    return /^Kit /i.test(e) || /8 Zonas/i.test(e) && /Rainpoint/i.test(e) ? !1 : /Trebo|Rainpoint|Rain Point|BTT|1ZEHTMR|Canilla/i.test(e)
}

function q(t, e) {
    const n = t.map(i => ({
            product: i,
            zones: et(i),
            variant: i.variants.find(u => u.available) || i.variants[0]
        })).filter(i => i.zones && i.variant),
        a = n.filter(i => i.zones >= e && i.variant.available).sort((i, u) => i.variant.effectivePrice - u.variant.effectivePrice || i.zones - u.zones);
    return a[0] ? a[0] : n.filter(i => i.variant.available).sort((i, u) => u.zones - i.zones || i.variant.effectivePrice - u.variant.effectivePrice)[0] || n[0] || null
}

function Kt(t) {
    if (!qt(t)) return !1;
    const e = t.name || "";
    return !(/Bluetooth|BTT/i.test(e) || /Wi-Fi|WiFi/i.test(e) && !/Sin Wi-Fi/i.test(e))
}

function Gt(t, e) {
    const n = t.products.filter(Kt);
    return q(n, e)
}

function K(t, e) {
    const n = k(t, e);
    return n ? {
        product: n,
        variant: n.variants[0] || null,
        zones: et(n)
    } : null
}

function Ut(t, e, n) {
    var y, P, v, z, E, C;
    const a = K(t, e),
        o = K(t, n),
        i = K(t, p.rainpointHub),
        u = ((y = a == null ? void 0 : a.variant) == null ? void 0 : y.effectivePrice) ?? Number.POSITIVE_INFINITY,
        r = (((P = o == null ? void 0 : o.variant) == null ? void 0 : P.effectivePrice) ?? Number.POSITIVE_INFINITY) + (((v = i == null ? void 0 : i.variant) == null ? void 0 : v.effectivePrice) ?? Number.POSITIVE_INFINITY),
        c = !!((z = a == null ? void 0 : a.variant) != null && z.available),
        $ = !!((E = o == null ? void 0 : o.variant) != null && E.available && ((C = i == null ? void 0 : i.variant) != null && C.available));
    return c && (!$ || u <= r) ? {
        mode: "kit",
        kit: a
    } : $ || o ? {
        mode: "parts",
        programmer: o,
        hub: i
    } : a ? {
        mode: "kit",
        kit: a
    } : {
        mode: "parts",
        programmer: o,
        hub: i
    }
}

function pt(t, e, n, a, o, i, u) {
    var E, C;
    const r = e <= 1 ? 1 : 2,
        c = e <= 2 ? 1 : Math.ceil(e / 2);
    if (e > 2 && o.push(`Los programadores de canilla con Bluetooth o Wi-Fi llegan a 2 zonas por equipo. Sumamos ${c} equipos para cubrir las ${e} zonas.`), n === "bluetooth" && !a) {
        const x = r === 1 ? p.btt101 : p.btt201,
            G = r === 1 ? p.rainpointHtv157 : p.rainpointBt2,
            B = K(t, x),
            F = K(t, G),
            W = (E = B == null ? void 0 : B.variant) != null && E.available ? B : (C = F == null ? void 0 : F.variant) != null && C.available ? F : B || F;
        if (!W) return null;
        const O = L(W.product, W.variant, c, "control", "El programador Bluetooth de canilla no tiene stock.");
        return i.push(...O.lines), u.push(...O.consult), W.product
    }
    const $ = n === "wifi" ? r === 1 ? p.kitWifi1 : p.kitWifi2 : r === 1 ? p.kitBtWifi1 : p.kitBtWifi2,
        y = n === "wifi" ? r === 1 ? p.rainpointWifi1 : p.rainpointWifi2 : r === 1 ? p.rainpointHtv157 : p.rainpointBt2,
        P = Ut(t, $, y);
    if (P.mode === "kit" && P.kit) {
        const x = L(P.kit.product, P.kit.variant, c, "control", "El kit Rainpoint con Hub no tiene stock.");
        return i.push(...x.lines), u.push(...x.consult), P.kit.product
    }
    if (!P.programmer) return null;
    const v = L(P.programmer.product, P.programmer.variant, c, "control", "El programador Rainpoint de canilla no tiene stock.");
    i.push(...v.lines), u.push(...v.consult);
    const z = j(t, p.rainpointHub, "control", "El Hub Wi-Fi Rainpoint no tiene stock.");
    return i.push(...z.lines), u.push(...z.consult), P.programmer.product
}

function Qt(t, e, n) {
    const a = t.products.filter(r => !/^Kit /i.test(r.name));
    let o;
    if (n) {
        o = a.filter($ => /RC2/i.test($.name) && /Wi-Fi/i.test($.name));
        const r = q(o, e);
        if (r && r.zones >= e && r.variant.available) return r;
        const c = a.filter($ => /Hunter X2/i.test($.name) && /WAND \(Incluido\)/i.test($.name));
        return q(c, e) || r
    }
    o = a.filter(r => /X-Core/i.test(r.name) || /ESP-TM2/i.test(r.name));
    const i = q(o, e);
    if (i && i.zones >= e && i.variant.available) return i;
    const u = a.filter(r => /Hunter X2/i.test(r.name));
    return q(u, e) || i
}

function te(t) {
    return t === "red-poca" ? ["Con poca presión de red conviene que te asesoremos por WhatsApp antes de comprar. No sumamos una bomba automática en este caso."] : []
}

function agregarPresscontrol(catalogo, lineas, consult) {
    const press = k(catalogo, p.presscontrol),
        variante = (press == null ? void 0 : press.variants[0]) || null;
    if (variante != null && variante.available) {
        const extra = L(press, variante, 1, "bombeo", "El Presscontrol no tiene stock.");
        lineas.push(...extra.lines), consult.push(...extra.consult)
    } else consult.push(D(press, variante, 1, "El Presscontrol no tiene stock."));
}

const AVISO_POZO = "En pozo no sumamos Presscontrol automático. Si necesitás arranque automatizado, lo vemos por WhatsApp.";

// El cliente ya tiene bomba: no se elige ni se cotiza ninguna. En tanque sigue yendo el Presscontrol.
function agregarBombeoPropio(catalogo, inputs, notices, groups, consult) {
    if (inputs.water === "pozo") {
        notices.push(AVISO_POZO);
        return
    }
    const lineas = [];
    agregarPresscontrol(catalogo, lineas, consult);
    groups.push({
        id: "bombeo",
        title: "Bombeo desde tanque o cisterna",
        detail: "Presscontrol para la bomba que ya tenés",
        lines: lineas
    })
}

function agregarBombeo(catalogo, inputs, contexto, notices, groups, consult) {
    const demanda = demandaHidraulica({
        water: inputs.water,
        wellDepth: inputs.wellDepth,
        wellPhase: inputs.wellPhase,
        lawnKind: contexto.lawnKind,
        lawnHeads: contexto.lawnHeads,
        lawnZones: contexto.lawnZones,
        system: inputs.system,
        dripMeters: inputs.dripMeters,
        pots: inputs.pots,
        dripType: inputs.dripType,
        microSprayStakes: inputs.microSprayStakes,
        lawnM2: inputs.lawnM2
    });
    if (!demanda.needed) return null;
    const eleccion = elegirBomba(catalogo, demanda);
    const detalleHidraulico = `Altura necesaria ≈ ${demanda.alturaM.toFixed(0)} m · caudal de una zona ≈ ${demanda.caudalM3h.toFixed(1)} m³/h`;
    if (!eleccion.ok) {
        notices.push(eleccion.motivo);
        consult.push({
            productId: "",
            name: inputs.water === "pozo" ? "Bomba sumergible a confirmar" : "Bomba centrífuga a confirmar",
            variantLabel: "",
            url: "https://irrigar.com.ar/",
            qty: 1,
            unitPrice: null,
            reason: eleccion.motivo
        });
        return {
            help: true,
            notice: eleccion.motivo
        };
    }
    const lineas = [];
    const bomba = L(eleccion.product, eleccion.variant, 1, "bombeo", "La bomba recomendada no tiene stock.");
    lineas.push(...bomba.lines), consult.push(...bomba.consult);
    if (inputs.water === "tanque") {
        agregarPresscontrol(catalogo, lineas, consult);
    } else {
        notices.push(AVISO_POZO);
    }
    if (eleccion.exigente) notices.push("El jardín es exigente: si el recorrido es muy largo o el caudal real es mayor, confirmamos la bomba por WhatsApp.");
    groups.push({
        id: "bombeo",
        title: inputs.water === "pozo" ? "Bombeo desde pozo" : "Bombeo desde tanque o cisterna",
        detail: inputs.water === "pozo" ? `Bomba sumergible · ${detalleHidraulico}` : `Bomba centrífuga + Presscontrol · ${detalleHidraulico}`,
        lines: lineas
    });
    return {
        help: false,
        pump: eleccion.product
    };
}

function ee(t, e) {
    var at, it;
    const n = Nt(e),
        a = [...te(n.water)],
        o = [],
        i = [],
        u = n.lawnM2 > 0,
        r = n.dripMeters > 0 || n.pots > 0 || n.microSprayStakes > 0;
    if (!u && !r) return {
        inputs: n,
        ready: !1,
        notices: [],
        groups: [],
        consult: [],
        lines: [],
        totals: ne(),
        summary: null
    };
    const c = Ot(n.lawnM2, n.mpRotator),
        $ = c.kind ? Vt(c.kind, n.system) : 0,
        y = c.heads > 0 ? Math.ceil(c.heads / $) : 0,
        P = r ? 1 : 0,
        v = y + P;
    if (n.system === "canilla" && v > 4 && a.push("Con canilla el sistema queda más cómodo hasta 4 zonas. Para este jardín te conviene un equipo Multizona 24 V; igual te armamos una propuesta y lo vemos por WhatsApp."), c.kind === "mp") {
        const s = k(t, p.pros04),
            d = Z(s, h => h.label === c.spec.variant),
            f = L(s, d, c.heads, "cesped", "Falta stock del difusor Hunter PROS-04 con MP Rotator para completar el césped.");
        J(f.used, Math.max(y, 1)).forEach((h, g) => {
            h <= 0 || !f.lines[0] || o.push({
                id: `cesped-${g+1}`,
                title: `Zona ${g+1} · Césped`,
                detail: `${h} MP Rotator ${c.spec.label}`,
                lines: [{
                    ...f.lines[0],
                    qty: h,
                    lineTotal: Q(f.lines[0].unitPrice, h)
                }]
            })
        }), i.push(...f.consult)
    }
    if (c.kind === "spray") {
        const s = Zt(t, c.heads),
            d = L(s.product, s.variant, c.heads, "cesped", "Falta stock de toberas para completar el césped.");
        J(d.used, Math.max(y, 1)).forEach((M, h) => {
            M <= 0 || !d.lines[0] || o.push({
                id: `cesped-${h+1}`,
                title: `Zona ${h+1} · Césped`,
                detail: `${M} tobera${M===1?"":"s"} emergente${M===1?"":"s"}`,
                lines: [{
                    ...d.lines[0],
                    qty: M,
                    lineTotal: Q(d.lines[0].unitPrice, M)
                }]
            })
        }), i.push(...d.consult)
    }
    if (c.kind === "rotor") {
        const s = Dt(t, c.heads),
            d = L(s.product, s.variant, c.heads, "cesped", "Falta stock de rotores para completar el césped.");
        J(d.used, Math.max(y, 1)).forEach((M, h) => {
            M <= 0 || !d.lines[0] || o.push({
                id: `cesped-${h+1}`,
                title: `Zona ${h+1} · Césped`,
                detail: `${M} rotor${M===1?"":"es"}`,
                lines: [{
                    ...d.lines[0],
                    qty: M,
                    lineTotal: Q(d.lines[0].unitPrice, M)
                }]
            })
        }), i.push(...d.consult)
    }
    if (r) {
        const s = [],
            d = y + 1,
            f = n.dripMeters > 0 && n.dripType === "micro4mm",
            M = n.dripMeters > 0 && n.dripType === "eurodrip16mm";
        if (f) {
            const h = k(t, p.microgoteo),
                g = Z(h, S => /30\s*cm/i.test(_(S))),
                b = Math.max(1, Math.ceil(n.dripMeters / It));
            if (!g || !g.available) i.push(D(h, g, b, "El microgoteo con goteros cada 30 cm no tiene stock. No lo reemplazamos por la variante de 15 cm."));
            else {
                const S = L(h, g, b, "goteo", "Falta stock del microgoteo de 30 cm. No lo reemplazamos por la variante de 15 cm.");
                s.push(...S.lines), i.push(...S.consult)
            }
        }
        if (M) {
            const h = k(t, p.eurodrip),
                g = Math.max(1, Math.ceil(n.dripMeters / Rt)),
                b = L(h, h == null ? void 0 : h.variants[0], g, "goteo", "Falta stock de la manguera Eurodrip de 16 mm.");
            s.push(...b.lines), i.push(...b.consult);
            const S = Math.max(2, Math.ceil(n.dripMeters / 50)),
                R = k(t, p.conectorInicial16),
                H = L(R, R == null ? void 0 : R.variants[0], S, "goteo", "Falta stock del conector inicial 16 mm.");
            s.push(...H.lines), i.push(...H.consult), a.push(V.drip16)
        }
        if (n.pots > 0) {
            const h = Math.max(10, Math.ceil(n.pots * 1.5)),
                g = Math.max(1, Math.ceil(h / Ct)),
                b = k(t, p.microtubo),
                S = L(b, b == null ? void 0 : b.variants[0], g, "goteo", "Falta stock de microtubo para las macetas.");
            s.push(...S.lines), i.push(...S.consult);
            const R = k(t, p.goteroEstaca),
                H = L(R, R == null ? void 0 : R.variants[0], n.pots, "goteo", "Falta stock de goteros con estaca.");
            s.push(...H.lines), i.push(...H.consult)
        }
        if (n.microSprayStakes > 0) {
            const h = k(t, p.estacasMicro);
            for (const angulo of angulosPedidos(n.microSprayByAngle)) {
                const g = Z(h, S => S.label === angulo),
                    b = L(h, g, n.microSprayByAngle[angulo], "goteo", `Falta stock de estacas de microaspersión ${angulo}.`);
                s.push(...b.lines), i.push(...b.consult)
            }
            if (n.pots <= 0) {
                const S = Math.max(10, Math.ceil(n.microSprayStakes * 1.5)),
                    R = Math.max(1, Math.ceil(S / Ct)),
                    H = k(t, p.microtubo),
                    Y = L(H, H == null ? void 0 : H.variants[0], R, "goteo", "Falta stock de microtubo para las estacas de microaspersión.");
                s.push(...Y.lines), i.push(...Y.consult)
            }
        }
        if (f || n.pots > 0 || n.microSprayStakes > 0) {
            const h = k(t, p.conectores),
                g = f ? n.dripMeters : 0,
                b = n.pots,
                st = n.microSprayStakes,
                S = {
                    Tee: (g > 0 ? Math.max(2, Math.ceil(g / 15)) : 0) + (b > 0 ? Math.max(1, b - 1) : 0) + (st > 0 ? Math.max(1, Math.ceil(st / 4)) : 0),
                    Empalme: (g > 0 ? Math.max(2, Math.ceil(g / 15)) : 0) + (b > 0 ? Math.max(2, Math.ceil(b / 5)) : 0) + (st > 0 ? Math.max(2, Math.ceil(st / 4)) : 0),
                    Codo: (g > 0 ? Math.max(2, Math.ceil(g / 20)) : 0) + (b > 0 ? 2 : 0) + (st > 0 ? 2 : 0),
                    Tapón: (g > 0 ? Math.max(2, Math.ceil(g / 30)) : 0) + (b > 0 ? 2 : 0) + (st > 0 ? 2 : 0)
                };
            for (const [R, H] of Object.entries(S)) {
                if (H <= 0) continue;
                const Y = Z(h, st => _(st).trim() === R || st.label === R),
                    ot = L(h, Y, H, "goteo", `Falta stock de conectores microtubo 4 mm ${R}.`);
                s.push(...ot.lines), i.push(...ot.consult)
            }
        }
        o.push({
            id: "goteo",
            title: `Zona ${d} · ${[n.dripMeters > 0 ? "Goteo" : "", n.pots > 0 ? "macetas" : "", n.microSprayStakes > 0 ? "microaspersión" : ""].filter(Boolean).join(", ").replace(/^./, c => c.toUpperCase()) || "Goteo"}`,
            detail: n.lawnM2 > 0 ? "Línea propia, separada del césped" : "Zona de goteo, canteros o microaspersión",
            lines: s
        })
    }
    const z = [];
    let E = null;
    const C = n.rainSensor || n.soilSensor;
    if (n.system === "canilla") {
        let s = null;
        if (C && n.canillaLink !== "standard") E = pt(t, Math.max(v, 1), n.canillaLink, !0, a, z, i);
        else if (C) {
            const d = Math.max(v, 1);
            d <= 1 ? s = ct(t, [p.rainpointHtv157, p.rainpointWifi1]) : d === 2 ? s = ct(t, [p.rainpointBt2, p.rainpointWifi2]) : (a.push("Para más de 2 zonas de canilla con sensores confirmamos por WhatsApp el programador Rainpoint compatible con Hub."), i.push({
                productId: "",
                name: "Programador Rainpoint compatible con Hub Wi-Fi",
                variantLabel: `${d} zonas`,
                url: "https://irrigar.com.ar/",
                qty: 1,
                unitPrice: null,
                reason: "Con sensores, el riego de canilla necesita un programador Rainpoint compatible con Hub. Lo confirmamos por WhatsApp."
            })), s != null && s.product && St.test(s.product.name) && (s = null)
        } else n.canillaLink !== "standard" ? E = pt(t, Math.max(v, 1), n.canillaLink, !1, a, z, i) : s = Gt(t, Math.max(v, 1));
        if (s) {
            E = s.product;
            const d = L(s.product, s.variant, 1, "control", "El programador de canilla recomendado no tiene stock.");
            z.push(...d.lines), i.push(...d.consult);
            const f = s.zones || et(s.product);
            f && f < v && a.push(`El programador de canilla disponible llega a ${f} zona${f===1?"":"s"}. Te confirmamos por WhatsApp cómo cubrir las ${v} zonas.`), !C && v === 1 && s.product.id === p.itv112 && a.push(V.itv112Rain)
        }
        if (C && n.canillaLink === "standard") {
            const d = j(t, p.rainpointHub, "control", "El Hub Wi-Fi Rainpoint no tiene stock.");
            z.push(...d.lines), i.push(...d.consult)
        }
    } else {
        const s = Qt(t, Math.max(v, 1), n.wifi);
        if (s) {
            E = s.product;
            const b = L(s.product, s.variant, 1, "control", "El programador Multizona recomendado no tiene stock.");
            z.push(...b.lines), i.push(...b.consult), s.zones < v && a.push(`El programador disponible llega a ${s.zones} estaciones. Te confirmamos por WhatsApp cómo cubrir las ${v} zonas.`)
        }
        const d = k(t, p.pgv100),
            f = Z(d, b => /Hembra\s*\/\s*Hembra/i.test(_(b))),
            M = L(d, f, Math.max(v, 1), "control", "Falta stock de electroválvulas Hunter PGV-100 Hembra/Hembra.");
        if (z.push(...M.lines), i.push(...M.consult), v >= 2 && n.manifold !== !1) {
            const b = k(t, p.manifoldOne),
                S = zt(_(f)),
                R = Z(b, Y => Y.label === S),
                H = L(b, R, v, "control", `Falta stock del colector manifold 1" ${(R==null?void 0:R.label)||""}.`.trim());
            z.push(...H.lines), i.push(...H.consult), a.push(V.manifoldVariants)
        }
    }
    o.push({
        id: "control",
        title: "Control del riego",
        detail: n.system === "canilla" ? `Programador de canilla · ${rt[n.canillaLink]}` : "Programador 24 V y electroválvulas",
        lines: z
    });
    let pumpHelp = null;
    if (n.hasPump) agregarBombeoPropio(t, n, a, o, i);
    else if (llevaBomba(n.water)) {
        pumpHelp = agregarBombeo(t, n, {
            lawnKind: c.kind,
            lawnHeads: c.heads,
            lawnZones: y,
            system: n.system
        }, a, o, i)
    }
    if (n.rainSensor || n.soilSensor) {
        const s = [];
        if (n.rainSensor) {
            let d = p.rainRainpoint;
            if (n.system === "multizona" && (d = p.rainHunter, Ft(E) === "rainbird")) {
                const M = k(t, p.rainRainBird);
                d = (it = M == null ? void 0 : M.variants[0]) != null && it.available ? p.rainRainBird : p.rainHunter
            }
            const f = j(t, d, "sensores", "El sensor de lluvia recomendado no tiene stock.");
            s.push(...f.lines), i.push(...f.consult)
        }
        if (n.soilSensor) {
            const d = j(t, n.system === "multizona" ? p.soilHunter : p.soilRainpoint, "sensores", "El sensor de humedad de suelo recomendado no tiene stock.");
            s.push(...d.lines), i.push(...d.consult)
        }
        s.length && o.push({
            id: "sensores",
            title: "Sensores",
            detail: "Opcionales, según el sistema elegido",
            lines: s
        }), n.system === "canilla" && a.push(V.canillaHub), n.system === "multizona" && n.rainSensor && n.soilSensor && Wt(E) && a.push(V.multizonaBoth)
    }
    const x = [],
        G = o.flatMap(s => s.lines),
        B = G.some(s => /MP Rotator/i.test(`${s.name} ${s.variantLabel}`)),
        F = G.some(s => s.productId === p.pgj || s.productId === p.pgp);
    if (c.kind === "spray" || c.kind === "mp") {
        const s = k(t, p.codo12),
            d = (s == null ? void 0 : s.variants.find(u => u.available)) || (s == null ? void 0 : s.variants[0]) || null,
            f = L(s, d, c.heads, "accesorios", "Falta stock del codo inserto Hunter 1/2\" para las toberas.");
        x.push(...f.lines), i.push(...f.consult)
    }
    if (c.kind === "rotor") {
        const s = G.find(d => d.productId === p.pgj || d.productId === p.rainBird3504 || d.productId === p.pgp || d.productId === p.rainBird5004),
            d = s && (s.productId === p.pgp || s.productId === p.rainBird5004) ? p.codo34 : p.codo12,
            f = k(t, d),
            h = (f == null ? void 0 : f.variants.find(u => u.available)) || (f == null ? void 0 : f.variants[0]) || null,
            g = L(f, h, c.heads, "accesorios", d === p.codo34 ? "Falta stock del codo inserto Hunter 3/4\" para los rotores." : "Falta stock del codo inserto Hunter 1/2\" para los rotores.");
        x.push(...g.lines), i.push(...g.consult)
    }
    if (B) {
        const s = j(t, p.mpTool, "accesorios", "La herramienta de ajuste MP Rotator no tiene stock.");
        x.push(...s.lines), i.push(...s.consult)
    }
    if (F) {
        const s = j(t, p.rotorKey, "accesorios", "La llave de regulación Hunter para rotores no tiene stock.");
        x.push(...s.lines), i.push(...s.consult)
    }
    x.length && o.push({
        id: "accesorios",
        title: "Accesorios y herramientas",
        detail: "Solo lo compatible con los emisores elegidos",
        lines: x
    });
    const W = o.flatMap(s => s.lines),
        O = W.reduce((s, d) => s + d.lineTotal, 0),
        Mt = mt(O);
    return {
        inputs: n,
        ready: !0,
        notices: a,
        groups: o.filter(s => s.lines.length > 0),
        consult: i,
        lines: W,
        pumpHelp: pumpHelp,
        totals: {
            subtotal: O,
            transfer: Lt(O),
            installment: kt(O),
            shipping: Mt
        },
        summary: {
            lawnKind: c.kind,
            lawnHeads: c.heads,
            lawnZones: y,
            dripZones: P,
            totalZones: v,
            manifoldEligible: n.system === "multizona" && v >= 2,
            manifoldIncluded: n.system === "multizona" && v >= 2 && n.manifold !== !1,
            canillaLink: n.system === "canilla" ? n.canillaLink : null,
            canillaLinkLabel: n.system === "canilla" ? rt[n.canillaLink] : null
        }
    }
}

function ne() {
    return {
        subtotal: 0,
        transfer: 0,
        installment: 0,
        shipping: mt(0)
    }
}
const w = t => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`,
    ae = {
        droplet: w('<path d="M12 3s6 6.2 6 10.2A6 6 0 1 1 6 13.2C6 9.2 12 3 12 3z"/>'),
        lawn: w('<path d="M4 19c2-6 4-9 8-9s6 3 8 9"/><path d="M12 10V5"/><path d="M9 7c1.2-1.6 2.2-2.4 3-3 0.8.6 1.8 1.4 3 3"/>'),
        drip: w('<path d="M3 6h18"/><path d="M7 6v2"/><path d="M17 6v2"/><path d="M7 12s2 2.3 2 3.7a2 2 0 0 1-4 0C5 14.3 7 12 7 12z"/><path d="M17 12s2 2.3 2 3.7a2 2 0 0 1-4 0c0-1.4 2-3.7 2-3.7z"/>'),
        pot: w('<path d="M8 10h8l-1 9H9L8 10z"/><path d="M7 10h10"/><path d="M12 10V6"/><path d="M10 6c.6-1.4 1.4-2 2-2s1.4.6 2 2"/>'),
        tap: w('<path d="M3 9h9a5 5 0 0 1 5 5v1h-4v-1a1 1 0 0 0-1-1H3z"/><path d="M8 9V5"/><path d="M5 5h6"/><path d="M15 18.5v2"/>'),
        zones: w('<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13" width="7" height="7" rx="1.5"/><rect x="13.5" y="13" width="7" height="7" rx="1.5"/>'),
        pressure: w('<path d="M5.6 18.4a9 9 0 1 1 12.8 0"/><path d="M12 12l4-4"/><circle cx="12" cy="12" r="1.2"/>'),
        lowPressure: w('<path d="M5.6 18.4a9 9 0 1 1 12.8 0"/><path d="M12 12l-4.5 2.5"/><circle cx="12" cy="12" r="1.2"/>'),
        tank: w('<path d="M5 7v12c0 1.1 3.1 2 7 2s7-.9 7-2V7"/><ellipse cx="12" cy="6" rx="7" ry="2.6"/><path d="M5 13c1.2 1 2.4 1 3.5 0s2.3-1 3.5 0 2.4 1 3.5 0 2.3-1 3.5 0"/>'),
        well: w('<path d="M4 9l8-6 8 6"/><path d="M6 8v6"/><path d="M18 8v6"/><path d="M4 14h16l-1.5 7h-13z"/><path d="M12 5v5"/><path d="M10 10h4"/>'),
        wifi: w('<path d="M5 10.5a10 10 0 0 1 14 0"/><path d="M8 13.5a6 6 0 0 1 8 0"/><path d="M12 18h.01"/>'),
        bluetooth: w('<path d="M8 7l8 5-8 5V7z"/><path d="M12 3v18"/><path d="M8 12h8"/>'),
        truck: w('<path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>'),
        info: w('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/>'),
        whatsapp: w('<path d="M3.5 20.5l1.3-4.2a8.7 8.7 0 1 1 3.1 3z"/><path d="M9.3 7.8c-.9.6-1 1.7-.5 2.9 1 2.2 2.5 3.7 4.7 4.6 1.2.4 2.2.2 2.8-.7l-2-1.5-1.1.8c-1-.5-1.7-1.2-2.2-2.2l.8-1.1z"/>'),
        copy: w('<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'),
        check: w('<path d="M5 12.5l4.2 4.2L19 7.5"/>'),
        tag: w('<path d="M3.5 11.5V4.5a1 1 0 0 1 1-1h7l9 9-8 8z"/><circle cx="8" cy="8" r="1.3"/>'),
        card: w('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><path d="M7 15h3"/>'),
        leaf: w('<path d="M5 19c8 0 13-6 14-14-8 1-14 6-14 14z"/><path d="M5 19c3-4 7-7 12-9"/>'),
        pin: w('<path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"/><circle cx="12" cy="11" r="1.8"/>'),
        rain: w('<path d="M7 15a4 4 0 0 1 .4-8 5 5 0 0 1 9.5 1.4A3.5 3.5 0 0 1 17 15H7z"/><path d="M8 18v2"/><path d="M12 18v2"/><path d="M16 18v2"/>'),
        soil: w('<path d="M12 20V11"/><path d="M12 11c-2.4-1-4-3.2-4-5.5C10.2 6.2 12 8 12 11z"/><path d="M12 13c2.2-.8 3.6-2.6 3.6-4.6C13.6 9 12 10.6 12 13z"/><path d="M5 20h14"/>')
    },
    ie = "5492254595590",
    oe = {
        canilla: "De canilla",
        multizona: "Multizona 24 V"
    },
    se = {
        "red-buena": "Red con buena presión",
        "red-poca": "Red con poca presión",
        tanque: "Tanque elevado / cisterna",
        pozo: "Pozo"
    };

function re(t) {
    var i;
    const {
        inputs: e,
        summary: n
    } = t, a = ["Datos del jardín"];
    if (e.lawnM2 > 0) {
        const u = (n == null ? void 0 : n.lawnKind) === "rotor" ? "rotores" : (n == null ? void 0 : n.lawnKind) === "mp" ? "MP Rotator" : "toberas";
        a.push(`- Césped: ${e.lawnM2} m² (${(n==null?void 0:n.lawnHeads)||0} ${u})`)
    } else a.push("- Césped: no indicado");
    if (e.dripMeters > 0) {
        const u = e.dripType === "eurodrip16mm" ? "Caño de goteo Eurodrip 1/2\" 16 mm" : "Microgoteo 4 mm";
        a.push(`- Goteo: ${e.dripMeters} m lineales (${u})`)
    }
    e.pots > 0 && a.push(`- Macetas: ${e.pots}`), e.microSprayStakes > 0 && a.push(`- Estacas de microaspersión: ${e.microSprayStakes} (${detalleEstacas(e.microSprayByAngle)})`), e.dripMeters <= 0 && e.pots <= 0 && e.microSprayStakes <= 0 && a.push("- Goteo / canteros: no indicado"), a.push(`- Sistema: ${oe[e.system]}${e.system==="multizona"&&e.wifi?" con Wi-Fi":""}`), e.system === "canilla" && ((i = t.summary) != null && i.canillaLinkLabel) && a.push(`- Conectividad de canilla: ${t.summary.canillaLinkLabel}`), a.push(`- Agua: ${se[e.water]}`), e.hasPump && a.push("- Bomba: ya tengo"), e.water === "pozo" && !e.hasPump && a.push(`- Alimentación: ${e.wellPhase === "tri" ? "Trifásica 380 V" : "Monofásica 220 V"}`), e.water === "pozo" && !e.hasPump && a.push(`- Profundidad del agua: ${{"hasta-15":"Hasta 15 m","15-35":"15 a 35 m","35-60":"35 a 60 m","mas-60":"Más de 60 m"}[e.wellDepth]}`), n != null && n.totalZones && a.push(`- Zonas estimadas: ${n.totalZones}`);
    const o = [];
    return e.rainSensor && o.push("sensor de lluvia"), e.soilSensor && o.push("sensor de humedad de suelo"), a.push(o.length ? `- Sensores: ${o.join(" y ")}` : "- Sensores: no indicados"), n != null && n.manifoldIncluded && a.push('- Colector manifold 1": incluido'), e.mpRotator && a.push("- Césped: preferencia MP Rotator"), a
}

function le(t) {
    const e = ["Productos"];
    for (const n of t.groups) {
        e.push(`${n.title}`);
        for (const a of n.lines) {
            const o = a.variantLabel ? ` (${a.variantLabel})` : "";
            e.push(`- ${a.qty} × ${a.name}${o}: ${I(a.lineTotal)}`)
        }
    }
    return e
}

function ht(t) {
    if (!(t != null && t.ready)) return `Hola Irrigar, quiero armar un pedido de riego.

${tt}`;
    const e = ["Hola Irrigar, armé este pedido con la Calculadora de Riego:", "", ...re(t), "", ...le(t), "", ...(t.lines.length ? [SIN_CANO, ""] : []), `Total: ${I(t.totals.subtotal)}`, `10% OFF efectivo o transferencia: ${I(t.totals.transfer)}`, `3 cuotas sin interés: ${I(t.totals.installment,{cents:!0})}`, t.totals.shipping.free ? "Envío: Envío gratis incluido" : `Envío: ${t.totals.shipping.label}`];
    if (t.consult.length) {
        e.push("", "Consultar disponibilidad por WhatsApp");
        for (const n of t.consult) {
            const a = n.variantLabel ? ` (${n.variantLabel})` : "";
            e.push(`- ${n.qty} × ${n.name}${a}`)
        }
    }
    return t.notices.length && e.push("", ...t.notices.map(n => `- ${n}`)), e.push("", tt), e.join(`
`)
}

function ft(t) {
    return `https://wa.me/${ie}?text=${encodeURIComponent(ht(t))}`
}
const l = {
        catalog: null,
        inputs: At(),
        order: null,
        copied: !1
    },
    ce = [50, 150, 300, 500];

function m(t) {
    return document.querySelector(t)
}

function N(t) {
    return ae[t] || ""
}

function nt(t) {
    const e = String(t || "").replace(/^\.\//, "").replace(/^\//, "");
    return new URL(e, new URL("../", import.meta.url)).href
}

function ue() {
    const t = m("#app");
    t.innerHTML = `
    <header class="hero">
      <div class="shell hero-inner">
        <div class="hero-top">
          <a class="brand-mark" href="https://irrigar.com.ar/" aria-label="Ir a la tienda de Irrigar">
            <img src="${nt("logo_irrigar.svg")}" alt="Irrigar" width="135" height="54" />
          </a>
          <a class="hero-link" href="https://irrigar.com.ar/">Ir a la tienda</a>
        </div>
        <div class="hero-copy">
          <h1>Armá tu riego en menos de un minuto</h1>
          <p>Contanos cómo es tu jardín y te armamos la lista de materiales con precios. Después la pedís por WhatsApp.</p>
        </div>
      </div>
      ${escena()}
    </header>

    <main class="shell">
      <ul class="perks">
        <li>${N("tag")}<span><strong>10% OFF</strong> en efectivo o transferencia</span></li>
        <li>${N("card")}<span><strong>3 cuotas</strong> sin interés</span></li>
        <li>${N("truck")}<span><strong>Envío gratis</strong> desde ${I(U)}</span></li>
        <li>${N("pin")}<span><strong>Retiro</strong> en Pinamar y Valeria del Mar</span></li>
      </ul>

      <div class="layout">
        <form class="stack" id="calc-form">
          <section class="panel">
            <div class="panel-head">
              <div class="step">1</div>
              <div>
                <h2>Césped</h2>
                <p class="help">Elegí una medida o escribí los metros cuadrados.</p>
              </div>
            </div>
            <div class="presets" id="presets"></div>
            <button class="preset preset-drip" type="button" id="solo-goteo">Solo goteo / canteros</button>
            <div class="field-row">
              <label class="number-wrap">
                <input id="lawn" aria-label="Metros cuadrados de césped" type="number" min="0" max="5000" step="1" inputmode="decimal" placeholder="0" />
                <span class="unit">m²</span>
              </label>
              <input id="lawn-range" aria-label="Ajustar los metros cuadrados de césped" type="range" min="0" max="1500" step="10" />
            </div>
            <div class="wifi-toggle" id="mp-toggle" hidden>
              <div>
                <strong>Boquillas MP Rotator</strong>
                <div class="help">Riego más lento y de menor consumo.</div>
              </div>
              <button class="switch" id="mp-rotator" type="button" aria-pressed="false" aria-label="Preferir boquillas Hunter MP Rotator"></button>
            </div>
          </section>

          <section class="panel" id="panel-goteo">
            <div class="panel-head">
              <div class="step">2</div>
              <div>
                <h2>Goteo / Canteros</h2>
                <p class="help">Para canteros, cercos, huerta y macetas. Completá solo lo que tengas.</p>
              </div>
            </div>
            <div class="split">
              <div>
                <label class="mini-label" for="drip">Metros de riego por goteo</label>
                <label class="number-wrap">
                  <input id="drip" type="number" min="0" step="1" inputmode="decimal" placeholder="0" />
                  <span class="unit">m</span>
                </label>
              </div>
              <div>
                <label class="mini-label" for="pots">Cantidad de macetas</label>
                <label class="number-wrap">
                  <input id="pots" type="number" min="0" step="1" inputmode="numeric" placeholder="0" />
                  <span class="unit">u.</span>
                </label>
              </div>
            </div>
            <div class="drip-type" id="drip-type" hidden>
              <p class="mini-label">Tipo de caño de goteo</p>
              <div class="choices two" id="drip-type-choices"></div>
            </div>
            <div class="stakes-block">
              <p class="mini-label" id="stakes-label">Estacas de microaspersión</p>
              <p class="help">Elegí cuántas necesitás de cada ángulo.</p>
              <div class="stakes-list" id="stakes-list" role="group" aria-labelledby="stakes-label"></div>
            </div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <div class="step">3</div>
              <div>
                <h2>Tipo de sistema</h2>
                <p class="help">Cómo se va a prender y apagar el riego.</p>
              </div>
            </div>
            <div class="choices two" id="system-choices"></div>
            <div class="wifi-toggle" id="canilla-bluetooth-toggle" hidden>
              <div>
                <strong>Con Bluetooth</strong>
                <div class="help">Lo manejás con el celular, cerca del jardín. Hunter BTT o RainPoint.</div>
              </div>
              <button class="switch" id="canilla-bluetooth" type="button" aria-pressed="false" aria-label="Con Bluetooth"></button>
            </div>
            <div class="wifi-toggle" id="canilla-wifi-toggle" hidden>
              <div>
                <strong>Con Wi-Fi</strong>
                <div class="help">Lo manejás con la app desde cualquier lugar. Incluye el Hub Wi-Fi RainPoint.</div>
              </div>
              <button class="switch" id="canilla-wifi" type="button" aria-pressed="false" aria-label="Con Wi-Fi"></button>
            </div>
            <div class="wifi-toggle" id="wifi-toggle" hidden>
              <div>
                <strong>Quiero manejarlo desde el celular</strong>
                <div class="help">Programador Wi-Fi para el sistema Multizona.</div>
              </div>
              <button class="switch" id="wifi" type="button" aria-pressed="false" aria-label="Activar Wi-Fi"></button>
            </div>
            <div class="wifi-toggle" id="manifold-toggle" hidden>
              <div>
                <strong>Sumar colector 1"</strong>
                <div class="help">Rosca Macho para electroválvulas Hembra/Hembra y Rosca Hembra para Macho/Espiga.</div>
              </div>
              <button class="switch" id="manifold" type="button" aria-pressed="true" aria-label="Sumar colector manifold 1 pulgada"></button>
            </div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <div class="step">4</div>
              <div>
                <h2>Fuente de agua</h2>
                <p class="help">De dónde sale el agua para regar.</p>
              </div>
            </div>
            <div class="choices two" id="water-choices"></div>
            <div class="wifi-toggle" id="pump-toggle" hidden>
              <div>
                <strong>Ya tengo bomba</strong>
                <div class="help" id="pump-help"></div>
              </div>
              <button class="switch" id="has-pump" type="button" aria-pressed="false" aria-label="Ya tengo bomba" aria-describedby="pump-help"></button>
            </div>
            <div class="well-fields" id="well-fields" hidden>
              <p class="mini-label">Tipo de alimentación eléctrica</p>
              <div class="choices two" id="phase-choices"></div>
              <p class="mini-label">Profundidad aproximada del agua</p>
              <div class="choices two" id="depth-choices"></div>
              <p class="help">Usamos el nivel del agua cuando el pozo está en marcha, no la profundidad total de la perforación.</p>
            </div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <div class="step">5</div>
              <div>
                <h2>Sensores</h2>
                <p class="help">Opcionales. Podés sumar uno, los dos o ninguno.</p>
              </div>
            </div>
            <div class="choices two" id="sensor-choices"></div>
          </section>
        </form>

        <aside class="summary-col stack">
          <section class="summary" id="summary"></section>
          <div class="results" id="results"></div>
        </aside>
      </div>

    </main>

    <footer class="footer">
      <div class="shell footer-inner">
        <div>
          <strong>Irrigar</strong>
          <p>Riego, bombas y piscinas desde 2002. ${tt} Vendemos los materiales y te asesoramos.</p>
        </div>
        <div>
          <strong>Pinamar</strong>
          <p>Av. Intermédanos 901<br><a href="tel:+542254495519">(02254) 495519</a></p>
        </div>
        <div>
          <strong>Valeria del Mar</strong>
          <p>Av. Espora 2248</p>
        </div>
      </div>
    </footer>

    <div class="mobile-bar" id="mobile-bar" hidden></div>
  `, pe(), de(), me(), bt(), T()
}

function escena() {
    const pino = (x, y, e) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-4 0h8v-34h-8z" fill="#5b4332"/><path d="M0-128l30 44H17l23 34H24l24 32H-48l24-32h-16l23-34h-13z" fill="#1d5433"/><path d="M0-128l30 44H17l23 34H24l24 32H0z" fill="#17452a"/></g>`,
        gotas = "M0 0C-14-62-66-92-128-66M0 0C-10-52-44-70-84-46M0 0C14-62 66-92 128-66M0 0C10-52 44-70 84-46M0 0C-4-60-22-96-52-104M0 0C4-60 22-96 52-104";
    return `
      <svg class="scene" viewBox="0 0 760 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle cx="545" cy="96" r="30" fill="#f6d77a"/>
        <path d="M0 214c120-58 230-60 360-22s260 22 400-30v138H0z" fill="#3b7d52"/>
        ${pino(70, 226, .92)}${pino(142, 216, .66)}${pino(690, 212, 1.05)}${pino(620, 206, .7)}
        <path d="M0 246c150-44 300-40 430-18s230 12 330-14v86H0z" fill="#69ab4c"/>
        <path d="M0 276c190-30 420-26 760-12v36H0z" fill="#7ec141"/>
        <g transform="translate(380 246)">
          <path d="${gotas}" fill="none" stroke="#e9f8ff" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 10" class="spray"/>
          <path d="M-7 30V4h14v26z" fill="#1d1d1e"/><path d="M-10-4h20v9h-20z" fill="#33403a"/>
        </g>
        <path d="M488 282h150" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>
        ${[506, 545, 584, 623].map((t, e) => `<g transform="translate(${t} 281)"><path d="M0 0v-22" stroke="#1d5433" stroke-width="3"/><path d="M0-8c-13 0-15-9-15-13 10 0 15 5 15 13zM0-12c13 0 15-9 15-13-10 0-15 5-15 13z" fill="#1d5433"/><circle cy="-29" r="7.5" fill="${e % 2 ? "#ffffff" : "#f6d77a"}"/></g>`).join("")}
      </svg>`
}

// Dibuja el sector que moja cada estaca.
function iconoAngulo(t) {
    const sector = {
        "90°": '<path d="M12 12V3a9 9 0 0 1 9 9z"/>',
        "180°": '<path d="M3 12a9 9 0 0 1 18 0z"/>',
        "360°": '<circle cx="12" cy="12" r="9"/>'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${t === "360°" ? "" : '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2.7" opacity=".55"/>'}<g fill="currentColor">${sector[t]}</g></svg>`
}

// Devuelve la cantidad que quedó, ya limitada al tope total.
function ponerEstacas(angulo, cantidad) {
    const actual = l.inputs.microSprayByAngle,
        otras = totalEstacas(actual) - (actual[angulo] || 0),
        n = Math.min(MAX_ESTACAS - otras, Math.max(0, Math.round(Number(cantidad) || 0)));
    return l.inputs.microSprayByAngle = {
        ...actual,
        [angulo]: n
    }, n
}

function pe() {
    m("#presets").innerHTML = ce.map(t => `<button class="preset" type="button" data-preset="${t}">${t} m²</button>`).join(""), m("#drip-type-choices").innerHTML = [{
        id: "micro4mm",
        icon: "drip",
        title: "Microgoteo 4 mm",
        text: "Macetas y canteros chicos."
    }, {
        id: "eurodrip16mm",
        icon: "drip",
        title: 'Caño de goteo Eurodrip 1/2"',
        text: "Cercos, canteros largos y huerta."
    }].map(dt("dripType")).join(""), m("#stakes-list").innerHTML = ANGULOS_ESTACAS.map(t => `
    <div class="stakes-row" data-angle="${t}">
      <span class="stakes-name">${iconoAngulo(t)}${t}</span>
      <div class="stepper">
        <button type="button" data-step="-1" aria-label="Restar una estaca de ${t}">−</button>
        <label class="number-wrap">
          <input type="number" min="0" max="${MAX_ESTACAS}" step="1" inputmode="numeric" placeholder="0" aria-label="Cantidad de estacas de ${t}" />
        </label>
        <button type="button" data-step="1" aria-label="Sumar una estaca de ${t}">+</button>
      </div>
    </div>`).join("")
}

function de() {
    m("#system-choices").innerHTML = [{
        id: "canilla",
        icon: "tap",
        title: "De canilla",
        text: "A pilas, Bluetooth o Wi-Fi."
    }, {
        id: "multizona",
        icon: "zones",
        title: "Multizona 24 V",
        text: "De 4 a 14 zonas."
    }].map(dt("system")).join(""), m("#water-choices").innerHTML = [{
        id: "red-buena",
        icon: "pressure",
        title: "Red con buena presión",
        text: "Llega con fuerza a la canilla."
    }, {
        id: "red-poca",
        icon: "lowPressure",
        title: "Red con poca presión",
        text: "Te asesoramos antes de comprar."
    }, {
        id: "tanque",
        icon: "tank",
        title: "Tanque o cisterna",
        text: textoTanque(!1)
    }, {
        id: "pozo",
        icon: "well",
        title: "Pozo",
        text: "Bomba sumergible según profundidad."
    }].map(dt("water")).join(""), m("#phase-choices").innerHTML = [{
        id: "mono",
        icon: "pressure",
        title: "Monofásica (220 V)",
        text: "La más común en casas."
    }, {
        id: "tri",
        icon: "zones",
        title: "Trifásica (380 V)",
        text: "Si tenés corriente trifásica."
    }].map(dt("wellPhase")).join(""), m("#depth-choices").innerHTML = [{
        id: "hasta-15",
        icon: "well",
        title: "Hasta 15 m",
        text: "Pozo poco profundo."
    }, {
        id: "15-35",
        icon: "well",
        title: "15 a 35 m",
        text: "Profundidad media."
    }, {
        id: "35-60",
        icon: "well",
        title: "35 a 60 m",
        text: "Pozo profundo."
    }, {
        id: "mas-60",
        icon: "well",
        title: "Más de 60 m",
        text: "Puede hacer falta asesoramiento."
    }].map(dt("wellDepth")).join(""), m("#sensor-choices").innerHTML = [{
        id: "rainSensor",
        icon: "rain",
        title: "Sensor de lluvia",
        text: "Corta el riego cuando llueve."
    }, {
        id: "soilSensor",
        icon: "soil",
        title: "Sensor de humedad",
        text: "Riega cuando el suelo lo necesita."
    }].map(t => `
    <button class="choice sensor-card" type="button" data-sensor="${t.id}">
      <span class="choice-icon">${N(t.icon)}</span>
      <span>
        <strong>${t.title}</strong>
        <span>${t.text}</span>
      </span>
      <span class="tick">${N("check")}</span>
    </button>
  `).join("")
}

function textoTanque(hasPump) {
    return hasPump ? "Suma Presscontrol." : "Suma bomba y Presscontrol."
}

function dt(t) {
    return e => `
    <button class="choice" type="button" data-group="${t}" data-value="${e.id}">
      <span class="choice-icon">${N(e.icon)}</span>
      <span>
        <strong>${e.title}</strong>
        <span>${e.text}</span>
      </span>
      <span class="tick">${N("check")}</span>
    </button>
  `
}

function me() {
    m("#lawn").addEventListener("input", t => {
        const e = Math.min(5e3, Math.max(0, Number(t.target.value) || 0));
        l.inputs.lawnM2 = e, Number(t.target.value) > 5e3 && (t.target.value = "5000"), m("#lawn-range").value = String(Math.min(1500, e)), T()
    }), m("#lawn-range").addEventListener("input", t => {
        l.inputs.lawnM2 = Number(t.target.value) || 0, m("#lawn").value = String(l.inputs.lawnM2), T()
    }), m("#drip").addEventListener("input", t => {
        const e = Math.min(2e3, Math.max(0, Number(t.target.value) || 0));
        l.inputs.dripMeters = e, Number(t.target.value) > 2e3 && (t.target.value = "2000"), l.inputs.dripTypeManual || (l.inputs.dripType = e > 0 ? sugerirTipoGoteo(e) : null), T()
    }), m("#pots").addEventListener("input", t => {
        const e = Math.min(400, Math.max(0, Number(t.target.value) || 0));
        l.inputs.pots = e, Number(t.target.value) > 400 && (t.target.value = "400"), T()
    }), m("#stakes-list").addEventListener("input", t => {
        const n = ponerEstacas(t.target.closest("[data-angle]").dataset.angle, t.target.value);
        Number(t.target.value) > n && (t.target.value = String(n)), T()
    }), m("#stakes-list").addEventListener("focusout", t => {
        // Al salir del campo queda la cantidad que se cotiza: redondeada, sin negativos y dentro del tope.
        t.target.matches("input") && (t.target.value = String(l.inputs.microSprayByAngle[t.target.closest("[data-angle]").dataset.angle] || ""))
    }), m("#stakes-list").addEventListener("click", t => {
        const e = t.target.closest("[data-step]");
        if (!e) return;
        const angulo = e.closest("[data-angle]").dataset.angle;
        ponerEstacas(angulo, (l.inputs.microSprayByAngle[angulo] || 0) + Number(e.dataset.step)), bt(), T()
    }), m("#presets").addEventListener("click", t => {
        const e = t.target.closest("[data-preset]");
        e && (l.inputs.lawnM2 = Number(e.dataset.preset), bt(), T())
    }), m("#solo-goteo").addEventListener("click", () => {
        l.inputs.lawnM2 = 0, bt(), T();
        const e = m("#panel-goteo");
        e && (e.classList.add("highlight"), e.scrollIntoView({
            behavior: "smooth",
            block: "start"
        }), m("#drip")?.focus())
    }), document.body.addEventListener("click", t => {
        var a, o;
        const e = t.target.closest("[data-sensor]");
        if (e) {
            const i = e.dataset.sensor;
            l.inputs[i] = !l.inputs[i], T();
            return
        }
        const n = t.target.closest(".choice");
        if (n && (l.inputs[n.dataset.group] = n.dataset.value, n.dataset.group === "dripType" && (l.inputs.dripTypeManual = !0), n.dataset.group === "system" && (l.inputs.wifi = !1, l.inputs.bluetooth = !1), T()), t.target.closest("#canilla-bluetooth") && (l.inputs.bluetooth = !l.inputs.bluetooth, T()), t.target.closest("#canilla-wifi") && (l.inputs.wifi = !l.inputs.wifi, T()), t.target.closest("#wifi") && (l.inputs.wifi = !l.inputs.wifi, T()), t.target.closest("#has-pump") && (l.inputs.hasPump = !l.inputs.hasPump, T()), t.target.closest("#mp-rotator") && (l.inputs.mpRotator = !l.inputs.mpRotator, T()), t.target.closest("#manifold")) {
            const i = ((o = (a = l.order) == null ? void 0 : a.summary) == null ? void 0 : o.manifoldIncluded) !== !1;
            l.inputs.manifold = !i, T()
        }(t.target.closest("#copy-btn") || t.target.closest("#copy-btn-mobile")) && Me()
    })
}

function bt() {
    m("#lawn").value = l.inputs.lawnM2 ? String(l.inputs.lawnM2) : "", m("#lawn-range").value = String(Math.min(1500, l.inputs.lawnM2 || 0)), m("#drip").value = l.inputs.dripMeters ? String(l.inputs.dripMeters) : "", m("#pots").value = l.inputs.pots ? String(l.inputs.pots) : "", document.querySelectorAll("#stakes-list [data-angle]").forEach(t => {
        t.querySelector("input").value = String(l.inputs.microSprayByAngle[t.dataset.angle] || "")
    })
}

function T() {
    l.catalog && (l.order = ee(l.catalog, l.inputs), l.copied = !1, vt())
}

function vt() {
    var u, r, c, $;
    const estacas = totalEstacas(l.inputs.microSprayByAngle);
    m("#lawn-range").style.setProperty("--fill", `${Math.min(100, (l.inputs.lawnM2 || 0) / 15)}%`), document.querySelectorAll("[data-preset]").forEach(y => {
        const P = Number(y.dataset.preset) === l.inputs.lawnM2;
        y.classList.toggle("active", P), y.setAttribute("aria-pressed", P ? "true" : "false")
    }), m("#solo-goteo") && m("#solo-goteo").classList.toggle("active", l.inputs.lawnM2 === 0 && (l.inputs.dripMeters > 0 || l.inputs.pots > 0 || estacas > 0)), m("#panel-goteo") && m("#panel-goteo").classList.toggle("highlight", l.inputs.lawnM2 === 0 && (l.inputs.dripMeters > 0 || l.inputs.pots > 0 || estacas > 0 || m("#panel-goteo").classList.contains("highlight") && l.inputs.lawnM2 === 0)), document.querySelectorAll(".choice").forEach(y => {
        const P = y.dataset.sensor ? !!l.inputs[y.dataset.sensor] : y.dataset.group === "dripType" ? (l.inputs.dripType || sugerirTipoGoteo(l.inputs.dripMeters)) === y.dataset.value : l.inputs[y.dataset.group] === y.dataset.value;
        y.classList.toggle("selected", P), y.setAttribute("aria-pressed", P ? "true" : "false")
    }), m("#drip-type") && (m("#drip-type").hidden = !(l.inputs.dripMeters > 0)), document.querySelectorAll("#stakes-list [data-angle]").forEach(y => {
        const P = l.inputs.microSprayByAngle[y.dataset.angle] || 0;
        y.classList.toggle("active", P > 0), y.querySelector('[data-step="-1"]').disabled = P <= 0, y.querySelector('[data-step="1"]').disabled = estacas >= MAX_ESTACAS
    });
    const t = l.inputs.system === "canilla";
    m("#canilla-bluetooth-toggle").hidden = !t, m("#canilla-wifi-toggle").hidden = !t, m("#canilla-bluetooth").classList.toggle("on", t && l.inputs.bluetooth), m("#canilla-bluetooth").setAttribute("aria-pressed", t && l.inputs.bluetooth ? "true" : "false"), m("#canilla-wifi").classList.toggle("on", t && l.inputs.wifi), m("#canilla-wifi").setAttribute("aria-pressed", t && l.inputs.wifi ? "true" : "false");
    const e = m("#wifi-toggle");
    e.hidden = l.inputs.system !== "multizona", m("#wifi").classList.toggle("on", l.inputs.system === "multizona" && l.inputs.wifi), m("#wifi").setAttribute("aria-pressed", l.inputs.system === "multizona" && l.inputs.wifi ? "true" : "false");
    const n = m("#mp-toggle");
    n.hidden = !(l.inputs.lawnM2 > 0), m("#mp-rotator").classList.toggle("on", l.inputs.mpRotator), m("#mp-rotator").setAttribute("aria-pressed", l.inputs.mpRotator ? "true" : "false");
    const a = m("#manifold-toggle"),
        o = !!((r = (u = l.order) == null ? void 0 : u.summary) != null && r.manifoldEligible);
    a.hidden = !o;
    const i = !!(($ = (c = l.order) == null ? void 0 : c.summary) != null && $.manifoldIncluded);
    m("#manifold").classList.toggle("on", i), m("#manifold").setAttribute("aria-pressed", i ? "true" : "false");
    const well = m("#well-fields");
    if (well) well.hidden = l.inputs.water !== "pozo" || l.inputs.hasPump;
    m('[data-group="water"][data-value="tanque"] strong + span').textContent = textoTanque(l.inputs.hasPump);
    m("#pump-toggle").hidden = !llevaBomba(l.inputs.water), m("#pump-help").textContent = l.inputs.water === "tanque" ? "No la sumamos al presupuesto. El Presscontrol sí va incluido." : "No la sumamos al presupuesto.", m("#has-pump").classList.toggle("on", l.inputs.hasPump), m("#has-pump").setAttribute("aria-pressed", l.inputs.hasPump ? "true" : "false");
    he(), fe(), ge()
}

function he() {
    const t = m("#summary"),
        e = l.order;
    if (!(e != null && e.ready)) {
        t.innerHTML = `
      <h2>Tu presupuesto</h2>
      <div class="summary-empty">
        <span>${N("droplet")}</span>
        <p>Completá el césped, el goteo, las macetas o las estacas y acá aparecen los materiales con su precio.</p>
      </div>
    `;
        return
    }
    const n = e.totals.shipping;
    t.innerHTML = `
    <h2>Tu presupuesto</h2>
    <div class="price-hero">${I(e.totals.transfer)}</div>
    <div class="price-sub">10% OFF en efectivo o transferencia</div>
    <div class="pay-grid">
      <div class="pay"><span>Precio de lista</span><strong>${I(e.totals.subtotal)}</strong></div>
      <div class="pay"><span>3 cuotas sin interés</span><strong>${I(e.totals.installment,{cents:!0})}</strong></div>
    </div>
    <div class="ship">
      <div class="ship-top">
        <span>${n.free?"Envío gratis":"Envío gratis desde $150.000"}</span>
        <span>${n.free?"Incluido":`Faltan ${I(n.missing)}`}</span>
      </div>
      <div class="bar"><span style="width:${Math.round(n.progress*100)}%"></span></div>
    </div>
    <div class="actions">
      <a class="primary" id="wa-btn" href="${ft(e)}" target="_blank" rel="noopener">${N("whatsapp")} Enviar pedido por WhatsApp</a>
      <button class="copy" id="copy-btn" type="button">${N("copy")} ${l.copied?"Resumen copiado":"Copiar resumen"}</button>
    </div>
  `
}

function fe() {
    var r;
    const t = m("#results"),
        e = l.order;
    if (!(e != null && e.ready)) {
        t.innerHTML = "";
        return
    }
    const n = !!((r = m("#tech-detail")) != null && r.open),
        ayuda = e.pumpHelp && e.pumpHelp.help ? `<section class="consult pump-help">
        <h2>Hace falta asesoramiento</h2>
        <p class="help">${e.pumpHelp.notice}</p>
        <a class="primary" href="${ft(e)}" target="_blank" rel="noopener">${N("whatsapp")} Consultar por WhatsApp</a>
      </section>` : "",
        o = e.notices.filter(gt).map(c => `<p class="note">${c}</p>`).join(""),
        i = e.groups.filter(c => c.lines.length).map(c => {
            const $ = c.lines.map(ve).join("");
            return `<section class="result-group"><h3 class="group-title">${c.title}</h3>${$}</section>`
        }).join(""),
        u = e.consult.length ? `<section class="consult">
        <h2>Consultar por WhatsApp</h2>
        <ul>
          ${e.consult.map(c=>`<li><a href="${c.url}" target="_blank" rel="noopener">${c.qty} × ${c.name}${c.variantLabel?` · ${c.variantLabel}`:""}</a></li>`).join("")}
        </ul>
      </section>` : "";
    t.innerHTML = `${ayuda}${o}${i?`<section class="materials"><h2>Materiales</h2><p class="materials-note">${N("info")}<span>${SIN_CANO}</span></p>${i}</section>`:""}${u}${be(e,n)}`, t.querySelectorAll(".product-icon img").forEach(c => {
        c.addEventListener("error", () => {
            c.parentElement.innerHTML = N("droplet")
        })
    })
}

function gt(t) {
    return t.startsWith("Con poca presión") || t.startsWith("El caudal y la presión") || t.startsWith("La altura total del pozo") || t.startsWith("En pozo no sumamos") || t.startsWith("El jardín es exigente") || t.startsWith("Con canilla el sistema") || t.startsWith("Altura necesaria")
}

function be(t, e) {
    const n = [],
        a = t.summary || {};
    if (a.totalZones && n.push(`${a.totalZones} zona${a.totalZones===1?"":"s"} estimada${a.totalZones===1?"":"s"}`), a.lawnHeads) {
        const o = a.lawnKind === "rotor" ? "rotores" : a.lawnKind === "mp" ? "MP Rotator" : "toberas";
        n.push(`${a.lawnHeads} ${o} en ${a.lawnZones} zona${a.lawnZones===1?"":"s"} de césped`)
    }
    t.inputs.dripMeters > 0 && n.push(t.inputs.dripType === "eurodrip16mm" ? 'Goteo con caño Eurodrip 1/2" 16 mm' : "Goteo con microgoteo de 4 mm"), t.inputs.microSprayStakes > 0 && n.push(`${t.inputs.microSprayStakes} estaca${t.inputs.microSprayStakes===1?"":"s"} de microaspersión ${angulosPedidos(t.inputs.microSprayByAngle).length === 1 ? detalleEstacas(t.inputs.microSprayByAngle) : `(${detalleEstacas(t.inputs.microSprayByAngle)})`}`), a.canillaLinkLabel && n.push(`Conectividad: ${a.canillaLinkLabel}`);
    for (const o of t.groups) o.detail && n.push(`${o.title}: ${o.detail}`);
    for (const o of t.notices) o === V.manifoldVariants || gt(o) || n.push(o);
    return n.length ? `
    <details class="tech" id="tech-detail"${e?" open":""}>
      <summary>Ver detalle técnico</summary>
      <ul>
        ${n.map(o=>`<li>${o}</li>`).join("")}
      </ul>
    </details>
  ` : ""
}

function ve(t) {
    return `
    <article class="product-card">
      <div class="product-icon">${t.image?`<img src="${nt(t.image)}" alt="" width="56" height="56" />`:N("droplet")}</div>
      <div>
        <h3><a href="${t.url}" target="_blank" rel="noopener">${t.name}</a></h3>
        ${t.variantLabel?`<p>${t.variantLabel}</p>`:""}
        <div class="product-meta">
          <span class="qty">${t.qty} ${t.qty===1?"unidad":"unidades"}</span>
          <span class="line-price">${I(t.lineTotal)}</span>
        </div>
      </div>
    </article>
  `
}

function ge() {
    const t = m("#mobile-bar"),
        e = l.order;
    if (!(e != null && e.ready)) {
        t.hidden = !0, t.innerHTML = "";
        return
    }
    t.hidden = !1, t.innerHTML = `
    <a class="bar-total" href="#summary" aria-label="Ver el presupuesto y los materiales">
      <small>Con 10% OFF · Ver lista</small>
      <strong>${I(e.totals.transfer)}</strong>
    </a>
    <a class="primary" href="${ft(e)}" target="_blank" rel="noopener">${N("whatsapp")} WhatsApp</a>
  `
}
async function Me() {
    const t = ht(l.order);
    try {
        await navigator.clipboard.writeText(t), l.copied = !0, vt()
    } catch {
        window.prompt("Copiá el resumen", t)
    }
}
async function ye() {
    const e = await (await fetch(nt("data/catalog.json"))).json();
    l.catalog = yt(e), ue()
}
if (typeof document !== "undefined") ye().catch(t => {
    m("#app").innerHTML = `<main class="shell"><div class="empty"><h2>No pudimos cargar el catálogo</h2><p>${t.message}</p></div></main>`
});
export {
    ee as armarPedido,
    yt as indexarCatalogo,
    ht as mensajeWhatsApp,
    textoTanque,
    SIN_CANO,
    sugerirTipoGoteo
};