(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const u of n.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function a(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(o){if(o.ep)return;o.ep=!0;const n=a(o);fetch(o.href,n)}})();function ve(e){const t=new Map;for(const a of e.products||[])t.set(a.id,a);return{...e,byId:t}}function P(e,t){var a;return((a=e.byId)==null?void 0:a.get(t))||e.products.find(s=>s.id===t)||null}function x(e){return!e||!e.available?0:e.stock==null?Number.POSITIVE_INFINITY:Math.max(0,e.stock)}function I(e){return e?[e.label,...Object.values(e.options||{})].filter(Boolean).join(" "):""}function F(e,t){return e&&e.variants.find(t)||null}const D=2e5,ge=.1,be=3;function z(e,{cents:t=!1}={}){const a=Number(e)||0;return`$${new Intl.NumberFormat("es-AR",{minimumFractionDigits:t?2:0,maximumFractionDigits:t?2:0}).format(t?a:Math.round(a))}`}function Me(e){return Math.round((Number(e)||0)*(1-ge))}function ye(e){return(Number(e)||0)/be}function re(e){const t=Number(e)||0;if(t<=0)return{free:!1,missing:D,progress:0,label:"Sumá productos para ver el envío"};if(t>=D)return{free:!0,missing:0,progress:1,label:"Envío gratis incluido"};const a=D-t;return{free:!1,missing:a,progress:Math.min(1,t/D),label:`Te faltan ${z(a)} para el envío gratis`}}function q(e,t){return Math.round((Number(e)||0)*(Number(t)||0))}const V="Irrigar no realiza instalaciones.",d={psu04:"tobera-hunter-psu-04-con-boquilla-a-eleccion",uniSpray:"tobera-aspersor-rain-bird-van-regulable-a-eleccion",pgj:"rotor-aspersor-hunter-pgj-04-ultra",rainBird3504:"rotor-aspersor-rain-bird-3500-2-9-a-10-7mts",microgoteo:"tubo-microgoteo-hunter-riego-rollo-30-metros-macetas-huertas-dypf7",eurodrip:"manguera-cano-riego-goteo-4-litros-hora-x-100mts-eurodrip",conectorInicial16:"conector-inicial-1-2-16-mm-aro-goma-riego-polietileno",microtubo:"rollo-de-microtubo-x-50-mts",conectores:"conectores-microtubo",goteroEstaca:"gotero-con-estaca",pgv100:"electrovalvula-hunter-pgv-100-1",presscontrol:"controlador-automatico-presion-c-cable-motorarg-inteligente",tip1:"bomba-presurizadora-tip-1-motorarg",rainHunter:"sensor-de-lluvia-hunter-mini-clik",rainRainBird:"sensor-de-lluvia-rain-bird-rsd-automatico-5-a-20mm-3phlk",rainRainpoint:"sensor-de-lluvia-inalambrico-rainpoint-para-riego-automatico-blanco-1o3gu",soilHunter:"sensor-de-humedad-del-suelo-hunter-soil-clik",soilRainpoint:"sensor-de-humedad-de-suelo-temperatura-y-luz-rainpoint-para-jardin-blanco-1co3h",rainpointHtv157:"programador-de-riego-rainpoint-htv157b-1-zona-bluetooth-apto-wi-fi-con-hub-no-incluido-1541l",rainpointWifi1:"programador-de-riego-rainpoint-1-zona-wi-fi-requiere-hub-no-incluido-gris-j39x3",rainpointBt2:"programador-de-riego-de-canilla-rainpoint-2-zonas-bluetooth-negro-140d3",rainpointWifi2:"programador-de-riego-de-canilla-rainpoint-2-zonas-wi-fi-con-medidor-de-consumo-requiere-hub-no-incluido-blanco-20h5d",rainpointHub:"hub-wi-fi-rainpoint-para-programadores-y-sensores-de-riego-blanco-18gpc",itv112:"programador-de-riego-rainpoint-1-zona-con-pantalla-y-medidor-de-caudal-sin-wi-fi-verde-15rho",manifoldOne:"colector-manifold-para-valvulas-riego-1",pros04:"difusor-emergente-hunter-pro-spray-pros-04-de-4-pulgadas-10-cm",mpTool:"llave-herramienta-regulador-mp-rotator-riego-hunter",rotorKey:"llave-de-ajuste-y-regulacion-para-aspersores-hunter-pgp-y-pgj",pgp:"rotor-aspersor-hunter-pgp-04-ultra"},H={canillaHub:"Para sumar sensores en riego de canilla se requiere programador Rainpoint compatible + Hub Wi-Fi Rainpoint (lo sumamos automáticamente al presupuesto)",itv112Rain:"El programador Rainpoint ITV112-DLS ya incluye sensor de lluvia integrado.",multizonaBoth:"Con ambos sensores juntos se conectan en serie en la entrada de sensor; confirmamos el conexionado por WhatsApp",manifoldVariants:'El colector manifold en T 1" viene en dos variantes: Rosca Macho para electroválvulas Hembra/Hembra y Rosca Hembra para electroválvulas Macho/Espiga.',drip16:"Para manguera de goteo de 16 mm sumamos el conector inicial 16 mm; te confirmamos tes, codos y cierres de 16 mm por WhatsApp según tu trazado"},ne=60,$e=100;function Pe(e=""){return/Hembra\s*\/\s*Hembra/i.test(e)?"Rosca Macho":/Macho/i.test(e)&&/Espiga|Enchufe/i.test(e)?"Rosca Hembra":"Rosca Macho"}const we=/ITV112|ITV405|BTT|Trebo|ON2000|ON2002/i,Re=200,Se=16,Le=50,ze=30,Ee=50;function Te(){return{lawnM2:0,dripMeters:0,pots:0,system:"canilla",wifi:!1,water:"red-buena",rainSensor:!1,soilSensor:!1,mpRotator:!1,manifold:null}}function K(e,t=0){const a=Number(e);return!Number.isFinite(a)||a<t?t:a}function ke(e={}){return{lawnM2:Math.min(5e3,K(e.lawnM2)),dripMeters:Math.min(2e3,K(e.dripMeters)),pots:Math.min(400,Math.round(K(e.pots))),system:e.system==="multizona"?"multizona":"canilla",wifi:!!e.wifi,water:["red-buena","red-poca","tanque","pozo"].includes(e.water)?e.water:"red-buena",rainSensor:!!e.rainSensor,soilSensor:!!e.soilSensor,mpRotator:!!e.mpRotator,manifold:e.manifold===!1?!1:e.manifold===!0?!0:null}}function He(e){return e<=60?{coverage:16,variant:"Con MP Rotator MP1000 90°-210° (2,5 a 4,5 m)",label:"MP1000"}:e<=300?{coverage:28,variant:"Con MP Rotator MP2000 90°-210° (4 a 6,4 m)",label:"MP2000"}:{coverage:50,variant:"Con MP Rotator MP3000 90°-210° (6,7 a 9 m)",label:"MP3000"}}function se(e,t){for(const s of t){const o=P(e,s),n=(o==null?void 0:o.variants[0])||null;if(o&&(n!=null&&n.available))return{product:o,variant:n}}const a=P(e,t[0]);return a?{product:a,variant:a.variants[0]||null}:null}function xe(e){const t=(e==null?void 0:e.name)||"";return/Rain Bird|ESP-TM2|RC2/i.test(t)?"rainbird":"hunter"}function Ae(e){return/X-Core|ESP-TM2|RC2/i.test((e==null?void 0:e.name)||"")}function O(e,t,a,s){const o=P(e,t),n=(o==null?void 0:o.variants.find(u=>u.available))||(o==null?void 0:o.variants[0])||null;return o?R(o,n,1,a,s):{lines:[],consult:[{productId:t,name:"Sensor a confirmar",variantLabel:"",url:"https://irrigar.com.ar/",qty:1,unitPrice:null,reason:s}]}}function Ce(e,t=!1){if(e<=0)return{kind:null,heads:0};if(t){const a=He(e);return{kind:"mp",heads:Math.max(2,Math.ceil(e/a.coverage)),spec:a}}return e<=Re?{kind:"spray",heads:Math.max(2,Math.ceil(e/Se))}:{kind:"rotor",heads:Math.max(2,Math.ceil(e/Le))}}function Ie(e,t){return e==="spray"||e==="mp"?t==="canilla"?4:6:t==="canilla"?2:4}function G(e,t){if(t<=0)return[];const a=Math.floor(e/t);let s=e%t;return Array.from({length:t},()=>{const o=s>0?1:0;return s-=o,a+o})}function Ne(e,t,a,s){const o=(t==null?void 0:t.effectivePrice)??0;return{productId:e.id,name:e.name,variantLabel:(t==null?void 0:t.label)||"",url:e.url,image:e.image||"",qty:a,unitPrice:o,lineTotal:q(o,a),group:s,sku:(t==null?void 0:t.sku)||""}}function j(e,t,a,s){return{productId:(e==null?void 0:e.id)||"",name:(e==null?void 0:e.name)||"Producto a confirmar",variantLabel:(t==null?void 0:t.label)||"",url:(e==null?void 0:e.url)||"https://irrigar.com.ar/",image:(e==null?void 0:e.image)||"",qty:a,unitPrice:(t==null?void 0:t.effectivePrice)??null,reason:s}}function Fe(e){const t=I(e);return!/MP Rotator|R-VAN/i.test(t)}function oe(e,t,a){if(!e)return null;const s=e.variants.filter(Fe);for(const u of a){const r=s.find(p=>u.test(I(p)));if(r&&x(r)>=t)return r}const o=s.find(u=>x(u)>=t);return o||s.find(u=>x(u)>0)||s[0]||e.variants[0]||null}function R(e,t,a,s,o){const n=[],u=[];if(!e||a<=0)return{lines:n,consult:u,used:0};const r=x(t),p=Math.min(a,Number.isFinite(r)?r:a);p>0&&t&&n.push(Ne(e,t,p,s));const S=a-p;return S>0&&u.push(j(e,t,S,o)),{lines:n,consult:u,used:p}}function Oe(e,t){const a=P(e,d.psu04),s=P(e,d.uniSpray),o=[/15A/i,/12A/i,/17A/i,/10A/i],n=[/15 VAN/i,/12 VAN/i,/18 VAN/i,/10 VAN/i],u=oe(a,t,o);if(a&&u&&x(u)>=t)return{product:a,variant:u};const r=oe(s,t,n);return s&&r&&x(r)>=t?{product:s,variant:r}:a&&u&&x(u)>0?{product:a,variant:u}:s&&r?{product:s,variant:r}:{product:a||s,variant:u||r}}function je(e,t){const a=P(e,d.pgj),s=P(e,d.rainBird3504),o=(a==null?void 0:a.variants[0])||null,n=(s==null?void 0:s.variants[0])||null;return a&&x(o)>=t?{product:a,variant:o}:s&&x(n)>=t?{product:s,variant:n}:a&&x(o)>0?{product:a,variant:o}:s?{product:s,variant:n}:{product:a,variant:o}}function le(e){const t=e.name||"",a=t.match(/(\d+)\s*(Zonas?|Estaciones?)/i);return a?Number(a[1]):/1ZEHTMR/i.test(t)||/BTT-101/i.test(t)?1:/BTT-201/i.test(t)?2:null}function Be(e){const t=e.name||"";return/^Kit /i.test(t)||/8 Zonas/i.test(t)&&/Rainpoint/i.test(t)?!1:/Trebo|Rainpoint|Rain Point|BTT|1ZEHTMR|Canilla/i.test(t)}function B(e,t){const a=e.map(n=>({product:n,zones:le(n),variant:n.variants.find(u=>u.available)||n.variants[0]})).filter(n=>n.zones&&n.variant),s=a.filter(n=>n.zones>=t&&n.variant.available).sort((n,u)=>n.variant.effectivePrice-u.variant.effectivePrice||n.zones-u.zones);return s[0]?s[0]:a.filter(n=>n.variant.available).sort((n,u)=>u.zones-n.zones||n.variant.effectivePrice-u.variant.effectivePrice)[0]||a[0]||null}function Ve(e,t){const a=e.products.filter(Be);return B(a,t)}function We(e,t,a){const s=e.products.filter(r=>!/^Kit /i.test(r.name));let o;if(a){o=s.filter(S=>/RC2/i.test(S.name)&&/Wi-Fi/i.test(S.name));const r=B(o,t);if(r&&r.zones>=t&&r.variant.available)return r;const p=s.filter(S=>/Hunter X2/i.test(S.name)&&/WAND \(Incluido\)/i.test(S.name));return B(p,t)||r}o=s.filter(r=>/X-Core/i.test(r.name)||/ESP-TM2/i.test(r.name));const n=B(o,t);if(n&&n.zones>=t&&n.variant.available)return n;const u=s.filter(r=>/Hunter X2/i.test(r.name));return B(u,t)||n}function _e(e){return/0[,.]75|3\/4/i.test(e)?.75:/1[,.]5/i.test(e)?1.5:/\b1\s*HP\b/i.test(e)?1:/\b2\s*HP\b/i.test(e)?2:null}function De(e){return e<=2?.75:e<=4?1:1.5}function qe(e,t){const a=De(t),s=e.products.filter(r=>/Bomba Centrífuga/i.test(r.name)).filter(r=>!/Tip 1/i.test(r.name)&&r.id!==d.tip1).map(r=>({product:r,variant:r.variants[0],hp:_e(r.name)||0})).filter(r=>r.variant),o=s.filter(r=>r.variant.available),n=o.filter(r=>r.hp>=a).sort((r,p)=>r.variant.effectivePrice-p.variant.effectivePrice);return n[0]?n[0]:o.sort((r,p)=>r.variant.effectivePrice-p.variant.effectivePrice)[0]||s.sort((r,p)=>r.variant.effectivePrice-p.variant.effectivePrice)[0]||null}function Ze(e){return e==="red-poca"?["Con poca presión de red conviene que te asesoremos por WhatsApp antes de comprar. No sumamos una bomba automática en este caso."]:e==="pozo"?["El riego desde pozo necesita un equipo a medida. Escribinos por WhatsApp y te asesoramos. No sumamos una bomba automática en este caso."]:[]}function Ue(e,t){var J,ee;const a=ke(t),s=[...Ze(a.water)],o=[],n=[],u=a.lawnM2>0,r=a.dripMeters>0||a.pots>0;if(!u&&!r)return{inputs:a,ready:!1,notices:[],groups:[],consult:[],lines:[],totals:Ke(),summary:null};const p=Ce(a.lawnM2,a.mpRotator),S=p.kind?Ie(p.kind,a.system):0,A=p.heads>0?Math.ceil(p.heads/S):0,N=r?1:0,M=A+N;if(a.system==="canilla"&&M>4&&s.push("Con canilla el sistema queda más cómodo hasta 4 zonas. Para este jardín te conviene un equipo Multizona 24 V; igual te armamos una propuesta y lo vemos por WhatsApp."),p.kind==="mp"){const i=P(e,d.pros04),c=F(i,m=>m.label===p.spec.variant),f=R(i,c,p.heads,"cesped","Falta stock del difusor Hunter PROS-04 con MP Rotator para completar el césped.");G(f.used,Math.max(A,1)).forEach((m,g)=>{m<=0||!f.lines[0]||o.push({id:`cesped-${g+1}`,title:`Zona ${g+1} · Césped`,detail:`${m} MP Rotator ${p.spec.label}`,lines:[{...f.lines[0],qty:m,lineTotal:q(f.lines[0].unitPrice,m)}]})}),n.push(...f.consult)}if(p.kind==="spray"){const i=Oe(e,p.heads),c=R(i.product,i.variant,p.heads,"cesped","Falta stock de toberas para completar el césped.");G(c.used,Math.max(A,1)).forEach((b,m)=>{b<=0||!c.lines[0]||o.push({id:`cesped-${m+1}`,title:`Zona ${m+1} · Césped`,detail:`${b} tobera${b===1?"":"s"} emergente${b===1?"":"s"}`,lines:[{...c.lines[0],qty:b,lineTotal:q(c.lines[0].unitPrice,b)}]})}),n.push(...c.consult)}if(p.kind==="rotor"){const i=je(e,p.heads),c=R(i.product,i.variant,p.heads,"cesped","Falta stock de rotores para completar el césped.");G(c.used,Math.max(A,1)).forEach((b,m)=>{b<=0||!c.lines[0]||o.push({id:`cesped-${m+1}`,title:`Zona ${m+1} · Césped`,detail:`${b} rotor${b===1?"":"es"}`,lines:[{...c.lines[0],qty:b,lineTotal:q(c.lines[0].unitPrice,b)}]})}),n.push(...c.consult)}if(r){const i=[],c=A+1,f=a.dripMeters>0&&a.dripMeters<=ne,b=a.dripMeters>ne;if(f){const m=P(e,d.microgoteo),g=F(m,L=>/30\s*cm/i.test(I(L))),v=Math.max(1,Math.ceil(a.dripMeters/ze));if(!g||!g.available)n.push(j(m,g,v,"El microgoteo con goteros cada 30 cm no tiene stock. No lo reemplazamos por la variante de 15 cm."));else{const L=R(m,g,v,"goteo","Falta stock del microgoteo de 30 cm. No lo reemplazamos por la variante de 15 cm.");i.push(...L.lines),n.push(...L.consult)}}if(b){const m=P(e,d.eurodrip),g=Math.max(1,Math.ceil(a.dripMeters/$e)),v=R(m,m==null?void 0:m.variants[0],g,"goteo","Falta stock de la manguera Eurodrip de 16 mm.");i.push(...v.lines),n.push(...v.consult);const L=Math.max(2,Math.ceil(a.dripMeters/50)),$=P(e,d.conectorInicial16),E=R($,$==null?void 0:$.variants[0],L,"goteo","Falta stock del conector inicial 16 mm.");i.push(...E.lines),n.push(...E.consult),s.push(H.drip16)}if(a.pots>0){const m=Math.max(10,Math.ceil(a.pots*1.5)),g=Math.max(1,Math.ceil(m/Ee)),v=P(e,d.microtubo),L=R(v,v==null?void 0:v.variants[0],g,"goteo","Falta stock de microtubo para las macetas.");i.push(...L.lines),n.push(...L.consult);const $=P(e,d.goteroEstaca),E=R($,$==null?void 0:$.variants[0],a.pots,"goteo","Falta stock de goteros con estaca.");i.push(...E.lines),n.push(...E.consult)}if(f||a.pots>0){const m=P(e,d.conectores),g=f?a.dripMeters:0,v=a.pots,L={Tee:(g>0?Math.max(2,Math.ceil(g/15)):0)+(v>0?Math.max(1,v-1):0),Empalme:(g>0?Math.max(2,Math.ceil(g/15)):0)+(v>0?Math.max(2,Math.ceil(v/5)):0),Codo:(g>0?Math.max(2,Math.ceil(g/20)):0)+(v>0?2:0),Tapón:(g>0?Math.max(2,Math.ceil(g/30)):0)+(v>0?2:0)};for(const[$,E]of Object.entries(L)){if(E<=0)continue;const U=F(m,ae=>I(ae).trim()===$||ae.label===$),te=R(m,U,E,"goteo",`Falta stock de conectores microtubo 4 mm ${$}.`);i.push(...te.lines),n.push(...te.consult)}}o.push({id:"goteo",title:`Zona ${c} · Goteo y macetas`,detail:"Línea propia, separada del césped",lines:i})}const w=[];let C=null;const Z=a.rainSensor||a.soilSensor;if(a.system==="canilla"){let i=null;if(Z){const c=Math.max(M,1);c<=1?i=se(e,[d.rainpointHtv157,d.rainpointWifi1]):c===2?i=se(e,[d.rainpointBt2,d.rainpointWifi2]):(s.push("Para más de 2 zonas de canilla con sensores confirmamos por WhatsApp el programador Rainpoint compatible con Hub."),n.push({productId:"",name:"Programador Rainpoint compatible con Hub Wi-Fi",variantLabel:`${c} zonas`,url:"https://irrigar.com.ar/",qty:1,unitPrice:null,reason:"Con sensores, el riego de canilla necesita un programador Rainpoint compatible con Hub. Lo confirmamos por WhatsApp."})),i!=null&&i.product&&we.test(i.product.name)&&(i=null)}else i=Ve(e,Math.max(M,1));if(i){C=i.product;const c=R(i.product,i.variant,1,"control","El programador de canilla recomendado no tiene stock.");w.push(...c.lines),n.push(...c.consult);const f=i.zones||le(i.product);f&&f<M&&s.push(`El programador de canilla disponible llega a ${f} zona${f===1?"":"s"}. Te confirmamos por WhatsApp cómo cubrir las ${M} zonas.`),!Z&&M===1&&i.product.id===d.itv112&&s.push(H.itv112Rain)}if(Z){const c=O(e,d.rainpointHub,"control","El Hub Wi-Fi Rainpoint no tiene stock.");w.push(...c.lines),n.push(...c.consult)}}else{const i=We(e,Math.max(M,1),a.wifi);if(i){C=i.product;const v=R(i.product,i.variant,1,"control","El programador Multizona recomendado no tiene stock.");w.push(...v.lines),n.push(...v.consult),i.zones<M&&s.push(`El programador disponible llega a ${i.zones} estaciones. Te confirmamos por WhatsApp cómo cubrir las ${M} zonas.`)}const c=P(e,d.pgv100),f=F(c,v=>/Hembra\s*\/\s*Hembra/i.test(I(v))),b=R(c,f,Math.max(M,1),"control","Falta stock de electroválvulas Hunter PGV-100 Hembra/Hembra.");if(w.push(...b.lines),n.push(...b.consult),M>=2&&a.manifold!==!1){const v=P(e,d.manifoldOne),L=Pe(I(f)),$=F(v,U=>U.label===L),E=R(v,$,M,"control",`Falta stock del colector manifold 1" ${($==null?void 0:$.label)||""}.`.trim());w.push(...E.lines),n.push(...E.consult),s.push(H.manifoldVariants)}}if(o.push({id:"control",title:"Control del riego",detail:a.system==="canilla"?"Programador de canilla":"Programador 24 V y electroválvulas",lines:w}),a.water==="tanque"){const i=qe(e,Math.max(M,1)),c=P(e,d.presscontrol),f=(c==null?void 0:c.variants[0])||null;if(!!!((J=i==null?void 0:i.variant)!=null&&J.available))i&&n.push(j(i.product,i.variant,1,"No hay bomba centrífuga en stock. La bomba y el Presscontrol se confirman juntos por WhatsApp.")),n.push(j(c,f,1,"El Presscontrol se consulta junto con la bomba, fuera del total."));else{const m=[],g=R(i.product,i.variant,1,"bombeo","La bomba centrífuga no tiene stock.");if(m.push(...g.lines),n.push(...g.consult),f!=null&&f.available){const v=R(c,f,1,"bombeo","El Presscontrol no tiene stock.");m.push(...v.lines),n.push(...v.consult)}else n.push(j(c,f,1,"El Presscontrol no tiene stock."));o.push({id:"bombeo",title:"Bombeo desde tanque o cisterna",detail:"Bomba centrífuga + Presscontrol",lines:m})}}if(a.rainSensor||a.soilSensor){const i=[];if(a.rainSensor){let c=d.rainRainpoint;if(a.system==="multizona"&&(c=d.rainHunter,xe(C)==="rainbird")){const b=P(e,d.rainRainBird);c=(ee=b==null?void 0:b.variants[0])!=null&&ee.available?d.rainRainBird:d.rainHunter}const f=O(e,c,"sensores","El sensor de lluvia recomendado no tiene stock.");i.push(...f.lines),n.push(...f.consult)}if(a.soilSensor){const c=O(e,a.system==="multizona"?d.soilHunter:d.soilRainpoint,"sensores","El sensor de humedad de suelo recomendado no tiene stock.");i.push(...c.lines),n.push(...c.consult)}i.length&&o.push({id:"sensores",title:"Sensores",detail:"Opcionales, según el sistema elegido",lines:i}),a.system==="canilla"&&s.push(H.canillaHub),a.system==="multizona"&&a.rainSensor&&a.soilSensor&&Ae(C)&&s.push(H.multizonaBoth)}const W=[],X=o.flatMap(i=>i.lines),me=X.some(i=>/MP Rotator/i.test(`${i.name} ${i.variantLabel}`)),he=X.some(i=>i.productId===d.pgj||i.productId===d.pgp);if(me){const i=O(e,d.mpTool,"accesorios","La herramienta de ajuste MP Rotator no tiene stock.");W.push(...i.lines),n.push(...i.consult)}if(he){const i=O(e,d.rotorKey,"accesorios","La llave de regulación Hunter para rotores no tiene stock.");W.push(...i.lines),n.push(...i.consult)}W.length&&o.push({id:"accesorios",title:"Accesorios y herramientas",detail:"Solo lo compatible con los emisores elegidos",lines:W});const Y=o.flatMap(i=>i.lines),_=Y.reduce((i,c)=>i+c.lineTotal,0),fe=re(_);return{inputs:a,ready:!0,notices:s,groups:o.filter(i=>i.lines.length>0),consult:n,lines:Y,totals:{subtotal:_,transfer:Me(_),installment:ye(_),shipping:fe},summary:{lawnKind:p.kind,lawnHeads:p.heads,lawnZones:A,dripZones:N,totalZones:M,manifoldEligible:a.system==="multizona"&&M>=2,manifoldIncluded:a.system==="multizona"&&M>=2&&a.manifold!==!1}}}function Ke(){return{subtotal:0,transfer:0,installment:0,shipping:re(0)}}const y=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Ge={droplet:y('<path d="M12 3s6 6.2 6 10.2A6 6 0 1 1 6 13.2C6 9.2 12 3 12 3z"/>'),lawn:y('<path d="M4 19c2-6 4-9 8-9s6 3 8 9"/><path d="M12 10V5"/><path d="M9 7c1.2-1.6 2.2-2.4 3-3 0.8.6 1.8 1.4 3 3"/>'),drip:y('<path d="M12 4v7"/><path d="M8 11h8"/><path d="M7 15c0 1.7 1.3 3 3 3"/><path d="M17 15c0 1.7-1.3 3-3 3"/><path d="M12 14v6"/>'),pot:y('<path d="M8 10h8l-1 9H9L8 10z"/><path d="M7 10h10"/><path d="M12 10V6"/><path d="M10 6c.6-1.4 1.4-2 2-2s1.4.6 2 2"/>'),tap:y('<path d="M5 10h8a3 3 0 0 1 3 3v1"/><path d="M16 14h3"/><path d="M7 10V7h4v3"/><path d="M12 18v2"/><path d="M10 20h4"/>'),zones:y('<rect x="3.5" y="4" width="7" height="7" rx="1.5"/><rect x="13.5" y="4" width="7" height="7" rx="1.5"/><rect x="3.5" y="13" width="7" height="7" rx="1.5"/><rect x="13.5" y="13" width="7" height="7" rx="1.5"/>'),pressure:y('<path d="M12 20a8 8 0 1 1 8-8"/><path d="M12 12l4-3"/><path d="M4 20h6"/>'),lowPressure:y('<path d="M12 20a8 8 0 1 1 8-8"/><path d="M12 12l2 3"/><path d="M4 20h6"/>'),tank:y('<path d="M6 8h12v11H6z"/><path d="M8 8V6h8v2"/><path d="M9 13h6"/>'),well:y('<path d="M5 10h14"/><path d="M7 10v9h10v-9"/><path d="M9 7h6l1 3H8l1-3z"/><path d="M12 13v3"/>'),wifi:y('<path d="M5 10.5a10 10 0 0 1 14 0"/><path d="M8 13.5a6 6 0 0 1 8 0"/><path d="M12 18h.01"/>'),truck:y('<path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>'),whatsapp:y('<path d="M5 19l1.2-3.4A7.5 7.5 0 1 1 9 18.2L5 19z"/><path d="M9.2 9.4c.2 2.4 2.1 4.4 4.5 4.8l1.2-1.2 1.8.7-.4 1.6c-3.3.6-7.2-2.4-8-5.8l1.5-.6.7 1.7-1.3.8z"/>'),copy:y('<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'),check:y('<path d="M5 12.5l4.2 4.2L19 7.5"/>'),leaf:y('<path d="M5 19c8 0 13-6 14-14-8 1-14 6-14 14z"/><path d="M5 19c3-4 7-7 12-9"/>'),pin:y('<path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"/><circle cx="12" cy="11" r="1.8"/>'),rain:y('<path d="M7 15a4 4 0 0 1 .4-8 5 5 0 0 1 9.5 1.4A3.5 3.5 0 0 1 17 15H7z"/><path d="M8 18v2"/><path d="M12 18v2"/><path d="M16 18v2"/>'),soil:y('<path d="M12 20V11"/><path d="M12 11c-2.4-1-4-3.2-4-5.5C10.2 6.2 12 8 12 11z"/><path d="M12 13c2.2-.8 3.6-2.6 3.6-4.6C13.6 9 12 10.6 12 13z"/><path d="M5 20h14"/>')},Qe="5492254495519",Xe={canilla:"De canilla",multizona:"Multizona 24 V"},Ye={"red-buena":"Red con buena presión","red-poca":"Red con poca presión",tanque:"Tanque elevado / cisterna",pozo:"Pozo"};function Je(e){const{inputs:t,summary:a}=e,s=["Datos del jardín"];if(t.lawnM2>0){const n=(a==null?void 0:a.lawnKind)==="rotor"?"rotores":(a==null?void 0:a.lawnKind)==="mp"?"MP Rotator":"toberas";s.push(`- Césped: ${t.lawnM2} m² (${(a==null?void 0:a.lawnHeads)||0} ${n})`)}else s.push("- Césped: no indicado");if(t.dripMeters>0){const n=t.dripMeters>60?"manguera Eurodrip 16 mm":"microgoteo 4 mm";s.push(`- Goteo: ${t.dripMeters} m lineales (${n})`)}t.pots>0&&s.push(`- Macetas: ${t.pots}`),t.dripMeters<=0&&t.pots<=0&&s.push("- Goteo / macetas: no indicado"),s.push(`- Sistema: ${Xe[t.system]}${t.system==="multizona"&&t.wifi?" con Wi-Fi":""}`),s.push(`- Agua: ${Ye[t.water]}`),a!=null&&a.totalZones&&s.push(`- Zonas estimadas: ${a.totalZones}`);const o=[];return t.rainSensor&&o.push("sensor de lluvia"),t.soilSensor&&o.push("sensor de humedad de suelo"),s.push(o.length?`- Sensores: ${o.join(" y ")}`:"- Sensores: no indicados"),a!=null&&a.manifoldIncluded&&s.push('- Colector manifold 1": incluido'),t.mpRotator&&s.push("- Césped: preferencia MP Rotator"),s}function et(e){const t=["Productos"];for(const a of e.groups){t.push(`${a.title}`);for(const s of a.lines){const o=s.variantLabel?` (${s.variantLabel})`:"";t.push(`- ${s.qty} × ${s.name}${o}: ${z(s.lineTotal)}`)}}return t}function ce(e){if(!(e!=null&&e.ready))return`Hola Irrigar, quiero armar un pedido de riego.

${V}`;const t=["Hola Irrigar, armé este pedido con la Calculadora de Riego:","",...Je(e),"",...et(e),"",`Total: ${z(e.totals.subtotal)}`,`10% OFF efectivo o transferencia: ${z(e.totals.transfer)}`,`3 cuotas sin interés: ${z(e.totals.installment,{cents:!0})}`,e.totals.shipping.free?"Envío: Envío gratis incluido":`Envío: ${e.totals.shipping.label}`];if(e.consult.length){t.push("","Consultar disponibilidad por WhatsApp");for(const a of e.consult){const s=a.variantLabel?` (${a.variantLabel})`:"";t.push(`- ${a.qty} × ${a.name}${s}`)}}return e.notices.length&&t.push("",...e.notices.map(a=>`- ${a}`)),t.push("",V),t.join(`
`)}function ue(e){return`https://wa.me/${Qe}?text=${encodeURIComponent(ce(e))}`}const l={catalog:null,inputs:Te(),order:null,copied:!1},tt=[50,150,300,500];function h(e){return document.querySelector(e)}function k(e){return Ge[e]||""}function Q(e){const t=String(e||"").replace(/^\.\//,"").replace(/^\//,"");return new URL(t,new URL("../",import.meta.url)).href}function at(){const e=h("#app");e.innerHTML=`
    <header class="topbar">
      <div class="shell topbar-inner">
        <div class="brand-mark">
          <img src="${Q("logo_irrigar.svg")}" alt="Irrigar" width="135" height="54" />
        </div>
      </div>
    </header>

    <main class="shell">
      <section class="hero">
        <div class="hero-card">
          <div class="eyebrow">${k("leaf")} Calculadora de Riego Online</div>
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
        ${V} Los precios salen del catálogo público de Irrigar y pueden actualizarse.
        Caños y conexiones se confirman por WhatsApp.
        Locales en Pinamar y Valeria del Mar.
      </p>
    </main>

    <div class="mobile-bar" id="mobile-bar" hidden></div>
  `,nt(),st(),ot(),pe(),T()}function nt(){h("#presets").innerHTML=tt.map(e=>`<button class="preset" type="button" data-preset="${e}">${e} m²</button>`).join("")}function st(){h("#system-choices").innerHTML=[{id:"canilla",icon:"tap",title:"De canilla",text:"Programador a pilas, Bluetooth o Wi-Fi. Ideal para jardines chicos o medianos."},{id:"multizona",icon:"zones",title:"Multizona 24 V",text:"Electroválvulas y programador de 4 a 14 zonas. Podés sumar Wi-Fi."}].map(ie("system")).join(""),h("#water-choices").innerHTML=[{id:"red-buena",icon:"pressure",title:"Red con buena presión",text:"El agua de red llega con fuerza a la canilla."},{id:"red-poca",icon:"lowPressure",title:"Red con poca presión",text:"Te avisamos para asesorarte. No sumamos bomba automática."},{id:"tanque",icon:"tank",title:"Tanque elevado o cisterna",text:"Sumamos bomba centrífuga y Presscontrol si hay stock."},{id:"pozo",icon:"well",title:"Pozo",text:"Hace falta asesoramiento. No sumamos bomba automática."}].map(ie("water")).join(""),h("#sensor-choices").innerHTML=[{id:"rainSensor",icon:"rain",title:"Sensor de lluvia",text:"Frena el riego automáticamente cuando llueve."},{id:"soilSensor",icon:"soil",title:"Sensor de humedad de suelo",text:"Riega solo cuando el terreno realmente lo necesita."}].map(e=>`
    <button class="choice sensor-card" type="button" data-sensor="${e.id}">
      <span class="choice-icon">${k(e.icon)}</span>
      <span>
        <strong>${e.title}</strong>
        <span>${e.text}</span>
      </span>
      <span class="tick">${k("check")}</span>
    </button>
  `).join("")}function ie(e){return t=>`
    <button class="choice" type="button" data-group="${e}" data-value="${t.id}">
      <span class="choice-icon">${k(t.icon)}</span>
      <span>
        <strong>${t.title}</strong>
        <span>${t.text}</span>
      </span>
      <span class="tick">${k("check")}</span>
    </button>
  `}function ot(){h("#lawn").addEventListener("input",e=>{const t=Math.min(5e3,Math.max(0,Number(e.target.value)||0));l.inputs.lawnM2=t,Number(e.target.value)>5e3&&(e.target.value="5000"),h("#lawn-range").value=String(Math.min(1500,t)),T()}),h("#lawn-range").addEventListener("input",e=>{l.inputs.lawnM2=Number(e.target.value)||0,h("#lawn").value=String(l.inputs.lawnM2),T()}),h("#drip").addEventListener("input",e=>{const t=Math.min(2e3,Math.max(0,Number(e.target.value)||0));l.inputs.dripMeters=t,Number(e.target.value)>2e3&&(e.target.value="2000"),T()}),h("#pots").addEventListener("input",e=>{const t=Math.min(400,Math.max(0,Number(e.target.value)||0));l.inputs.pots=t,Number(e.target.value)>400&&(e.target.value="400"),T()}),h("#presets").addEventListener("click",e=>{const t=e.target.closest("[data-preset]");t&&(l.inputs.lawnM2=Number(t.dataset.preset),pe(),T())}),document.body.addEventListener("click",e=>{var s,o;const t=e.target.closest("[data-sensor]");if(t){const n=t.dataset.sensor;l.inputs[n]=!l.inputs[n],T();return}const a=e.target.closest(".choice");if(a&&(l.inputs[a.dataset.group]=a.dataset.value,a.dataset.group==="system"&&a.dataset.value!=="multizona"&&(l.inputs.wifi=!1),T()),e.target.closest("#wifi")&&(l.inputs.wifi=!l.inputs.wifi,T()),e.target.closest("#mp-rotator")&&(l.inputs.mpRotator=!l.inputs.mpRotator,T()),e.target.closest("#manifold")){const n=((o=(s=l.order)==null?void 0:s.summary)==null?void 0:o.manifoldIncluded)!==!1;l.inputs.manifold=!n,T()}(e.target.closest("#copy-btn")||e.target.closest("#copy-btn-mobile"))&&ut()})}function pe(){h("#lawn").value=l.inputs.lawnM2?String(l.inputs.lawnM2):"",h("#lawn-range").value=String(Math.min(1500,l.inputs.lawnM2||0)),h("#drip").value=l.inputs.dripMeters?String(l.inputs.dripMeters):"",h("#pots").value=l.inputs.pots?String(l.inputs.pots):""}function T(){l.catalog&&(l.order=Ue(l.catalog,l.inputs),l.copied=!1,de())}function de(){var p,S,A,N,M;document.querySelectorAll("[data-preset]").forEach(w=>{w.classList.toggle("active",Number(w.dataset.preset)===l.inputs.lawnM2)}),document.querySelectorAll(".choice").forEach(w=>{const C=w.dataset.sensor?!!l.inputs[w.dataset.sensor]:l.inputs[w.dataset.group]===w.dataset.value;w.classList.toggle("selected",C),w.setAttribute("aria-pressed",C?"true":"false")});const e=h("#sensor-note"),t=l.inputs.rainSensor||l.inputs.soilSensor,a=((p=l.order)==null?void 0:p.notices)||[];t&&l.inputs.system==="canilla"?(e.hidden=!1,e.textContent=H.canillaHub):a.includes(H.multizonaBoth)?(e.hidden=!1,e.textContent=H.multizonaBoth):a.includes(H.itv112Rain)?(e.hidden=!1,e.textContent=H.itv112Rain):(e.hidden=!0,e.textContent="");const s=h("#wifi-toggle");s.hidden=l.inputs.system!=="multizona",h("#wifi").classList.toggle("on",l.inputs.wifi),h("#wifi").setAttribute("aria-pressed",l.inputs.wifi?"true":"false");const o=h("#mp-toggle");o.hidden=!(l.inputs.lawnM2>0),h("#mp-rotator").classList.toggle("on",l.inputs.mpRotator),h("#mp-rotator").setAttribute("aria-pressed",l.inputs.mpRotator?"true":"false");const n=h("#manifold-toggle"),u=!!((A=(S=l.order)==null?void 0:S.summary)!=null&&A.manifoldEligible);n.hidden=!u;const r=!!((M=(N=l.order)==null?void 0:N.summary)!=null&&M.manifoldIncluded);h("#manifold").classList.toggle("on",r),h("#manifold").setAttribute("aria-pressed",r?"true":"false"),it(),rt(),ct()}function it(){const e=h("#summary"),t=l.order;if(!(t!=null&&t.ready)){e.innerHTML=`
      <h2>Tu presupuesto</h2>
      <p class="price-sub">Completá el césped o el goteo y te armamos la lista al instante.</p>
      <p class="disclaimer">${V}</p>
    `;return}const a=t.totals.shipping;e.innerHTML=`
    <h2>Tu presupuesto</h2>
    <div class="price-hero">${z(t.totals.transfer)}</div>
    <div class="price-sub">con 10% OFF pagando en efectivo o transferencia</div>
    <div class="pay-grid">
      <div class="pay"><span>Precio de lista</span><strong>${z(t.totals.subtotal)}</strong></div>
      <div class="pay"><span>3 cuotas sin interés</span><strong>${z(t.totals.installment,{cents:!0})}</strong></div>
    </div>
    <div class="ship">
      <div class="ship-top">
        <span>${a.free?"Envío":"Camino al envío gratis"}</span>
        ${a.free?`<span class="badge">${k("truck")} Envío gratis incluido</span>`:`<span>${z(a.missing)} faltantes</span>`}
      </div>
      <div class="bar"><span style="width:${Math.round(a.progress*100)}%"></span></div>
      ${a.free?"":`<p class="price-sub" style="margin-top:8px">${a.label}</p>`}
    </div>
    <div class="actions">
      <a class="primary" id="wa-btn" href="${ue(t)}" target="_blank" rel="noopener">${k("whatsapp")} Enviar pedido por WhatsApp</a>
      <button class="copy" id="copy-btn" type="button">${k("copy")} ${l.copied?"Resumen copiado":"Copiar resumen"}</button>
    </div>
    <p class="disclaimer">${V}</p>
  `}function rt(){const e=h("#results"),t=l.order;if(!(t!=null&&t.ready)){e.innerHTML=`
      <div class="empty">
        <h2>Todavía no hay materiales</h2>
        <p class="help">Elegí un preset de césped, por ejemplo 50 m², y vas a ver la propuesta al toque.</p>
      </div>
    `;return}const a=t.notices.map(n=>`<div class="notice">${n}</div>`).join(""),s=t.groups.filter(n=>n.lines.length).map(n=>{const u=n.lines.map(lt).join("");return`<h3 class="group-title">${n.title}</h3>${u}`}).join(""),o=t.consult.length?`<section class="consult">
        <h2>Consultar disponibilidad por WhatsApp</h2>
        <p class="help">Estos productos no entran en el total hasta confirmar stock.</p>
        <ul>
          ${t.consult.map(n=>`<li><a href="${n.url}" target="_blank" rel="noopener">${n.qty} × ${n.name}${n.variantLabel?` · ${n.variantLabel}`:""}</a><br /><span class="help">${n.reason}</span></li>`).join("")}
        </ul>
      </section>`:"";e.innerHTML=`${a}${s}${o}`,e.querySelectorAll(".product-icon img").forEach(n=>{n.addEventListener("error",()=>{n.parentElement.innerHTML=k("droplet")})})}function lt(e){return`
    <article class="product-card">
      <div class="product-icon">${e.image?`<img src="${Q(e.image)}" alt="" width="56" height="56" />`:k("droplet")}</div>
      <div>
        <h3><a href="${e.url}" target="_blank" rel="noopener">${e.name}</a></h3>
        <p>${e.variantLabel||"Ver ficha en irrigar.com.ar"}</p>
        <div class="product-meta">
          <span class="qty">${e.qty} u. · ${z(e.unitPrice)} c/u</span>
          <span class="line-price">${z(e.lineTotal)}</span>
        </div>
      </div>
    </article>
  `}function ct(){const e=h("#mobile-bar"),t=l.order;if(!(t!=null&&t.ready)){e.hidden=!0,e.innerHTML="";return}e.hidden=!1,e.innerHTML=`
    <div>
      <small>10% OFF transferencia</small>
      <strong>${z(t.totals.transfer)}</strong>
    </div>
    <a class="primary" href="${ue(t)}" target="_blank" rel="noopener">${k("whatsapp")} WhatsApp</a>
  `}async function ut(){const e=ce(l.order);try{await navigator.clipboard.writeText(e),l.copied=!0,de()}catch{window.prompt("Copiá el resumen",e)}}async function pt(){const t=await(await fetch(Q("data/catalog.json"))).json();l.catalog=ve(t),at()}pt().catch(e=>{h("#app").innerHTML=`<main class="shell"><div class="empty"><h2>No pudimos cargar el catálogo</h2><p>${e.message}</p></div></main>`});
