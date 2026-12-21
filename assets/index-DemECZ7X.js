(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function a(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(o){if(o.ep)return;o.ep=!0;const n=a(o);fetch(o.href,n)}})();function Me(e){const t=new Map;for(const a of e.products||[])t.set(a.id,a);return{...e,byId:t}}function L(e,t){var a;return((a=e.byId)==null?void 0:a.get(t))||e.products.find(i=>i.id===t)||null}function N(e){return!e||!e.available?0:e.stock==null?Number.POSITIVE_INFINITY:Math.max(0,e.stock)}function _(e){return e?[e.label,...Object.values(e.options||{})].filter(Boolean).join(" "):""}function q(e,t){return e&&e.variants.find(t)||null}const Q=2e5,ye=.1,$e=3;function H(e,{cents:t=!1}={}){const a=Number(e)||0;return`$${new Intl.NumberFormat("es-AR",{minimumFractionDigits:t?2:0,maximumFractionDigits:t?2:0}).format(t?a:Math.round(a))}`}function we(e){return Math.round((Number(e)||0)*(1-ye))}function Le(e){return(Number(e)||0)/$e}function me(e){const t=Number(e)||0;if(t<=0)return{free:!1,missing:Q,progress:0,label:"Sumá productos para ver el envío"};if(t>=Q)return{free:!0,missing:0,progress:1,label:"Envío gratis incluido"};const a=Q-t;return{free:!1,missing:a,progress:Math.min(1,t/Q),label:`Te faltan ${H(a)} para el envío gratis`}}function Y(e,t){return Math.round((Number(e)||0)*(Number(t)||0))}const U="Irrigar no realiza instalaciones.",u={psu04:"tobera-hunter-psu-04-con-boquilla-a-eleccion",uniSpray:"tobera-aspersor-rain-bird-van-regulable-a-eleccion",pgj:"rotor-aspersor-hunter-pgj-04-ultra",rainBird3504:"rotor-aspersor-rain-bird-3500-2-9-a-10-7mts",microgoteo:"tubo-microgoteo-hunter-riego-rollo-30-metros-macetas-huertas-dypf7",eurodrip:"manguera-cano-riego-goteo-4-litros-hora-x-100mts-eurodrip",conectorInicial16:"conector-inicial-1-2-16-mm-aro-goma-riego-polietileno",microtubo:"rollo-de-microtubo-x-50-mts",conectores:"conectores-microtubo",goteroEstaca:"gotero-con-estaca",pgv100:"electrovalvula-hunter-pgv-100-1",presscontrol:"controlador-automatico-presion-c-cable-motorarg-inteligente",tip1:"bomba-presurizadora-tip-1-motorarg",rainHunter:"sensor-de-lluvia-hunter-mini-clik",rainRainBird:"sensor-de-lluvia-rain-bird-rsd-automatico-5-a-20mm-3phlk",rainRainpoint:"sensor-de-lluvia-inalambrico-rainpoint-para-riego-automatico-blanco-1o3gu",soilHunter:"sensor-de-humedad-del-suelo-hunter-soil-clik",soilRainpoint:"sensor-de-humedad-de-suelo-temperatura-y-luz-rainpoint-para-jardin-blanco-1co3h",rainpointHtv157:"programador-de-riego-rainpoint-htv157b-1-zona-bluetooth-apto-wi-fi-con-hub-no-incluido-1541l",rainpointWifi1:"programador-de-riego-rainpoint-1-zona-wi-fi-requiere-hub-no-incluido-gris-j39x3",rainpointBt2:"programador-de-riego-de-canilla-rainpoint-2-zonas-bluetooth-negro-140d3",rainpointWifi2:"programador-de-riego-de-canilla-rainpoint-2-zonas-wi-fi-con-medidor-de-consumo-requiere-hub-no-incluido-blanco-20h5d",rainpointHub:"hub-wi-fi-rainpoint-para-programadores-y-sensores-de-riego-blanco-18gpc",itv112:"programador-de-riego-rainpoint-1-zona-con-pantalla-y-medidor-de-caudal-sin-wi-fi-verde-15rho",btt101:"programador-riego-hunter-btt-101-de-canilla-con-bluetooth",btt201:"programador-de-canilla-hunter-btt-201-bluetooth-2-zonas",kitWifi1:"kit-rainpoint-htv113frf-1-zona-wi-fi-hub-1416k",kitWifi2:"kit-rainpoint-htv213frf-2-zonas-wi-fi-hub-oni35",kitBtWifi1:"kit-rainpoint-htv157b-1-zona-bluetooth-hub-gxjn7",kitBtWifi2:"kit-rainpoint-htv210b-2-zonas-bluetooth-hub-90pcc",manifoldOne:"colector-manifold-para-valvulas-riego-1",pros04:"difusor-emergente-hunter-pro-spray-pros-04-de-4-pulgadas-10-cm",mpTool:"llave-herramienta-regulador-mp-rotator-riego-hunter",rotorKey:"llave-de-ajuste-y-regulacion-para-aspersores-hunter-pgp-y-pgj",pgp:"rotor-aspersor-hunter-pgp-04-ultra"},Pe=["standard","bluetooth","wifi","bluetooth-wifi"],re={standard:"Estándar (a pilas, sin app)",bluetooth:"Bluetooth",wifi:"Wi-Fi (control desde cualquier lugar)","bluetooth-wifi":"Bluetooth + Wi-Fi"},A={canillaHub:"Para sumar sensores en riego de canilla se requiere programador Rainpoint compatible + Hub Wi-Fi Rainpoint (lo sumamos automáticamente al presupuesto)",itv112Rain:"El programador Rainpoint ITV112-DLS ya incluye sensor de lluvia integrado.",multizonaBoth:"Con ambos sensores juntos se conectan en serie en la entrada de sensor; confirmamos el conexionado por WhatsApp",manifoldVariants:'El colector manifold en T 1" viene en dos variantes: Rosca Macho para electroválvulas Hembra/Hembra y Rosca Hembra para electroválvulas Macho/Espiga.',drip16:"Para manguera de goteo de 16 mm sumamos el conector inicial 16 mm; te confirmamos tes, codos y cierres de 16 mm por WhatsApp según tu trazado"},le=60,ke=100;function Re(e=""){return/Hembra\s*\/\s*Hembra/i.test(e)?"Rosca Macho":/Macho/i.test(e)&&/Espiga|Enchufe/i.test(e)?"Rosca Hembra":"Rosca Macho"}const Se=/ITV112|ITV405|BTT|Trebo|ON2000|ON2002/i,Ee=200,ze=16,Te=50,Ie=30,He=50;function Ce(){return{lawnM2:0,dripMeters:0,pots:0,system:"canilla",bluetooth:!1,canillaLink:"standard",wifi:!1,water:"red-buena",rainSensor:!1,soilSensor:!1,mpRotator:!1,manifold:null}}function xe(e={}){if(e.bluetooth!=null||e.system!=="multizona"&&e.wifi!=null&&e.canillaLink==null){const t=!!e.bluetooth,a=!!e.wifi;return t&&a?"bluetooth-wifi":t?"bluetooth":a?"wifi":"standard"}return Pe.includes(e.canillaLink)?e.canillaLink:"standard"}function J(e,t=0){const a=Number(e);return!Number.isFinite(a)||a<t?t:a}function Ae(e={}){return{lawnM2:Math.min(5e3,J(e.lawnM2)),dripMeters:Math.min(2e3,J(e.dripMeters)),pots:Math.min(400,Math.round(J(e.pots))),system:e.system==="multizona"?"multizona":"canilla",bluetooth:!!e.bluetooth,canillaLink:xe(e),wifi:!!e.wifi,water:["red-buena","red-poca","tanque","pozo"].includes(e.water)?e.water:"red-buena",rainSensor:!!e.rainSensor,soilSensor:!!e.soilSensor,mpRotator:!!e.mpRotator,manifold:e.manifold===!1?!1:e.manifold===!0?!0:null}}function Ne(e){return e<=60?{coverage:16,variant:"Con MP Rotator MP1000 90°-210° (2,5 a 4,5 m)",label:"MP1000"}:e<=300?{coverage:28,variant:"Con MP Rotator MP2000 90°-210° (4 a 6,4 m)",label:"MP2000"}:{coverage:50,variant:"Con MP Rotator MP3000 90°-210° (6,7 a 9 m)",label:"MP3000"}}function ce(e,t){for(const i of t){const o=L(e,i),n=(o==null?void 0:o.variants[0])||null;if(o&&(n!=null&&n.available))return{product:o,variant:n}}const a=L(e,t[0]);return a?{product:a,variant:a.variants[0]||null}:null}function Be(e){const t=(e==null?void 0:e.name)||"";return/Rain Bird|ESP-TM2|RC2/i.test(t)?"rainbird":"hunter"}function Fe(e){return/X-Core|ESP-TM2|RC2/i.test((e==null?void 0:e.name)||"")}function V(e,t,a,i){const o=L(e,t),n=(o==null?void 0:o.variants.find(c=>c.available))||(o==null?void 0:o.variants[0])||null;return o?w(o,n,1,a,i):{lines:[],consult:[{productId:t,name:"Sensor a confirmar",variantLabel:"",url:"https://irrigar.com.ar/",qty:1,unitPrice:null,reason:i}]}}function We(e,t=!1){if(e<=0)return{kind:null,heads:0};if(t){const a=Ne(e);return{kind:"mp",heads:Math.max(2,Math.ceil(e/a.coverage)),spec:a}}return e<=Ee?{kind:"spray",heads:Math.max(2,Math.ceil(e/ze))}:{kind:"rotor",heads:Math.max(2,Math.ceil(e/Te))}}function Oe(e,t){return e==="spray"||e==="mp"?t==="canilla"?4:6:t==="canilla"?2:4}function ee(e,t){if(t<=0)return[];const a=Math.floor(e/t);let i=e%t;return Array.from({length:t},()=>{const o=i>0?1:0;return i-=o,a+o})}function je(e,t,a,i){const o=(t==null?void 0:t.effectivePrice)??0;return{productId:e.id,name:e.name,variantLabel:(t==null?void 0:t.label)||"",url:e.url,image:e.image||"",qty:a,unitPrice:o,lineTotal:Y(o,a),group:i,sku:(t==null?void 0:t.sku)||""}}function D(e,t,a,i){return{productId:(e==null?void 0:e.id)||"",name:(e==null?void 0:e.name)||"Producto a confirmar",variantLabel:(t==null?void 0:t.label)||"",url:(e==null?void 0:e.url)||"https://irrigar.com.ar/",image:(e==null?void 0:e.image)||"",qty:a,unitPrice:(t==null?void 0:t.effectivePrice)??null,reason:i}}function Ve(e){const t=_(e);return!/MP Rotator|R-VAN/i.test(t)}function ue(e,t,a){if(!e)return null;const i=e.variants.filter(Ve);for(const c of a){const r=i.find(d=>c.test(_(d)));if(r&&N(r)>=t)return r}const o=i.find(c=>N(c)>=t);return o||i.find(c=>N(c)>0)||i[0]||e.variants[0]||null}function w(e,t,a,i,o){const n=[],c=[];if(!e||a<=0)return{lines:n,consult:c,used:0};const r=N(t),d=Math.min(a,Number.isFinite(r)?r:a);d>0&&t&&n.push(je(e,t,d,i));const P=a-d;return P>0&&c.push(D(e,t,P,o)),{lines:n,consult:c,used:d}}function _e(e,t){const a=L(e,u.psu04),i=L(e,u.uniSpray),o=[/15A/i,/12A/i,/17A/i,/10A/i],n=[/15 VAN/i,/12 VAN/i,/18 VAN/i,/10 VAN/i],c=ue(a,t,o);if(a&&c&&N(c)>=t)return{product:a,variant:c};const r=ue(i,t,n);return i&&r&&N(r)>=t?{product:i,variant:r}:a&&c&&N(c)>0?{product:a,variant:c}:i&&r?{product:i,variant:r}:{product:a||i,variant:c||r}}function qe(e,t){const a=L(e,u.pgj),i=L(e,u.rainBird3504),o=(a==null?void 0:a.variants[0])||null,n=(i==null?void 0:i.variants[0])||null;return a&&N(o)>=t?{product:a,variant:o}:i&&N(n)>=t?{product:i,variant:n}:a&&N(o)>0?{product:a,variant:o}:i?{product:i,variant:n}:{product:a,variant:o}}function te(e){const t=e.name||"",a=t.match(/(\d+)\s*(Zonas?|Estaciones?)/i);return a?Number(a[1]):/1ZEHTMR/i.test(t)||/BTT-101/i.test(t)?1:/BTT-201/i.test(t)?2:null}function De(e){const t=e.name||"";return/^Kit /i.test(t)||/8 Zonas/i.test(t)&&/Rainpoint/i.test(t)?!1:/Trebo|Rainpoint|Rain Point|BTT|1ZEHTMR|Canilla/i.test(t)}function Z(e,t){const a=e.map(n=>({product:n,zones:te(n),variant:n.variants.find(c=>c.available)||n.variants[0]})).filter(n=>n.zones&&n.variant),i=a.filter(n=>n.zones>=t&&n.variant.available).sort((n,c)=>n.variant.effectivePrice-c.variant.effectivePrice||n.zones-c.zones);return i[0]?i[0]:a.filter(n=>n.variant.available).sort((n,c)=>c.zones-n.zones||n.variant.effectivePrice-c.variant.effectivePrice)[0]||a[0]||null}function Ze(e){if(!De(e))return!1;const t=e.name||"";return!(/Bluetooth|BTT/i.test(t)||/Wi-Fi|WiFi/i.test(t)&&!/Sin Wi-Fi/i.test(t))}function Ke(e,t){const a=e.products.filter(Ze);return Z(a,t)}function K(e,t){const a=L(e,t);return a?{product:a,variant:a.variants[0]||null,zones:te(a)}:null}function Ue(e,t,a){var E,k,v,S,y,z;const i=K(e,t),o=K(e,a),n=K(e,u.rainpointHub),c=((E=i==null?void 0:i.variant)==null?void 0:E.effectivePrice)??Number.POSITIVE_INFINITY,r=(((k=o==null?void 0:o.variant)==null?void 0:k.effectivePrice)??Number.POSITIVE_INFINITY)+(((v=n==null?void 0:n.variant)==null?void 0:v.effectivePrice)??Number.POSITIVE_INFINITY),d=!!((S=i==null?void 0:i.variant)!=null&&S.available),P=!!((y=o==null?void 0:o.variant)!=null&&y.available&&((z=n==null?void 0:n.variant)!=null&&z.available));return d&&(!P||c<=r)?{mode:"kit",kit:i}:P||o?{mode:"parts",programmer:o,hub:n}:i?{mode:"kit",kit:i}:{mode:"parts",programmer:o,hub:n}}function pe(e,t,a,i,o,n,c){var y,z;const r=t<=1?1:2,d=t<=2?1:Math.ceil(t/2);if(t>2&&o.push(`Los programadores de canilla con Bluetooth o Wi-Fi llegan a 2 zonas por equipo. Sumamos ${d} equipos para cubrir las ${t} zonas.`),a==="bluetooth"&&!i){const B=r===1?u.btt101:u.btt201,G=r===1?u.rainpointHtv157:u.rainpointBt2,F=K(e,B),W=K(e,G),O=(y=F==null?void 0:F.variant)!=null&&y.available?F:(z=W==null?void 0:W.variant)!=null&&z.available?W:F||W;if(!O)return null;const j=w(O.product,O.variant,d,"control","El programador Bluetooth de canilla no tiene stock.");return n.push(...j.lines),c.push(...j.consult),O.product}const P=a==="wifi"?r===1?u.kitWifi1:u.kitWifi2:r===1?u.kitBtWifi1:u.kitBtWifi2,E=a==="wifi"?r===1?u.rainpointWifi1:u.rainpointWifi2:r===1?u.rainpointHtv157:u.rainpointBt2,k=Ue(e,P,E);if(k.mode==="kit"&&k.kit){const B=w(k.kit.product,k.kit.variant,d,"control","El kit Rainpoint con Hub no tiene stock.");return n.push(...B.lines),c.push(...B.consult),k.kit.product}if(!k.programmer)return null;const v=w(k.programmer.product,k.programmer.variant,d,"control","El programador Rainpoint de canilla no tiene stock.");n.push(...v.lines),c.push(...v.consult);const S=V(e,u.rainpointHub,"control","El Hub Wi-Fi Rainpoint no tiene stock.");return n.push(...S.lines),c.push(...S.consult),k.programmer.product}function Ge(e,t,a){const i=e.products.filter(r=>!/^Kit /i.test(r.name));let o;if(a){o=i.filter(P=>/RC2/i.test(P.name)&&/Wi-Fi/i.test(P.name));const r=Z(o,t);if(r&&r.zones>=t&&r.variant.available)return r;const d=i.filter(P=>/Hunter X2/i.test(P.name)&&/WAND \(Incluido\)/i.test(P.name));return Z(d,t)||r}o=i.filter(r=>/X-Core/i.test(r.name)||/ESP-TM2/i.test(r.name));const n=Z(o,t);if(n&&n.zones>=t&&n.variant.available)return n;const c=i.filter(r=>/Hunter X2/i.test(r.name));return Z(c,t)||n}function Qe(e){return/0[,.]75|3\/4/i.test(e)?.75:/1[,.]5/i.test(e)?1.5:/\b1\s*HP\b/i.test(e)?1:/\b2\s*HP\b/i.test(e)?2:null}function Ye(e){return e<=2?.75:e<=4?1:1.5}function Xe(e,t){const a=Ye(t),i=e.products.filter(r=>/Bomba Centrífuga/i.test(r.name)).filter(r=>!/Tip 1/i.test(r.name)&&r.id!==u.tip1).map(r=>({product:r,variant:r.variants[0],hp:Qe(r.name)||0})).filter(r=>r.variant),o=i.filter(r=>r.variant.available),n=o.filter(r=>r.hp>=a).sort((r,d)=>r.variant.effectivePrice-d.variant.effectivePrice);return n[0]?n[0]:o.sort((r,d)=>r.variant.effectivePrice-d.variant.effectivePrice)[0]||i.sort((r,d)=>r.variant.effectivePrice-d.variant.effectivePrice)[0]||null}function Je(e){return e==="red-poca"?["Con poca presión de red conviene que te asesoremos por WhatsApp antes de comprar. No sumamos una bomba automática en este caso."]:e==="pozo"?["El riego desde pozo necesita un equipo a medida. Escribinos por WhatsApp y te asesoramos. No sumamos una bomba automática en este caso."]:[]}function et(e,t){var ne,ie;const a=Ae(t),i=[...Je(a.water)],o=[],n=[],c=a.lawnM2>0,r=a.dripMeters>0||a.pots>0;if(!c&&!r)return{inputs:a,ready:!1,notices:[],groups:[],consult:[],lines:[],totals:tt(),summary:null};const d=We(a.lawnM2,a.mpRotator),P=d.kind?Oe(d.kind,a.system):0,E=d.heads>0?Math.ceil(d.heads/P):0,k=r?1:0,v=E+k;if(a.system==="canilla"&&v>4&&i.push("Con canilla el sistema queda más cómodo hasta 4 zonas. Para este jardín te conviene un equipo Multizona 24 V; igual te armamos una propuesta y lo vemos por WhatsApp."),d.kind==="mp"){const s=L(e,u.pros04),p=q(s,h=>h.label===d.spec.variant),f=w(s,p,d.heads,"cesped","Falta stock del difusor Hunter PROS-04 con MP Rotator para completar el césped.");ee(f.used,Math.max(E,1)).forEach((h,g)=>{h<=0||!f.lines[0]||o.push({id:`cesped-${g+1}`,title:`Zona ${g+1} · Césped`,detail:`${h} MP Rotator ${d.spec.label}`,lines:[{...f.lines[0],qty:h,lineTotal:Y(f.lines[0].unitPrice,h)}]})}),n.push(...f.consult)}if(d.kind==="spray"){const s=_e(e,d.heads),p=w(s.product,s.variant,d.heads,"cesped","Falta stock de toberas para completar el césped.");ee(p.used,Math.max(E,1)).forEach((M,h)=>{M<=0||!p.lines[0]||o.push({id:`cesped-${h+1}`,title:`Zona ${h+1} · Césped`,detail:`${M} tobera${M===1?"":"s"} emergente${M===1?"":"s"}`,lines:[{...p.lines[0],qty:M,lineTotal:Y(p.lines[0].unitPrice,M)}]})}),n.push(...p.consult)}if(d.kind==="rotor"){const s=qe(e,d.heads),p=w(s.product,s.variant,d.heads,"cesped","Falta stock de rotores para completar el césped.");ee(p.used,Math.max(E,1)).forEach((M,h)=>{M<=0||!p.lines[0]||o.push({id:`cesped-${h+1}`,title:`Zona ${h+1} · Césped`,detail:`${M} rotor${M===1?"":"es"}`,lines:[{...p.lines[0],qty:M,lineTotal:Y(p.lines[0].unitPrice,M)}]})}),n.push(...p.consult)}if(r){const s=[],p=E+1,f=a.dripMeters>0&&a.dripMeters<=le,M=a.dripMeters>le;if(f){const h=L(e,u.microgoteo),g=q(h,T=>/30\s*cm/i.test(_(T))),b=Math.max(1,Math.ceil(a.dripMeters/Ie));if(!g||!g.available)n.push(D(h,g,b,"El microgoteo con goteros cada 30 cm no tiene stock. No lo reemplazamos por la variante de 15 cm."));else{const T=w(h,g,b,"goteo","Falta stock del microgoteo de 30 cm. No lo reemplazamos por la variante de 15 cm.");s.push(...T.lines),n.push(...T.consult)}}if(M){const h=L(e,u.eurodrip),g=Math.max(1,Math.ceil(a.dripMeters/ke)),b=w(h,h==null?void 0:h.variants[0],g,"goteo","Falta stock de la manguera Eurodrip de 16 mm.");s.push(...b.lines),n.push(...b.consult);const T=Math.max(2,Math.ceil(a.dripMeters/50)),R=L(e,u.conectorInicial16),C=w(R,R==null?void 0:R.variants[0],T,"goteo","Falta stock del conector inicial 16 mm.");s.push(...C.lines),n.push(...C.consult),i.push(A.drip16)}if(a.pots>0){const h=Math.max(10,Math.ceil(a.pots*1.5)),g=Math.max(1,Math.ceil(h/He)),b=L(e,u.microtubo),T=w(b,b==null?void 0:b.variants[0],g,"goteo","Falta stock de microtubo para las macetas.");s.push(...T.lines),n.push(...T.consult);const R=L(e,u.goteroEstaca),C=w(R,R==null?void 0:R.variants[0],a.pots,"goteo","Falta stock de goteros con estaca.");s.push(...C.lines),n.push(...C.consult)}if(f||a.pots>0){const h=L(e,u.conectores),g=f?a.dripMeters:0,b=a.pots,T={Tee:(g>0?Math.max(2,Math.ceil(g/15)):0)+(b>0?Math.max(1,b-1):0),Empalme:(g>0?Math.max(2,Math.ceil(g/15)):0)+(b>0?Math.max(2,Math.ceil(b/5)):0),Codo:(g>0?Math.max(2,Math.ceil(g/20)):0)+(b>0?2:0),Tapón:(g>0?Math.max(2,Math.ceil(g/30)):0)+(b>0?2:0)};for(const[R,C]of Object.entries(T)){if(C<=0)continue;const X=q(h,se=>_(se).trim()===R||se.label===R),oe=w(h,X,C,"goteo",`Falta stock de conectores microtubo 4 mm ${R}.`);s.push(...oe.lines),n.push(...oe.consult)}}o.push({id:"goteo",title:`Zona ${p} · Goteo y macetas`,detail:"Línea propia, separada del césped",lines:s})}const S=[];let y=null;const z=a.rainSensor||a.soilSensor;if(a.system==="canilla"){let s=null;if(z&&a.canillaLink!=="standard")y=pe(e,Math.max(v,1),a.canillaLink,!0,i,S,n);else if(z){const p=Math.max(v,1);p<=1?s=ce(e,[u.rainpointHtv157,u.rainpointWifi1]):p===2?s=ce(e,[u.rainpointBt2,u.rainpointWifi2]):(i.push("Para más de 2 zonas de canilla con sensores confirmamos por WhatsApp el programador Rainpoint compatible con Hub."),n.push({productId:"",name:"Programador Rainpoint compatible con Hub Wi-Fi",variantLabel:`${p} zonas`,url:"https://irrigar.com.ar/",qty:1,unitPrice:null,reason:"Con sensores, el riego de canilla necesita un programador Rainpoint compatible con Hub. Lo confirmamos por WhatsApp."})),s!=null&&s.product&&Se.test(s.product.name)&&(s=null)}else a.canillaLink!=="standard"?y=pe(e,Math.max(v,1),a.canillaLink,!1,i,S,n):s=Ke(e,Math.max(v,1));if(s){y=s.product;const p=w(s.product,s.variant,1,"control","El programador de canilla recomendado no tiene stock.");S.push(...p.lines),n.push(...p.consult);const f=s.zones||te(s.product);f&&f<v&&i.push(`El programador de canilla disponible llega a ${f} zona${f===1?"":"s"}. Te confirmamos por WhatsApp cómo cubrir las ${v} zonas.`),!z&&v===1&&s.product.id===u.itv112&&i.push(A.itv112Rain)}if(z&&a.canillaLink==="standard"){const p=V(e,u.rainpointHub,"control","El Hub Wi-Fi Rainpoint no tiene stock.");S.push(...p.lines),n.push(...p.consult)}}else{const s=Ge(e,Math.max(v,1),a.wifi);if(s){y=s.product;const b=w(s.product,s.variant,1,"control","El programador Multizona recomendado no tiene stock.");S.push(...b.lines),n.push(...b.consult),s.zones<v&&i.push(`El programador disponible llega a ${s.zones} estaciones. Te confirmamos por WhatsApp cómo cubrir las ${v} zonas.`)}const p=L(e,u.pgv100),f=q(p,b=>/Hembra\s*\/\s*Hembra/i.test(_(b))),M=w(p,f,Math.max(v,1),"control","Falta stock de electroválvulas Hunter PGV-100 Hembra/Hembra.");if(S.push(...M.lines),n.push(...M.consult),v>=2&&a.manifold!==!1){const b=L(e,u.manifoldOne),T=Re(_(f)),R=q(b,X=>X.label===T),C=w(b,R,v,"control",`Falta stock del colector manifold 1" ${(R==null?void 0:R.label)||""}.`.trim());S.push(...C.lines),n.push(...C.consult),i.push(A.manifoldVariants)}}if(o.push({id:"control",title:"Control del riego",detail:a.system==="canilla"?`Programador de canilla · ${re[a.canillaLink]}`:"Programador 24 V y electroválvulas",lines:S}),a.water==="tanque"){const s=Xe(e,Math.max(v,1)),p=L(e,u.presscontrol),f=(p==null?void 0:p.variants[0])||null;if(!!!((ne=s==null?void 0:s.variant)!=null&&ne.available))s&&n.push(D(s.product,s.variant,1,"No hay bomba centrífuga en stock. La bomba y el Presscontrol se confirman juntos por WhatsApp.")),n.push(D(p,f,1,"El Presscontrol se consulta junto con la bomba, fuera del total."));else{const h=[],g=w(s.product,s.variant,1,"bombeo","La bomba centrífuga no tiene stock.");if(h.push(...g.lines),n.push(...g.consult),f!=null&&f.available){const b=w(p,f,1,"bombeo","El Presscontrol no tiene stock.");h.push(...b.lines),n.push(...b.consult)}else n.push(D(p,f,1,"El Presscontrol no tiene stock."));o.push({id:"bombeo",title:"Bombeo desde tanque o cisterna",detail:"Bomba centrífuga + Presscontrol",lines:h})}}if(a.rainSensor||a.soilSensor){const s=[];if(a.rainSensor){let p=u.rainRainpoint;if(a.system==="multizona"&&(p=u.rainHunter,Be(y)==="rainbird")){const M=L(e,u.rainRainBird);p=(ie=M==null?void 0:M.variants[0])!=null&&ie.available?u.rainRainBird:u.rainHunter}const f=V(e,p,"sensores","El sensor de lluvia recomendado no tiene stock.");s.push(...f.lines),n.push(...f.consult)}if(a.soilSensor){const p=V(e,a.system==="multizona"?u.soilHunter:u.soilRainpoint,"sensores","El sensor de humedad de suelo recomendado no tiene stock.");s.push(...p.lines),n.push(...p.consult)}s.length&&o.push({id:"sensores",title:"Sensores",detail:"Opcionales, según el sistema elegido",lines:s}),a.system==="canilla"&&i.push(A.canillaHub),a.system==="multizona"&&a.rainSensor&&a.soilSensor&&Fe(y)&&i.push(A.multizonaBoth)}const B=[],G=o.flatMap(s=>s.lines),F=G.some(s=>/MP Rotator/i.test(`${s.name} ${s.variantLabel}`)),W=G.some(s=>s.productId===u.pgj||s.productId===u.pgp);if(F){const s=V(e,u.mpTool,"accesorios","La herramienta de ajuste MP Rotator no tiene stock.");B.push(...s.lines),n.push(...s.consult)}if(W){const s=V(e,u.rotorKey,"accesorios","La llave de regulación Hunter para rotores no tiene stock.");B.push(...s.lines),n.push(...s.consult)}B.length&&o.push({id:"accesorios",title:"Accesorios y herramientas",detail:"Solo lo compatible con los emisores elegidos",lines:B});const O=o.flatMap(s=>s.lines),j=O.reduce((s,p)=>s+p.lineTotal,0),ge=me(j);return{inputs:a,ready:!0,notices:i,groups:o.filter(s=>s.lines.length>0),consult:n,lines:O,totals:{subtotal:j,transfer:we(j),installment:Le(j),shipping:ge},summary:{lawnKind:d.kind,lawnHeads:d.heads,lawnZones:E,dripZones:k,totalZones:v,manifoldEligible:a.system==="multizona"&&v>=2,manifoldIncluded:a.system==="multizona"&&v>=2&&a.manifold!==!1,canillaLink:a.system==="canilla"?a.canillaLink:null,canillaLinkLabel:a.system==="canilla"?re[a.canillaLink]:null}}}function tt(){return{subtotal:0,transfer:0,installment:0,shipping:me(0)}}const $=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,at={droplet:$('<path d="M12 3s6 6.2 6 10.2A6 6 0 1 1 6 13.2C6 9.2 12 3 12 3z"/>'),lawn:$('<path d="M4 19c2-6 4-9 8-9s6 3 8 9"/><path d="M12 10V5"/><path d="M9 7c1.2-1.6 2.2-2.4 3-3 0.8.6 1.8 1.4 3 3"/>'),drip:$('<path d="M12 4v7"/><path d="M8 11h8"/><path d="M7 15c0 1.7 1.3 3 3 3"/><path d="M17 15c0 1.7-1.3 3-3 3"/><path d="M12 14v6"/>'),pot:$('<path d="M8 10h8l-1 9H9L8 10z"/><path d="M7 10h10"/><path d="M12 10V6"/><path d="M10 6c.6-1.4 1.4-2 2-2s1.4.6 2 2"/>'),tap:$('<path d="M5 10h8a3 3 0 0 1 3 3v1"/><path d="M16 14h3"/><path d="M7 10V7h4v3"/><path d="M12 18v2"/><path d="M10 20h4"/>'),zones:$('<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13" width="7" height="7" rx="1.5"/><rect x="13.5" y="13" width="7" height="7" rx="1.5"/>'),pressure:$('<path d="M12 20a8 8 0 1 1 8-8"/><path d="M12 12l4-3"/><path d="M4 20h6"/>'),lowPressure:$('<path d="M12 20a8 8 0 1 1 8-8"/><path d="M12 12l2 3"/><path d="M4 20h6"/>'),tank:$('<path d="M6 8h12v11H6z"/><path d="M8 8V6h8v2"/><path d="M9 13h6"/>'),well:$('<path d="M5 10h14"/><path d="M7 10v9h10v-9"/><path d="M9 7h6l1 3H8l1-3z"/><path d="M12 13v3"/>'),wifi:$('<path d="M5 10.5a10 10 0 0 1 14 0"/><path d="M8 13.5a6 6 0 0 1 8 0"/><path d="M12 18h.01"/>'),bluetooth:$('<path d="M8 7l8 5-8 5V7z"/><path d="M12 3v18"/><path d="M8 12h8"/>'),truck:$('<path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>'),whatsapp:$('<path d="M5 19l1.2-3.4A7.5 7.5 0 1 1 9 18.2L5 19z"/><path d="M9.2 9.4c.2 2.4 2.1 4.4 4.5 4.8l1.2-1.2 1.8.7-.4 1.6c-3.3.6-7.2-2.4-8-5.8l1.5-.6.7 1.7-1.3.8z"/>'),copy:$('<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'),check:$('<path d="M5 12.5l4.2 4.2L19 7.5"/>'),leaf:$('<path d="M5 19c8 0 13-6 14-14-8 1-14 6-14 14z"/><path d="M5 19c3-4 7-7 12-9"/>'),pin:$('<path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"/><circle cx="12" cy="11" r="1.8"/>'),rain:$('<path d="M7 15a4 4 0 0 1 .4-8 5 5 0 0 1 9.5 1.4A3.5 3.5 0 0 1 17 15H7z"/><path d="M8 18v2"/><path d="M12 18v2"/><path d="M16 18v2"/>'),soil:$('<path d="M12 20V11"/><path d="M12 11c-2.4-1-4-3.2-4-5.5C10.2 6.2 12 8 12 11z"/><path d="M12 13c2.2-.8 3.6-2.6 3.6-4.6C13.6 9 12 10.6 12 13z"/><path d="M5 20h14"/>')},nt="5492254495519",it={canilla:"De canilla",multizona:"Multizona 24 V"},ot={"red-buena":"Red con buena presión","red-poca":"Red con poca presión",tanque:"Tanque elevado / cisterna",pozo:"Pozo"};function st(e){var n;const{inputs:t,summary:a}=e,i=["Datos del jardín"];if(t.lawnM2>0){const c=(a==null?void 0:a.lawnKind)==="rotor"?"rotores":(a==null?void 0:a.lawnKind)==="mp"?"MP Rotator":"toberas";i.push(`- Césped: ${t.lawnM2} m² (${(a==null?void 0:a.lawnHeads)||0} ${c})`)}else i.push("- Césped: no indicado");if(t.dripMeters>0){const c=t.dripMeters>60?"manguera Eurodrip 16 mm":"microgoteo 4 mm";i.push(`- Goteo: ${t.dripMeters} m lineales (${c})`)}t.pots>0&&i.push(`- Macetas: ${t.pots}`),t.dripMeters<=0&&t.pots<=0&&i.push("- Goteo / macetas: no indicado"),i.push(`- Sistema: ${it[t.system]}${t.system==="multizona"&&t.wifi?" con Wi-Fi":""}`),t.system==="canilla"&&((n=e.summary)!=null&&n.canillaLinkLabel)&&i.push(`- Conectividad de canilla: ${e.summary.canillaLinkLabel}`),i.push(`- Agua: ${ot[t.water]}`),a!=null&&a.totalZones&&i.push(`- Zonas estimadas: ${a.totalZones}`);const o=[];return t.rainSensor&&o.push("sensor de lluvia"),t.soilSensor&&o.push("sensor de humedad de suelo"),i.push(o.length?`- Sensores: ${o.join(" y ")}`:"- Sensores: no indicados"),a!=null&&a.manifoldIncluded&&i.push('- Colector manifold 1": incluido'),t.mpRotator&&i.push("- Césped: preferencia MP Rotator"),i}function rt(e){const t=["Productos"];for(const a of e.groups){t.push(`${a.title}`);for(const i of a.lines){const o=i.variantLabel?` (${i.variantLabel})`:"";t.push(`- ${i.qty} × ${i.name}${o}: ${H(i.lineTotal)}`)}}return t}function he(e){if(!(e!=null&&e.ready))return`Hola Irrigar, quiero armar un pedido de riego.

${U}`;const t=["Hola Irrigar, armé este pedido con la Calculadora de Riego:","",...st(e),"",...rt(e),"",`Total: ${H(e.totals.subtotal)}`,`10% OFF efectivo o transferencia: ${H(e.totals.transfer)}`,`3 cuotas sin interés: ${H(e.totals.installment,{cents:!0})}`,e.totals.shipping.free?"Envío: Envío gratis incluido":`Envío: ${e.totals.shipping.label}`];if(e.consult.length){t.push("","Consultar disponibilidad por WhatsApp");for(const a of e.consult){const i=a.variantLabel?` (${a.variantLabel})`:"";t.push(`- ${a.qty} × ${a.name}${i}`)}}return e.notices.length&&t.push("",...e.notices.map(a=>`- ${a}`)),t.push("",U),t.join(`
`)}function fe(e){return`https://wa.me/${nt}?text=${encodeURIComponent(he(e))}`}const l={catalog:null,inputs:Ce(),order:null,copied:!1},lt=[50,150,300,500];function m(e){return document.querySelector(e)}function x(e){return at[e]||""}function ae(e){const t=String(e||"").replace(/^\.\//,"").replace(/^\//,"");return new URL(t,new URL("../",import.meta.url)).href}function ct(){const e=m("#app");e.innerHTML=`
    <header class="topbar">
      <div class="shell topbar-inner">
        <div class="brand-mark">
          <img src="${ae("logo_irrigar.svg")}" alt="Irrigar" width="135" height="54" />
        </div>
      </div>
    </header>

    <main class="shell">
      <section class="hero">
        <div class="hero-card">
          <div class="eyebrow">${x("leaf")} Calculadora de Riego Online</div>
          <h1>Armá tu riego en menos de un minuto</h1>
          <p>Contanos cómo es tu jardín. Te proponemos materiales reales de Irrigar, con precio, medios de pago y el pedido listo para WhatsApp.</p>
          <div class="chips">
            <span class="chip">10% OFF efectivo o transferencia</span>
            <span class="chip">3 cuotas sin interés</span>
            <span class="chip">Envío gratis desde $200.000</span>
          </div>
        </div>
      </section>

      <div class="layout">
        <form class="stack" id="calc-form">
          <section class="panel">
            <div class="panel-head">
              <div class="step">1</div>
              <div>
                <h2>Césped</h2>
                <p class="help">Si no tenés césped para regar, dejalo en 0.</p>
              </div>
            </div>
            <div class="presets" id="presets"></div>
            <div class="field-row">
              <label class="number-wrap">
                <input id="lawn" type="number" min="0" max="5000" step="1" inputmode="decimal" placeholder="0" />
                <span class="unit">m²</span>
              </label>
              <input id="lawn-range" type="range" min="0" max="1500" step="10" />
            </div>
            <div class="wifi-toggle" id="mp-toggle" hidden>
              <div>
                <strong>Preferir boquillas Hunter MP Rotator (riego lento de bajo consumo)</strong>
                <div class="help">Usa el difusor Hunter PROS-04 con la boquilla MP Rotator según el tamaño del césped.</div>
              </div>
              <button class="switch" id="mp-rotator" type="button" aria-pressed="false" aria-label="Preferir boquillas Hunter MP Rotator"></button>
            </div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <div class="step">2</div>
              <div>
                <h2>Goteo y macetas</h2>
                <p class="help">Opcional. Podés completar metros de cantero, macetas, o las dos cosas.</p>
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
          </section>

          <section class="panel">
            <div class="panel-head">
              <div class="step">3</div>
              <div>
                <h2>Tipo de sistema</h2>
                <p class="help">Elegí la opción más parecida a tu casa. Si dudás, escribinos.</p>
              </div>
            </div>
            <div class="choices two" id="system-choices"></div>
            <div class="wifi-toggle" id="canilla-bluetooth-toggle" hidden>
              <div>
                <strong>Con Bluetooth</strong>
                <div class="help">Control desde el celular cerca del jardín — Hunter BTT o RainPoint.</div>
              </div>
              <button class="switch" id="canilla-bluetooth" type="button" aria-pressed="false" aria-label="Con Bluetooth"></button>
            </div>
            <div class="wifi-toggle" id="canilla-wifi-toggle" hidden>
              <div>
                <strong>Con Wi-Fi</strong>
                <div class="help">Control desde cualquier lugar con app — incluye Hub Wi-Fi RainPoint.</div>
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
                <strong>Sumar colector (manifold) 1" para armar las electroválvulas</strong>
                <div class="help">Compatible con las electroválvulas 1" Rosca Hembra/Hembra. Viene activado desde 2 zonas.</div>
              </div>
              <button class="switch" id="manifold" type="button" aria-pressed="true" aria-label="Sumar colector manifold 1 pulgada"></button>
            </div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <div class="step">4</div>
              <div>
                <h2>Fuente de agua</h2>
                <p class="help">Esto cambia si hace falta bomba o si primero te asesoramos.</p>
              </div>
            </div>
            <div class="choices" id="water-choices"></div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <div class="step">5</div>
              <div>
                <h2>Sensores (opcional)</h2>
                <p class="help">Podés sumar uno, los dos o ninguno. El modelo cambia según el sistema.</p>
              </div>
            </div>
            <div class="choices" id="sensor-choices"></div>
            <p class="help sensor-note" id="sensor-note" hidden></p>
          </section>
        </form>

        <aside class="summary-col stack">
          <section class="summary" id="summary"></section>
          <div class="results" id="results"></div>
        </aside>
      </div>

      <p class="footer-note">
        ${U} Los precios salen del catálogo público de Irrigar y pueden actualizarse.
        Caños y conexiones se confirman por WhatsApp.
        Locales en Pinamar y Valeria del Mar.
      </p>
    </main>

    <div class="mobile-bar" id="mobile-bar" hidden></div>
  `,ut(),pt(),dt(),be(),I()}function ut(){m("#presets").innerHTML=lt.map(e=>`<button class="preset" type="button" data-preset="${e}">${e} m²</button>`).join("")}function pt(){m("#system-choices").innerHTML=[{id:"canilla",icon:"tap",title:"De canilla",text:"Programador a pilas, Bluetooth o Wi-Fi. Ideal para jardines chicos o medianos."},{id:"multizona",icon:"zones",title:"Multizona 24 V",text:"Electroválvulas y programador de 4 a 14 zonas. Podés sumar Wi-Fi."}].map(de("system")).join(""),m("#water-choices").innerHTML=[{id:"red-buena",icon:"pressure",title:"Red con buena presión",text:"El agua de red llega con fuerza a la canilla."},{id:"red-poca",icon:"lowPressure",title:"Red con poca presión",text:"Te avisamos para asesorarte. No sumamos bomba automática."},{id:"tanque",icon:"tank",title:"Tanque elevado o cisterna",text:"Sumamos bomba centrífuga y Presscontrol si hay stock."},{id:"pozo",icon:"well",title:"Pozo",text:"Hace falta asesoramiento. No sumamos bomba automática."}].map(de("water")).join(""),m("#sensor-choices").innerHTML=[{id:"rainSensor",icon:"rain",title:"Sensor de lluvia",text:"Frena el riego automáticamente cuando llueve."},{id:"soilSensor",icon:"soil",title:"Sensor de humedad de suelo",text:"Riega solo cuando el terreno realmente lo necesita."}].map(e=>`
    <button class="choice sensor-card" type="button" data-sensor="${e.id}">
      <span class="choice-icon">${x(e.icon)}</span>
      <span>
        <strong>${e.title}</strong>
        <span>${e.text}</span>
      </span>
      <span class="tick">${x("check")}</span>
    </button>
  `).join("")}function de(e){return t=>`
    <button class="choice" type="button" data-group="${e}" data-value="${t.id}">
      <span class="choice-icon">${x(t.icon)}</span>
      <span>
        <strong>${t.title}</strong>
        <span>${t.text}</span>
      </span>
      <span class="tick">${x("check")}</span>
    </button>
  `}function dt(){m("#lawn").addEventListener("input",e=>{const t=Math.min(5e3,Math.max(0,Number(e.target.value)||0));l.inputs.lawnM2=t,Number(e.target.value)>5e3&&(e.target.value="5000"),m("#lawn-range").value=String(Math.min(1500,t)),I()}),m("#lawn-range").addEventListener("input",e=>{l.inputs.lawnM2=Number(e.target.value)||0,m("#lawn").value=String(l.inputs.lawnM2),I()}),m("#drip").addEventListener("input",e=>{const t=Math.min(2e3,Math.max(0,Number(e.target.value)||0));l.inputs.dripMeters=t,Number(e.target.value)>2e3&&(e.target.value="2000"),I()}),m("#pots").addEventListener("input",e=>{const t=Math.min(400,Math.max(0,Number(e.target.value)||0));l.inputs.pots=t,Number(e.target.value)>400&&(e.target.value="400"),I()}),m("#presets").addEventListener("click",e=>{const t=e.target.closest("[data-preset]");t&&(l.inputs.lawnM2=Number(t.dataset.preset),be(),I())}),document.body.addEventListener("click",e=>{var i,o;const t=e.target.closest("[data-sensor]");if(t){const n=t.dataset.sensor;l.inputs[n]=!l.inputs[n],I();return}const a=e.target.closest(".choice");if(a&&(l.inputs[a.dataset.group]=a.dataset.value,a.dataset.group==="system"&&(l.inputs.wifi=!1,l.inputs.bluetooth=!1),I()),e.target.closest("#canilla-bluetooth")&&(l.inputs.bluetooth=!l.inputs.bluetooth,I()),e.target.closest("#canilla-wifi")&&(l.inputs.wifi=!l.inputs.wifi,I()),e.target.closest("#wifi")&&(l.inputs.wifi=!l.inputs.wifi,I()),e.target.closest("#mp-rotator")&&(l.inputs.mpRotator=!l.inputs.mpRotator,I()),e.target.closest("#manifold")){const n=((o=(i=l.order)==null?void 0:i.summary)==null?void 0:o.manifoldIncluded)!==!1;l.inputs.manifold=!n,I()}(e.target.closest("#copy-btn")||e.target.closest("#copy-btn-mobile"))&&vt()})}function be(){m("#lawn").value=l.inputs.lawnM2?String(l.inputs.lawnM2):"",m("#lawn-range").value=String(Math.min(1500,l.inputs.lawnM2||0)),m("#drip").value=l.inputs.dripMeters?String(l.inputs.dripMeters):"",m("#pots").value=l.inputs.pots?String(l.inputs.pots):""}function I(){l.catalog&&(l.order=et(l.catalog,l.inputs),l.copied=!1,ve())}function ve(){var P,E,k,v,S;document.querySelectorAll("[data-preset]").forEach(y=>{y.classList.toggle("active",Number(y.dataset.preset)===l.inputs.lawnM2)}),document.querySelectorAll(".choice").forEach(y=>{const z=y.dataset.sensor?!!l.inputs[y.dataset.sensor]:l.inputs[y.dataset.group]===y.dataset.value;y.classList.toggle("selected",z),y.setAttribute("aria-pressed",z?"true":"false")});const e=m("#sensor-note"),t=l.inputs.rainSensor||l.inputs.soilSensor,a=((P=l.order)==null?void 0:P.notices)||[];t&&l.inputs.system==="canilla"?(e.hidden=!1,e.textContent=A.canillaHub):a.includes(A.multizonaBoth)?(e.hidden=!1,e.textContent=A.multizonaBoth):a.includes(A.itv112Rain)?(e.hidden=!1,e.textContent=A.itv112Rain):(e.hidden=!0,e.textContent="");const i=l.inputs.system==="canilla";m("#canilla-bluetooth-toggle").hidden=!i,m("#canilla-wifi-toggle").hidden=!i,m("#canilla-bluetooth").classList.toggle("on",i&&l.inputs.bluetooth),m("#canilla-bluetooth").setAttribute("aria-pressed",i&&l.inputs.bluetooth?"true":"false"),m("#canilla-wifi").classList.toggle("on",i&&l.inputs.wifi),m("#canilla-wifi").setAttribute("aria-pressed",i&&l.inputs.wifi?"true":"false");const o=m("#wifi-toggle");o.hidden=l.inputs.system!=="multizona",m("#wifi").classList.toggle("on",l.inputs.system==="multizona"&&l.inputs.wifi),m("#wifi").setAttribute("aria-pressed",l.inputs.system==="multizona"&&l.inputs.wifi?"true":"false");const n=m("#mp-toggle");n.hidden=!(l.inputs.lawnM2>0),m("#mp-rotator").classList.toggle("on",l.inputs.mpRotator),m("#mp-rotator").setAttribute("aria-pressed",l.inputs.mpRotator?"true":"false");const c=m("#manifold-toggle"),r=!!((k=(E=l.order)==null?void 0:E.summary)!=null&&k.manifoldEligible);c.hidden=!r;const d=!!((S=(v=l.order)==null?void 0:v.summary)!=null&&S.manifoldIncluded);m("#manifold").classList.toggle("on",d),m("#manifold").setAttribute("aria-pressed",d?"true":"false"),mt(),ht(),bt()}function mt(){var i;const e=m("#summary"),t=l.order;if(!(t!=null&&t.ready)){e.innerHTML=`
      <h2>Tu presupuesto</h2>
      <p class="price-sub">Completá el césped o el goteo y te armamos la lista al instante.</p>
      <p class="disclaimer">${U}</p>
    `;return}const a=t.totals.shipping;e.innerHTML=`
    <h2>Tu presupuesto</h2>
    <div class="price-hero">${H(t.totals.transfer)}</div>
    <div class="price-sub">con 10% OFF pagando en efectivo o transferencia</div>
    ${(i=t.summary)!=null&&i.canillaLinkLabel?`<p class="price-sub">Conectividad: ${t.summary.canillaLinkLabel}</p>`:""}
    <div class="pay-grid">
      <div class="pay"><span>Precio de lista</span><strong>${H(t.totals.subtotal)}</strong></div>
      <div class="pay"><span>3 cuotas sin interés</span><strong>${H(t.totals.installment,{cents:!0})}</strong></div>
    </div>
    <div class="ship">
      <div class="ship-top">
        <span>${a.free?"Envío":"Camino al envío gratis"}</span>
        ${a.free?`<span class="badge">${x("truck")} Envío gratis incluido</span>`:`<span>${H(a.missing)} faltantes</span>`}
      </div>
      <div class="bar"><span style="width:${Math.round(a.progress*100)}%"></span></div>
      ${a.free?"":`<p class="price-sub" style="margin-top:8px">${a.label}</p>`}
    </div>
    <div class="actions">
      <a class="primary" id="wa-btn" href="${fe(t)}" target="_blank" rel="noopener">${x("whatsapp")} Enviar pedido por WhatsApp</a>
      <button class="copy" id="copy-btn" type="button">${x("copy")} ${l.copied?"Resumen copiado":"Copiar resumen"}</button>
    </div>
    <p class="disclaimer">${U}</p>
  `}function ht(){const e=m("#results"),t=l.order;if(!(t!=null&&t.ready)){e.innerHTML=`
      <div class="empty">
        <h2>Todavía no hay materiales</h2>
        <p class="help">Elegí un preset de césped, por ejemplo 50 m², y vas a ver la propuesta al toque.</p>
      </div>
    `;return}const a=t.notices.map(n=>`<div class="notice">${n}</div>`).join(""),i=t.groups.filter(n=>n.lines.length).map(n=>{const c=n.lines.map(ft).join("");return`<h3 class="group-title">${n.title}</h3>${c}`}).join(""),o=t.consult.length?`<section class="consult">
        <h2>Consultar disponibilidad por WhatsApp</h2>
        <p class="help">Estos productos no entran en el total hasta confirmar stock.</p>
        <ul>
          ${t.consult.map(n=>`<li><a href="${n.url}" target="_blank" rel="noopener">${n.qty} × ${n.name}${n.variantLabel?` · ${n.variantLabel}`:""}</a><br /><span class="help">${n.reason}</span></li>`).join("")}
        </ul>
      </section>`:"";e.innerHTML=`${a}${i}${o}`,e.querySelectorAll(".product-icon img").forEach(n=>{n.addEventListener("error",()=>{n.parentElement.innerHTML=x("droplet")})})}function ft(e){return`
    <article class="product-card">
      <div class="product-icon">${e.image?`<img src="${ae(e.image)}" alt="" width="56" height="56" />`:x("droplet")}</div>
      <div>
        <h3><a href="${e.url}" target="_blank" rel="noopener">${e.name}</a></h3>
        <p>${e.variantLabel||"Ver ficha en irrigar.com.ar"}</p>
        <div class="product-meta">
          <span class="qty">${e.qty} u. · ${H(e.unitPrice)} c/u</span>
          <span class="line-price">${H(e.lineTotal)}</span>
        </div>
      </div>
    </article>
  `}function bt(){const e=m("#mobile-bar"),t=l.order;if(!(t!=null&&t.ready)){e.hidden=!0,e.innerHTML="";return}e.hidden=!1,e.innerHTML=`
    <div>
      <small>10% OFF transferencia</small>
      <strong>${H(t.totals.transfer)}</strong>
    </div>
    <a class="primary" href="${fe(t)}" target="_blank" rel="noopener">${x("whatsapp")} WhatsApp</a>
  `}async function vt(){const e=he(l.order);try{await navigator.clipboard.writeText(e),l.copied=!0,ve()}catch{window.prompt("Copiá el resumen",e)}}async function gt(){const t=await(await fetch(ae("data/catalog.json"))).json();l.catalog=Me(t),ct()}gt().catch(e=>{m("#app").innerHTML=`<main class="shell"><div class="empty"><h2>No pudimos cargar el catálogo</h2><p>${e.message}</p></div></main>`});
