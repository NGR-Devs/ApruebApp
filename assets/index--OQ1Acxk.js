(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();const xe="1.1.1",J="2026.12.3",ue="NGR-Devs/ApruebApp",We=`https://api.github.com/repos/${ue}/releases/latest`,ne=`https://github.com/${ue}/releases/latest`,Qe=`https://github.com/${ue}/releases/latest/download/ApruebApp.apk`,X=["B","C","C+E","CAP"],z={B:{id:"B",name:"Permiso B",shortName:"B",subtitle:"Turismos y vehículos hasta 3.500 kg",file:"questions_b.json",officialCount:30,optionsCount:3,minutes:30,maxErrors:3,safeMaxErrors:2,penalty:0,scoringType:"errors",ruleSummary:"30 preguntas · 3 opciones · 30 min · máx. 3 fallos"},C:{id:"C",name:"Permiso C",shortName:"C",subtitle:"Camión rígido > 3.500 kg",file:"questions_c.json",officialCount:20,optionsCount:3,minutes:20,maxErrors:2,safeMaxErrors:1,penalty:0,scoringType:"errors",ruleSummary:"20 preguntas · 3 opciones · 20 min · máx. 2 fallos"},"C+E":{id:"C+E",name:"Permiso C+E",shortName:"C+E",subtitle:"Tráiler y tren de carretera",file:"questions_ce.json",officialCount:20,optionsCount:3,minutes:20,maxErrors:2,safeMaxErrors:1,penalty:0,scoringType:"errors",ruleSummary:"20 preguntas · 3 opciones · 20 min · máx. 2 fallos"},CAP:{id:"CAP",name:"CAP Mercancías",shortName:"CAP",subtitle:"Certificado de Aptitud Profesional",file:"questions_cap.json",officialCount:100,expressCount:25,expressMinutes:30,expressMinScore:12.5,optionsCount:4,minutes:120,minScore:50,safeMinScore:65,penalty:.5,scoringType:"points",ruleSummary:"100 preguntas (75+25) · 4 opciones · 120 min · +1 / −0,5 · ≥ 50 pts"}},Ke={1:{label:"Nivel 1 · Fundamentos",desc:"Empieza aquí: lenguaje vial, señales y normas base."},2:{label:"Nivel 2 · Circulación diaria",desc:"Velocidades, alumbrado, carriles y distancias."},3:{label:"Nivel 3 · Maniobras y seguridad",desc:"Carga, factor humano, puntos, mecánica y asistentes."},4:{label:"Nivel 4 · Novedades 2026 y examen",desc:"Cambios recientes y práctica final de simulacros."}},ee={B:[{id:"documentacion_itv_zbe",label:"Documentación, ITV, seguro y ZBE",shortLabel:"ITV y ZBE",weight:.05,level:1,icon:"doc",shortDesc:"Qué papeles, seguro, ITV y etiquetas necesitas desde el día 1."},{id:"senales_prioridades",label:"Señales (RD 465/2025) y prioridades",shortLabel:"Señales",weight:.15,level:1,icon:"sign",shortDesc:"Quién pasa primero y qué significa cada señal vertical y marca vial."},{id:"velocidades",label:"Velocidades y límites por vía",shortLabel:"Velocidades",weight:.2,level:2,icon:"speed",shortDesc:"Límites en ciudad, travesías, convencionales y autopistas."},{id:"alumbrado_visibilidad",label:"Alumbrado y visibilidad",shortLabel:"Alumbrado",weight:.1,level:2,icon:"headlight",shortDesc:"Qué luces poner de noche, con niebla, lluvia o en túneles."},{id:"carriles_especiales",label:"Carriles especiales y uso de la vía",shortLabel:"Carriles",weight:.1,level:2,icon:"road",shortDesc:"VAO, reversibles, adicionales y uso del arcén."},{id:"maniobras_carga",label:"Maniobras, carga y remolques",shortLabel:"Maniobras",weight:.15,level:3,icon:"car",shortDesc:"Adelantamientos, marcha atrás, parada, carga y remolques B/B96."},{id:"factor_humano_puntos",label:"Factor humano, alcohol y puntos",shortLabel:"Factor humano",weight:.1,level:3,icon:"star",shortDesc:"Cómo funciona el carnet por puntos, tasas de alcohol y reflejos."},{id:"adas_seguridad",label:"Sistemas ADAS y seguridad",shortLabel:"ADAS",weight:.05,level:3,icon:"radar",shortDesc:"Asistentes modernos del coche (avisan vs. intervienen) y sillitas."},{id:"vulnerables_2026",label:"Usuarios vulnerables y reforma 2026",shortLabel:"Novedades 2026",weight:.1,level:4,icon:"bike",shortDesc:"RD 518/2026, ciclistas, patinetes (VMP), motos y pasillo de emergencia."}],C:[{id:"masas_dimensiones_c",label:"Masas, dimensiones y permisos",shortLabel:"Masas",weight:.2,level:1,icon:"truck",shortDesc:"MMA, MMTA, medidas máximas de camión rígido y placa V-6."},{id:"velocidades_circulacion_c",label:"Velocidades, ADR y distancias",shortLabel:"Velocidades C",weight:.2,level:2,icon:"speed",shortDesc:"Límites 90/80, −10 km/h con ADR y distancias en túneles."},{id:"tacografo_tiempos",label:"Tacógrafo y tiempos (CE 561/2006)",shortLabel:"Tacógrafo",weight:.25,level:2,icon:"clock",shortDesc:"Pausas de 45 min (15+30), 9/10 h diarias y descansos."},{id:"mecanica_itv_seguridad_c",label:"Mecánica, ITV y maniobras G-I-K",shortLabel:"Mecánica / ITV",weight:.2,level:3,icon:"wrench",shortDesc:"Ralentizadores, AdBlue, ITV semestral y pista C."},{id:"estiba_carga_c",label:"Estiba y sujeción de carga",shortLabel:"Estiba",weight:.15,level:3,icon:"box",shortDesc:"Regla 80-50-50, centro de gravedad y efecto ola."}],"C+E":[{id:"dimensiones_circulacion_ce",label:"Dimensiones y circulación C+E",shortLabel:"Dimensiones",weight:.25,level:1,icon:"trailer",shortDesc:"16,50 m articulado, 18,75 m tren y giro en corona."},{id:"enganche_desenganche",label:"Enganche y desenganche (M)",shortLabel:"Enganche (M)",weight:.25,level:2,icon:"link",shortDesc:"Orden seguro de patas, manguera roja/amarilla y quinta rueda."},{id:"frenos_neumaticos_seguridad",label:"Frenos neumáticos y EBS/RSP",shortLabel:"Frenos",weight:.25,level:2,icon:"disc",shortDesc:"Circuitos de aire, secador, cilindros de muelle y antivuelco."},{id:"estabilidad_maniobras_ce",label:"Estabilidad, tijera y maniobras",shortLabel:"Estabilidad",weight:.25,level:3,icon:"alert",shortDesc:"Prevención del efecto tijera, balanceo y marcha atrás."}],CAP:[{id:"cap_reglamentacion",label:"Reglamentación, tacógrafo y renovación",shortLabel:"Reglamentación",weight:.25,level:1,icon:"doc",shortDesc:"Código 95, renovación 35 h/5 años, CE 561/2006 y controles."},{id:"cap_conduccion_racional",label:"Conducción racional y eficiencia",shortLabel:"Conducción",weight:.25,level:2,icon:"leaf",shortDesc:"Zona verde, par motor, ralentizadores y ahorro de carburante."},{id:"cap_seguridad_salud",label:"Seguridad vial, salud y emergencias",shortLabel:"Seguridad y salud",weight:.25,level:2,icon:"heart",shortDesc:"Ergonomía, sueño, primeros auxilios RCP/PLS y fuegos."},{id:"cap_mercancias_especifico",label:"Específico mercancías (CMR/ADR/ATP)",shortLabel:"Mercancías",weight:.25,level:3,icon:"box",shortDesc:"Carta de porte CMR, cabotaje, frío ATP y paneles ADR."}]};function ke(e,a){return a==="senales_visuales"?"Señales de tráfico (RD 465/2025)":(ee[e]||[]).find(n=>n.id===a)?.label||a}function Ze({readiness:e,licenseType:a}){const n=(ee[a]||[]).slice().sort((o,s)=>(o.level||1)-(s.level||1)),i=new Map((e.topicStats||[]).map(o=>[o.id,o]));for(const o of n){const s=i.get(o.id);if(!s||s.attempts===0)return{type:"topic",topicId:o.id,level:o.level||1,title:`Empieza por: ${o.shortLabel}`,reason:`Nivel ${o.level||1} aún sin explorar. ${o.shortDesc}`,cta:"Estudiar bloque"};if(s.accuracyPct<88)return{type:"topic",topicId:o.id,level:o.level||1,title:`Refuerza: ${o.shortLabel} (${s.accuracyPct}%)`,reason:`Sube este bloque de Nivel ${o.level||1} hasta el 88% antes de avanzar.`,cta:"Repasar bloque"}}return{type:"official",level:4,title:"¡Listo para simular examen oficial!",reason:`Todos tus bloques superan el 88%. Encadena ${e.streakTarget} simulacros ciegos.`,cta:"Hacer simulacro"}}const q={coveragePct:95,officialStreak:10,trapAccuracyPct:95,minTopicAccuracyPct:88},Je="apruebapp_db",Ye=1,pe={banks:new Map,question_stats:new Map,exam_history:new Map,meta:new Map};let oe=null;function Xe(){return typeof indexedDB<"u"&&indexedDB!==null}function me(){return Xe()?oe||(oe=new Promise(e=>{try{const a=indexedDB.open(Je,Ye);a.onupgradeneeded=()=>{const t=a.result;t.objectStoreNames.contains("banks")||t.createObjectStore("banks",{keyPath:"licenseType"}),t.objectStoreNames.contains("question_stats")||t.createObjectStore("question_stats",{keyPath:"question_id"}),t.objectStoreNames.contains("exam_history")||t.createObjectStore("exam_history",{keyPath:"examId"}),t.objectStoreNames.contains("meta")||t.createObjectStore("meta",{keyPath:"key"})},a.onsuccess=()=>e(a.result),a.onerror=()=>e(null)}catch{e(null)}}),oe):Promise.resolve(null)}async function K(e,a){const t=await me();return t?new Promise(n=>{const o=t.transaction(e,"readonly").objectStore(e).get(a);o.onsuccess=()=>n(o.result??null),o.onerror=()=>n(null)}):pe[e].get(a)??null}async function re(e){const a=await me();return a?new Promise(t=>{const i=a.transaction(e,"readonly").objectStore(e).getAll();i.onsuccess=()=>t(i.result??[]),i.onerror=()=>t([])}):Array.from(pe[e].values())}async function O(e,a){const t=await me();if(!t){const n=e==="banks"?"licenseType":e==="question_stats"?"question_id":e==="exam_history"?"examId":"key";pe[e].set(a[n],a);return}return new Promise((n,i)=>{const o=t.transaction(e,"readwrite");o.objectStore(e).put(a),o.oncomplete=()=>n(),o.onerror=()=>i(o.error)})}async function le(e){const a=await me();if(!a){pe[e].clear();return}return new Promise((t,n)=>{const i=a.transaction(e,"readwrite");i.objectStore(e).clear(),i.oncomplete=()=>t(),i.onerror=()=>n(i.error)})}function $e(e="0.0.0",a="0.0.0"){const t=String(e).split(".").map(o=>parseInt(o,10)||0),n=String(a).split(".").map(o=>parseInt(o,10)||0),i=Math.max(t.length,n.length);for(let o=0;o<i;o++){const s=t[o]||0,l=n[o]||0;if(s!==l)return s-l}return 0}async function ea(e=fetch){let a=null;try{const l=await e("./data/manifest.json",{cache:"no-cache"});l.ok&&(a=await l.json())}catch{}const n=(await K("meta","manifest"))?.value||null,i=!n||a&&$e(a.schema_version,n.schema_version)>0,o={};for(const l of X){let p=await K("banks",l);if(!p||i)try{const d=await e(`./data/${z[l].file}`,{cache:"no-cache"});if(d.ok){const r=await d.json(),m=a?.assets?.[l]?.sha256||"";p={licenseType:l,questions:r,sha256:m,schema_version:a?.schema_version||J,updatedAt:new Date().toISOString()},await O("banks",p)}}catch{}o[l]=p?.questions||[]}a&&i&&await O("meta",{key:"manifest",value:a});const s=(await K("meta","manifest"))?.value||a||{schema_version:J,assets:{}};return{banks:o,manifest:s}}async function aa(e,a,t,n){await O("banks",{licenseType:e,questions:a,sha256:t,schema_version:n,updatedAt:new Date().toISOString()})}async function ta(e){await O("meta",{key:"manifest",value:e})}async function we(){return(await K("meta","manifest"))?.value||null}async function Ne(){const e=await re("question_stats"),a={};for(const t of e)a[t.question_id]=t;return a}async function sa(e){for(const a of e)await O("question_stats",a)}async function je(){return(await re("exam_history")).sort((a,t)=>(t.finishedAt||"").localeCompare(a.finishedAt||""))}async function oa(e){await O("exam_history",e)}async function ce(e,a=null){const t=await K("meta",e);return t?t.value:a}async function Se(e,a){await O("meta",{key:e,value:a})}async function ia(){await le("question_stats"),await le("exam_history"),await O("meta",{key:"study_streak",value:{count:0,lastDay:null}})}async function na(){const[e,a,t,n]=await Promise.all([re("question_stats"),re("exam_history"),we(),ce("study_streak",{count:0,lastDay:null})]);return{app:"ApruebApp",exported_at:new Date().toISOString(),schema_version:t?.schema_version||J,study_streak:n,question_stats:e,exam_history:a}}async function ra(e){if(!e||e.app!=="ApruebApp"||!Array.isArray(e.question_stats))throw new Error("El archivo no tiene un formato válido de respaldo de ApruebApp.");await le("question_stats"),await le("exam_history");for(const a of e.question_stats)a&&a.question_id&&await O("question_stats",a);if(Array.isArray(e.exam_history))for(const a of e.exam_history)a&&a.examId&&await O("exam_history",a);e.study_streak&&await Se("study_streak",e.study_streak)}function la(e,a){const t=e||{count:0,lastDay:null};if(t.lastDay===a)return t;if(t.lastDay){const n=new Date(`${t.lastDay}T00:00:00Z`),i=new Date(`${a}T00:00:00Z`);if(Math.round((i-n)/864e5)===1)return{count:t.count+1,lastDay:a}}return{count:1,lastDay:a}}const Te=[1,3,7,14];function W(e=new Date){const a=e.getUTCFullYear(),t=String(e.getUTCMonth()+1).padStart(2,"0"),n=String(e.getUTCDate()).padStart(2,"0");return`${a}-${t}-${n}`}function ca(e,a){const t=new Date(e.getTime());return t.setUTCDate(t.getUTCDate()+a),W(t)}function da(e,a,t,n=new Date){const i=e||{attempts:0,correct_count:0,wrong_count:0,correct_streak:0,next_review_date:W(n)},o=i.attempts+1,s=(i.correct_count||0)+(t?1:0),l=(i.wrong_count||0)+(t?0:1);let p,d,r;if(t){p=i.correct_streak+1;const m=Math.min(p-1,Te.length-1);d=ca(n,Te[m]),r=p>=3}else p=0,d=W(n),r=!1;return{question_id:a,attempts:o,correct_count:s,wrong_count:l,correct_streak:p,next_review_date:d,mastered:r,last_result:t?"correct":"wrong",last_answered_at:n.toISOString()}}function Ae(e,a,t=new Date){const n=W(t);return e.filter(i=>{const o=a[i.id];return!o||o.attempts===0||o.mastered?!1:o.last_result==="wrong"?!0:!!(o.next_review_date&&o.next_review_date<=n)}).sort((i,o)=>{const s=a[i.id],l=a[o.id];return s.last_result!==l.last_result?s.last_result==="wrong"?-1:1:(s.next_review_date||"").localeCompare(l.next_review_date||"")})}function _(e,a=Math.random){const t=e.slice();for(let n=t.length-1;n>0;n--){const i=Math.floor(a()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function ua(e,a){const t=e.options.map(s=>s.key),n=_(e.options,a);let i=e.correct_key;const o=n.map((s,l)=>{const p=t[l];return s.key===e.correct_key&&(i=p),{key:p,text:s.text,originalKey:s.key}});return{...e,options:o,correct_key:i}}function _e(e,a,t,{minTraps:n=0}={},i){const o=new Map;for(const m of a)o.set(m.id,[]);for(const m of e)o.has(m.topic)||o.set(m.topic,[]),o.get(m.topic).push(m);for(const[m,g]of o.entries())o.set(m,_(g,i));const s=[],l=new Set,p=a.map(m=>({id:m.id,exact:(m.weight||1/a.length)*t}));let d=0;const r=p.map(m=>{const g=Math.floor(m.exact);return d+=g,{id:m.id,count:g,rem:m.exact-g}});r.sort((m,g)=>g.rem-m.rem);for(let m=0;d<t&&m<r.length;m++)r[m].count+=1,d+=1;for(const m of r){const g=o.get(m.id)||[];let h=0;for(const v of g){if(h>=m.count)break;l.has(v.id)||(s.push(v),l.add(v.id),h+=1)}}if(s.length<t){const m=_(e.filter(g=>!l.has(g.id)),i);for(const g of m){if(s.length>=t)break;s.push(g),l.add(g.id)}}if(n>0){let m=s.filter(g=>g.is_trap).length;if(m<n){const g=_(e.filter(h=>h.is_trap&&!l.has(h.id)),i);for(const h of g){if(m>=n)break;const v=s.findIndex(k=>!k.is_trap);if(v===-1)break;l.delete(s[v].id),s[v]=h,l.add(h.id),m+=1}}}return _(s,i)}function pa({questions:e,licenseType:a,mode:t="official",topic:n=null,count:i=null,statsMap:o={},rng:s=Math.random,now:l=new Date}){const p=z[a];if(!p)throw new Error(`Unknown licenseType: ${a}`);const d=ee[a]||[];let r=[],m=!1,g=0,h="",v=null;if(t==="official")if(m=!0,g=p.minutes,h=`Simulacro oficial ${p.shortName}`,v={scoringType:p.scoringType,maxErrors:p.maxErrors??null,safeMaxErrors:p.safeMaxErrors??null,minScore:p.minScore??null,safeMinScore:p.safeMinScore??null,penalty:p.penalty},a==="CAP"){const k=_(e.filter(w=>w.topic!=="cap_mercancias_especifico"),s).slice(0,75),x=_(e.filter(w=>w.topic==="cap_mercancias_especifico"),s).slice(0,25);r=_([...k,...x],s)}else a==="B"?r=_e(e,d,p.officialCount,{minTraps:Math.ceil(p.officialCount*.1)},s):r=_e(e,d,p.officialCount,{},s);else if(t==="cap_express"){m=!0,g=p.expressMinutes,h="Simulacro exprés CAP (25 preg.)",v={scoringType:"points",minScore:p.expressMinScore,safeMinScore:16.5,penalty:p.penalty};const k=_(e.filter(w=>w.topic!=="cap_mercancias_especifico"),s).slice(0,19),x=_(e.filter(w=>w.topic==="cap_mercancias_especifico"),s).slice(0,6);r=_([...k,...x],s)}else if(t==="review"){const k=Ae(e,o,l),x=Math.min(i||30,k.length);r=k.slice(0,x),h=`Repaso de fallos · ${p.shortName}`}else if(t==="traps"){const k=e.filter(w=>w.is_trap),x=Math.min(i||20,k.length);r=_(k,s).slice(0,x),h=`Solo trampas · ${p.shortName}`}else if(t==="updates_2026"){const k=e.filter(w=>w.is_update_2026),x=Math.min(i||20,k.length);r=_(k,s).slice(0,x),h=`Novedades 2026 · ${p.shortName}`}else if(t==="topic"||t==="study"&&n){const k=e.filter(A=>A.topic===n),x=i?Math.min(i,k.length):k.length;r=_(k,s).slice(0,x);const w=d.find(A=>A.id===n);h=`Estudio: ${w?w.shortLabel:n}`}else{const k=Math.min(i||10,e.length);r=_(e,s).slice(0,k),h=`Test rápido (${k} preg.) · ${p.shortName}`}return{id:`${a}-${t}-${l.getTime()}`,licenseType:a,mode:t,topic:n,title:h,blind:m,durationSeconds:g*60,createdAt:l.toISOString(),officialRule:v,questions:r.map(k=>ua(k,s))}}function ma({exam:e,answers:a,elapsedSeconds:t=0}){const n=z[e.licenseType],i=e.officialRule||{scoringType:n.scoringType,maxErrors:Math.max(1,Math.floor(e.questions.length*.1)),safeMaxErrors:Math.max(0,Math.floor(e.questions.length*.06)),minScore:e.questions.length*.5,safeMinScore:e.questions.length*.65,penalty:n.penalty};let o=0,s=0,l=0;const p={},d=[];for(const x of e.questions){const w=a[x.id]??null,A=w!=null&&w!=="",b=A&&w===x.correct_key;A?b?o+=1:s+=1:l+=1,p[x.topic]||(p[x.topic]={total:0,correct:0,wrong:0,unanswered:0}),p[x.topic].total+=1,A?b?p[x.topic].correct+=1:p[x.topic].wrong+=1:p[x.topic].unanswered+=1,d.push({questionId:x.id,topic:x.topic,selectedKey:w,correctKey:x.correct_key,isCorrect:b,isAnswered:A})}const r=e.questions.length,m=s+l;let g=o,h=!1,v=!1,k=r>0?Math.round(o/r*100):0;return i.scoringType==="points"?(g=Number((o-s*(i.penalty??.5)).toFixed(2)),h=g>=i.minScore,v=g>=(i.safeMinScore??i.minScore)):(h=m<=i.maxErrors,v=m<=(i.safeMaxErrors??i.maxErrors)),{examId:e.id,licenseType:e.licenseType,mode:e.mode,title:e.title,blind:e.blind,total:r,correct:o,wrong:s,unanswered:l,errors:m,score:g,scoringType:i.scoringType,maxErrors:i.maxErrors??null,minScore:i.minScore??null,passed:h,passedSafeMargin:v,accuracyPct:k,elapsedSeconds:t,byTopic:p,details:d,finishedAt:new Date().toISOString()}}const ga={peligro:"Triángulo rojo = peligro próximo (precaución y moderar velocidad).",prioridad:"Forma única (octógono/triángulo invertido) = regla de prioridad.",prohibicion:"Círculo con borde rojo = prohibición de entrada, maniobra o acción.",restriccion:"Círculo rojo con cifra/flecha = restricción de paso (peso, ancho, alto, largo).",obligacion:"Círculo azul = obligación de sentido, usuario o equipamiento.",fin_prohibicion:"Círculo blanco tachado en negro = fin de prohibición o restricción.",indicacion:"Cuadrado/rectángulo azul o blanco = información e indicación útil.",paneles:"Panel complementario = precisa distancia, extensión o tipo de usuario.",obras:"Fondo amarillo = señalización provisional de obras (prevalece sobre la fija)."};function fa({signs:e=[],category:a="all",only2025:t=!1,count:n=15,rng:i=Math.random,now:o=new Date}){let s=e.slice();a&&a!=="all"&&(s=s.filter(r=>r.categoria===a)),t&&(s=s.filter(r=>r.es_nueva_2025));const p=_(s,i).slice(0,Math.min(n,s.length)).map(r=>{const m=e.filter(b=>b.categoria===r.categoria&&b.codigo!==r.codigo&&b.nombre!==r.nombre),g=e.filter(b=>b.categoria!==r.categoria&&b.nombre!==r.nombre),h=[],v=new Set([r.nombre.toLowerCase()]);for(const b of[..._(m,i),..._(g,i)]){if(h.length>=2)break;const f=b.nombre.toLowerCase();v.has(f)||(v.add(f),h.push(b))}const k=_([{text:r.nombre,correct:!0},...h.map(b=>({text:b.nombre,correct:!1}))],i),x=["A","B","C"];let w="A";const A=k.map((b,f)=>(b.correct&&(w=x[f]),{key:x[f],text:b.text}));return{id:`SIGN-${r.codigo}`,license_type:"B",topic:"senales_visuales",is_trap:!1,is_update_2026:!!r.es_nueva_2025,sign_code:r.codigo,sign_svg:r.imagen,law_ref:r.es_nueva_2025?"RD 465/2025 (BOE-A-2025-12199) · Catálogo vigente":"RGCir (RD 1428/2003) · Catálogo de señales",question_text:"¿Qué indica esta señal de tráfico?",options:A,correct_key:w,explanation:`${r.codigo} — ${r.nombre}. ${r.descripcion}`,mnemonic_trick:ga[r.categoria]||"Observa forma y color antes de leer el pictograma."}}),d=t?"Test visual: Señales nuevas 2025":a&&a!=="all"?`Test visual: ${a}`:"Test visual de señales (RD 465/2025)";return{id:`SIGNS-${a}-${o.getTime()}`,licenseType:"B",mode:"signs",topic:"senales_visuales",title:d,blind:!1,skipGlobalStats:!0,durationSeconds:0,createdAt:o.toISOString(),officialRule:{scoringType:"errors",maxErrors:Math.max(1,Math.floor(p.length*.15)),safeMaxErrors:Math.max(0,Math.floor(p.length*.1)),penalty:0},questions:p}}const ha=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function B(e,a){return e>>>a|e<<32-a}function va(e){const a=e.length,t=a*8,n=Math.ceil((a+9)/64)*64,i=new Uint8Array(n);i.set(e),i[a]=128;const o=new DataView(i.buffer);o.setUint32(n-8,Math.floor(t/4294967296),!1),o.setUint32(n-4,t>>>0,!1);let s=1779033703,l=3144134277,p=1013904242,d=2773480762,r=1359893119,m=2600822924,g=528734635,h=1541459225;const v=new Uint32Array(64);for(let k=0;k<n;k+=64){for(let y=0;y<16;y++)v[y]=o.getUint32(k+y*4,!1);for(let y=16;y<64;y++){const C=B(v[y-15],7)^B(v[y-15],18)^v[y-15]>>>3,L=B(v[y-2],17)^B(v[y-2],19)^v[y-2]>>>10;v[y]=v[y-16]+C+v[y-7]+L>>>0}let x=s,w=l,A=p,b=d,f=r,S=m,D=g,P=h;for(let y=0;y<64;y++){const C=B(f,6)^B(f,11)^B(f,25),L=f&S^~f&D,V=P+C+L+ha[y]+v[y]>>>0,ae=B(x,2)^B(x,13)^B(x,22),te=x&w^x&A^w&A,he=ae+te>>>0;P=D,D=S,S=f,f=b+V>>>0,b=A,A=w,w=x,x=V+he>>>0}s=s+x>>>0,l=l+w>>>0,p=p+A>>>0,d=d+b>>>0,r=r+f>>>0,m=m+S>>>0,g=g+D>>>0,h=h+P>>>0}return[s,l,p,d,r,m,g,h].map(k=>k.toString(16).padStart(8,"0")).join("")}async function ba(e){const a=typeof e=="string"?new TextEncoder().encode(e):e;if(globalThis.crypto?.subtle?.digest){const t=await globalThis.crypto.subtle.digest("SHA-256",a);return Array.from(new Uint8Array(t)).map(n=>n.toString(16).padStart(2,"0")).join("")}return va(a)}async function ya({fetchFn:e=fetch,onProgress:a=null,currentAppVersion:t=xe}={}){const n=f=>{typeof a=="function"&&a(f)};if(typeof navigator<"u"&&navigator.onLine===!1)return{status:"offline",message:"Sin conexión a internet. Sigues trabajando con el banco guardado en tu dispositivo.",updated:[]};n("Consultando la última versión en GitHub Releases…");let i;try{i=await e(We,{headers:{Accept:"application/vnd.github+json"},cache:"no-cache"})}catch{return{status:"error",message:"No se pudo conectar con GitHub. Comprueba tu conexión e inténtalo más tarde.",updated:[]}}if(i.status===404)return{status:"no_release",message:"Aún no hay una release publicada en GitHub. Ya dispones del banco integrado en la app.",updated:[]};if(!i.ok)return{status:"error",message:`GitHub respondió con HTTP ${i.status}. Prueba de nuevo en unos minutos.`,updated:[]};const o=await i.json(),s=Array.isArray(o.assets)?o.assets:[],l=String(o.tag_name||"").replace(/^v/i,""),p=s.find(f=>f.name==="ApruebApp.apk")||s.find(f=>typeof f.name=="string"&&f.name.endsWith(".apk")),r=!!l&&$e(l,t)>0?{available:!0,version:l,tagName:o.tag_name,apkUrl:p?.browser_download_url||o.html_url||ne,releaseUrl:o.html_url||ne}:{available:!1,version:t},m=s.find(f=>f.name==="manifest.json");if(!m?.browser_download_url)return r.available?{status:"app_update_available",updated:[],appUpdate:r,message:`Nueva versión de ApruebApp disponible (v${r.version}). Descarga la APK para actualizar.`}:{status:"no_manifest",message:`La release ${o.tag_name||""} no incluye manifest.json de datos.`,updated:[],appUpdate:r};n("Descargando manifest.json remoto…");const g=await e(m.browser_download_url,{cache:"no-cache"});if(!g.ok)return{status:"error",message:"No se pudo descargar el manifest.json de la release.",updated:[],appUpdate:r};const h=await g.json(),v=await we()||{schema_version:"0.0.0",assets:{}},k=$e(h.schema_version,v.schema_version),x=X.filter(f=>{const S=h.assets?.[f],D=v.assets?.[f];return S&&S.sha256&&(!D||S.sha256!==D.sha256)});if(k<=0&&x.length===0)return r.available?{status:"app_update_available",schema_version:v.schema_version,updated:[],appUpdate:r,message:`Nueva versión de ApruebApp disponible (v${r.version}). Descarga la APK para actualizar.`}:{status:"up_to_date",schema_version:v.schema_version,message:`Ya tienes el banco más reciente (v${v.schema_version}).`,updated:[],appUpdate:r};const w=[],A={};for(const f of x){const S=h.assets[f],D=s.find(V=>V.name===S.file);if(!D?.browser_download_url)return{status:"error",message:`Falta el archivo ${S.file} en la release ${o.tag_name||""}.`,updated:[],appUpdate:r};n(`Descargando y verificando ${S.file}…`);const P=await e(D.browser_download_url,{cache:"no-cache"});if(!P.ok)return{status:"error",message:`Error al descargar ${S.file} (HTTP ${P.status}).`,updated:[],appUpdate:r};const y=await P.text();if(await ba(y)!==S.sha256)return{status:"checksum_error",message:`Integridad SHA-256 inválida en ${S.file}. Actualización cancelada sin modificar tu banco.`,updated:[],appUpdate:r};const L=JSON.parse(y);if(!Array.isArray(L)||L.length===0)return{status:"error",message:`El archivo ${S.file} no contiene un array válido de preguntas.`,updated:[],appUpdate:r};await aa(f,L,S.sha256,h.schema_version),A[f]=L,w.push(f)}await ta(h);const b=w.length?`Banco actualizado a v${h.schema_version} (${w.join(", ")}) conservando tu progreso.`:`Versión de datos actualizada a v${h.schema_version}.`;return{status:"updated",schema_version:h.schema_version,updated:w,downloadedBanks:A,appUpdate:r,message:r.available?`${b} También hay una nueva APK (v${r.version}).`:b}}const $=(e,a=20,t=1.9)=>`<svg width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,M={home:$('<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/>'),book:$('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),chart:$('<path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-8"/>'),settings:$('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),sun:$('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',16,2),moon:$('<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',16,2),lamp:$('<path d="M12 3a6 6 0 0 0-4 10.5V16a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.5A6 6 0 0 0 12 3z"/><path d="M10 21h4"/>',16,2),clock:$('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',18,2),repeat:$('<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',18,2),alert:$('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',18,2),spark:$('<path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/>',18,2),flag:$('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',16,2),back:$('<path d="M15 18l-6-6 6-6"/>',18,2),check:$('<polyline points="20 6 9 17 4 12"/>',16,2.4),close:$('<path d="M18 6L6 18M6 6l12 12"/>',18,2.1),bolt:$('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',18,2),search:$('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',16,2),info:$('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',17,2),arrowRight:$('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',17,2),car:$('<path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><path d="M3 12h18"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',18,1.9),truck:$('<rect x="2" y="6" width="13" height="11" rx="1.5"/><path d="M15 9h4l3 4v4h-7V9z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="18" cy="17.5" r="1.8"/>',18,1.9),trailer:$('<rect x="1.5" y="6.5" width="11.5" height="9" rx="1"/><path d="M15 10h4.5l2.5 3.5V16H15v-6z"/><path d="M13 14h2"/><circle cx="5" cy="17.5" r="1.6"/><circle cx="10.2" cy="17.5" r="1.6"/><circle cx="19" cy="17.5" r="1.6"/>',18,1.8),bus:$('<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/><path d="M6 18v3M18 18v3"/>',18,1.9),bike:$('<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h4l4 7"/><path d="M10 9l2 7"/>',18,1.9),moto:$('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h6l2-6.5h-4l-1.5 3H8.5"/><path d="M15 7h3l2 3"/>',18,1.9),scooter:$('<circle cx="6" cy="17.5" r="2.2"/><circle cx="18" cy="17.5" r="2.2"/><path d="M8.2 17.5h7.6l-1.8-11h-2.5"/>',18,1.9),pedestrian:$('<circle cx="12" cy="4.5" r="1.8"/><path d="M12 7v5l-3 5M12 12l3 5M9 10l3-1 3 1"/>',18,1.9),speed:$('<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/><path d="M12 5v2M5.6 9l1.4 1M18.4 9l-1.4 1"/>',18,1.9),sign:$('<polygon points="12 2 22 19 2 19"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="16" x2="12.01" y2="16"/>',18,1.9),trafficLight:$('<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="17" r="1.6"/>',18,1.9),road:$('<path d="M6 21L9 3h6l3 18"/><path d="M12 7v3M12 14v3"/>',18,1.9),shield:$('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',18,1.9),graduation:$('<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',18,1.9),bulb:$('<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z"/>',18,1.9),star:$('<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',18,1.9),wrench:$('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2 1.5-3.5z"/>',18,1.9),leaf:$('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.8-5.4 5-6"/>',18,1.9),doc:$('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',18,1.9),heart:$('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',18,1.9),box:$('<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>',18,1.9),link:$('<path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.5-1.5"/>',18,1.9),radar:$('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12l6-6"/>',18,1.9),building:$('<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/>',18,1.9),headlight:$('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M15 8h6M15 12h6M15 16h6"/>',18,1.9),disc:$('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v3M21 12h-3"/>',18,1.9),phone:$('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',18,1.9),drop:$('<path d="M12 2.7l5.6 5.6a8 8 0 1 1-11.2 0L12 2.7z"/>',18,1.9)};function I(e,a=M.info){return M[e]||a}const xa="apruebapp_theme",ka="apruebapp_font_scale",Pe={light:"#F7F6F2",dark:"#0E141B",night:"#0C0A08"};function Me(){const e=document.documentElement.getAttribute("data-theme");return e==="light"||e==="dark"||e==="night"?e:"light"}function Be(e){const a=e==="dark"||e==="night"?e:"light";document.documentElement.setAttribute("data-theme",a);try{localStorage.setItem(xa,a)}catch{}const t=document.getElementById("meta-theme-color");t&&t.setAttribute("content",Pe[a]);try{window.ApruebAppAndroid&&typeof window.ApruebAppAndroid.setTheme=="function"&&window.ApruebAppAndroid.setTheme(a,Pe[a])}catch{}}function $a(){return document.documentElement.getAttribute("data-font-scale")==="large"?"large":"normal"}function wa(e){e==="large"?document.documentElement.setAttribute("data-font-scale","large"):document.documentElement.removeAttribute("data-font-scale");try{localStorage.setItem(ka,e==="large"?"large":"normal")}catch{}}function Sa(){Be(Me())}function u(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ge(e){const a=Math.max(0,Math.floor(e)),t=Math.floor(a/3600),n=Math.floor(a%3600/60),i=a%60;return t>0?`${t}:${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`:`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Aa(e){if(!e)return"—";try{return new Date(e).toLocaleDateString("es-ES",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}catch{return e}}let Re=null;function N(e){let a=document.getElementById("toast-container");a||(a=document.createElement("div"),a.id="toast-container",a.className="toast-container",a.setAttribute("aria-live","polite"),document.body.appendChild(a)),a.innerHTML=`<div class="toast">${u(e)}</div>`,clearTimeout(Re),Re=setTimeout(()=>{a&&(a.innerHTML="")},3200)}const Ee=[{term:"DGT",fullName:"Dirección General de Tráfico",category:"Normativa",icon:"shield",shortDef:"Organismo público español dependiente del Ministerio del Interior que regula el tráfico, expide permisos y realiza los exámenes teóricos y prácticos.",example:"ApruebApp es independiente y no pertenece a la DGT."},{term:"BOE",fullName:"Boletín Oficial del Estado",category:"Normativa",icon:"doc",shortDef:"Diario oficial de España donde se publican las leyes y reales decretos para que entren en vigor legalmente.",example:"El RD 518/2026 se publicó con referencia BOE-A-2026-13889."},{term:"DOUE",fullName:"Diario Oficial de la Unión Europea",category:"Normativa",icon:"doc",shortDef:"Publicación oficial donde aparecen las directivas y reglamentos europeos comunes a todos los países miembros.",example:"La Directiva (UE) 2025/2205 se publicó en el DOUE el 5/11/2025."},{term:"RDL 6/2015",fullName:"Real Decreto Legislativo 6/2015",category:"Normativa",icon:"doc",shortDef:"Texto refundido de la Ley sobre Tráfico, Circulación de Vehículos a Motor y Seguridad Vial. Define infracciones, sanciones y el sistema de puntos.",example:"Su Anexo II enumera las infracciones que restan 3, 4 o 6 puntos."},{term:"RGCir",fullName:"Reglamento General de Circulación (RD 1428/2003)",category:"Normativa",icon:"road",shortDef:"Norma principal que desarrolla las reglas de conducción: velocidades, alumbrado, señales, prioridades, carga y maniobras.",example:"El Art. 15 RGCir regula cuánto puede sobresalir la carga."},{term:"RGCon",fullName:"Reglamento General de Conductores (RD 818/2009)",category:"Normativa",icon:"graduation",shortDef:"Reglamento que establece las clases de permisos (B, C, C+E…), edades mínimas, renovaciones y maniobras de examen.",example:"El Anexo V recoge las maniobras G, I, K y M."},{term:"RGVeh",fullName:"Reglamento General de Vehículos (RD 2822/1998)",category:"Normativa",icon:"car",shortDef:"Regula requisitos técnicos, masas máximas, dimensiones, matrículas y placas «V» obligatorias en los vehículos.",example:"El Anexo IX fija los 12 m máximos de un camión rígido."},{term:"RD 465/2025",fullName:"Real Decreto 465/2025 (Catálogo de Señales)",category:"Normativa",icon:"sign",shortDef:"Reforma oficial (BOE-A-2025-12199, vigente desde julio de 2025) que actualiza el catálogo de señales verticales, incorporando VMP, ZBE, P-24a (jabalíes) y pictogramas modernizados.",example:"Crea señales como R-118 (prohibido VMP) y P-22b (ciclistas)."},{term:"RD 518/2026",fullName:"Real Decreto 518/2026 (Usuarios Vulnerables)",category:"Normativa",icon:"alert",shortDef:"Reforma del RGCir en vigor desde el 1 de octubre de 2026 para proteger a peatones, ciclistas, motoristas y VMP.",example:"Introduce -20 km/h al adelantar ciclistas fuera de poblado y casco bici sin excepciones."},{term:"Permiso por puntos",fullName:"Sistema de crédito de puntos del carnet",category:"Conceptos base",icon:"star",shortDef:"En España cada conductor tiene un saldo de puntos (empieza con 8 si es novel; pasa a 12 tras 2 años sin multas con puntos y puede llegar a 15). Las infracciones graves o muy graves restan 2, 3, 4 o 6 puntos; si llegas a 0 pierdes temporalmente el permiso y debes hacer un curso y examen para recuperarlo.",example:"Usar el móvil sujetándolo con la mano resta 6 puntos de golpe."},{term:"MMA",fullName:"Masa Máxima Autorizada",category:"Vehículo y carga",icon:"truck",shortDef:"Peso máximo legal (vehículo vacío + carga + ocupantes) con el que se permite circular por la vía pública según la ficha técnica.",example:"Con el permiso B puedes conducir automóviles hasta 3.500 kg de MMA."},{term:"MMTA",fullName:"Masa Máxima Técnicamente Admisible",category:"Vehículo y carga",icon:"wrench",shortDef:"Peso máximo que la estructura del vehículo puede soportar por diseño del fabricante. La MMA nunca puede superar la MMTA.",example:"Un camión puede tener MMTA 19 t pero estar matriculado con MMA 18 t."},{term:"Tara",fullName:"Masa en vacío (Tara)",category:"Vehículo y carga",icon:"truck",shortDef:"Peso del vehículo listo para circular (líquidos, herramienta, repuesto) sin conductor ni carga (nota: la «masa en orden de marcha» suele sumar 75 kg de conductor).",example:"Carga útil = MMA − Tara."},{term:"Carga útil",fullName:"Capacidad de carga disponible",category:"Vehículo y carga",icon:"box",shortDef:"Peso máximo de mercancía/ocupantes que puedes transportar legalmente sin pasarte de la MMA.",example:"Si MMA = 18.000 kg y Tara = 7.000 kg, la carga útil es 11.000 kg."},{term:"Calzada",fullName:"Parte de la carretera destinada a vehículos",category:"Conceptos base",icon:"road",shortDef:"Zona de la vía asfaltada destinada a la circulación de vehículos. Puede dividirse en uno o varios carriles mediante marcas viales.",example:"No incluye ni las aceras ni el arcén."},{term:"Arcén",fullName:"Franja lateral contigua a la calzada",category:"Conceptos base",icon:"road",shortDef:"Franja longitudinal junto a la calzada reservada principalmente para emergencias y vehículos obligados a ir lentos (bicis, ciclomotores, PMR, especiales ≤3,5 t).",example:"No puedes aparcar ni adelantar por el arcén con un turismo."},{term:"Travesía",fullName:"Tramo de carretera que atraviesa un poblado",category:"Conceptos base",icon:"building",shortDef:"Parte de una carretera interurbana que cruza por dentro de una población con edificaciones consolidadas. Su límite genérico es siempre 50 km/h.",example:"Aunque tenga un solo carril por sentido, parte en 50 km/h (salvo señal distinta)."},{term:"Plataforma única",fullName:"Calle con acera y calzada al mismo nivel",category:"Conceptos base",icon:"pedestrian",shortDef:"Vía urbana sin bordillo que separe acera y calzada; su límite genérico de velocidad es 20 km/h.",example:"Frecuente en cascos históricos y calles residenciales."},{term:"VMP",fullName:"Vehículo de Movilidad Personal",category:"Vehículo y carga",icon:"scooter",shortDef:"Vehículo eléctrico de una o más ruedas con una sola plaza y velocidad por construcción entre 6 y 25 km/h (principalmente patinetes eléctricos).",example:"Desde oct-2026: edad mínima 15 años, casco, registro y chaleco de noche."},{term:"VAO",fullName:"Vehículo de Alta Ocupación",category:"Circulación",icon:"car",shortDef:"Carril especial reservado a vehículos con un número mínimo de ocupantes (normalmente 2+), motos, autobuses, etiqueta 0 y vehículos con señal V-15.",example:"Prohibido entrar con un turismo con remolque aunque vayan 4 personas."},{term:"PMR",fullName:"Persona con Movilidad Reducida",category:"Conceptos base",icon:"heart",shortDef:"Usuarios con discapacidad física o dificultad de desplazamiento que utilizan vehículos especiales o tarjetas de estacionamiento (señal V-15).",example:"Un vehículo con V-15 puede circular por el carril VAO con un solo ocupante."},{term:"ITV",fullName:"Inspección Técnica de Vehículos",category:"Documentación",icon:"wrench",shortDef:"Revisión periódica obligatoria en estación autorizada para comprobar frenos, luces, neumáticos, dirección y emisiones.",example:"Turismos: primera a los 4 años, luego cada 2 hasta los 10, después anual."},{term:"SOA",fullName:"Seguro Obligatorio de Automóviles",category:"Documentación",icon:"shield",shortDef:"Póliza mínima de responsabilidad civil que cubre los daños personales y materiales causados a terceros. No cubre los daños propios ni las lesiones del conductor culpable.",example:"Sin SOA vigente no se puede circular ni siquiera tener el coche parado en la calle."},{term:"FIVA",fullName:"Fichero Informativo de Vehículos Asegurados",category:"Documentación",icon:"doc",shortDef:"Base de datos oficial del Consorcio de Compensación de Seguros que permite a los agentes comprobar telemáticamente si un coche tiene seguro.",example:"Gracias a FIVA no es obligatorio llevar el recibo en papel dentro del coche."},{term:"ZBE",fullName:"Zona de Bajas Emisiones",category:"Documentación",icon:"leaf",shortDef:"Área urbana delimitada (señal R-120) donde los ayuntamientos restringen el acceso a vehículos más contaminantes según su etiqueta ambiental (0, ECO, C, B).",example:"Obligatoria en municipios españoles de más de 50.000 habitantes."},{term:"SRI",fullName:"Sistema de Retención Infantil",category:"Seguridad",icon:"heart",shortDef:"Silla o elevador homologado adaptado a la altura/peso del menor. Obligatorio hasta 135 cm de estatura (recomendado hasta 150 cm).",example:"A contramarcha en asiento delantero exige desactivar el airbag frontal."},{term:"V-16",fullName:"Señal luminosa de peligro (baliza conectada)",category:"Señales V",icon:"alert",shortDef:"Luz amarilla giratoria conectada a la plataforma DGT 3.0 que se coloca en el techo sin bajar del coche. Desde el 01/01/2026 sustituye definitivamente a los triángulos.",example:"Guárdala siempre en la guantera para alcanzarla desde el asiento."},{term:"V-19",fullName:"Distintivo de inspección ITV favorable",category:"Señales V",icon:"doc",shortDef:"Pegatina de color que acredita haber superado la ITV y su mes/año de caducidad.",example:"Se pega en la esquina superior derecha interior del parabrisas."},{term:"V-20",fullName:"Panel para cargas que sobresalen",category:"Señales V",icon:"sign",shortDef:"Placa cuadrada con franjas rojas y blancas diagonales que señaliza cargas sobresalientes por la parte trasera.",example:"Si la carga ocupa todo el ancho, se ponen dos paneles formando una «V» invertida."},{term:"V-6",fullName:"Placa de vehículo largo",category:"Señales V",icon:"trailer",shortDef:"Placa amarilla reflectante con borde rojo que avisa de que el vehículo o conjunto supera los 12 metros de longitud.",example:"Obligatoria en tráilers (16,50 m) y trenes de carretera (18,75 m)."},{term:"V-13",fullName:"Placa de conductor novel («L»)",category:"Señales V",icon:"graduation",shortDef:"Placa verde con la letra «L» blanca que deben llevar los conductores durante su primer año tras sacar su primer permiso.",example:"Se coloca en la luna trasera izquierda; el límite 0,15 de alcohol dura 2 años."},{term:"B96",fullName:"Autorización B-96 (remolque hasta 4.250 kg)",category:"Permisos",icon:"car",shortDef:"Ampliación del permiso B (solo prueba práctica de pista y circulación) para conjuntos entre 3.501 kg y 4.250 kg de MMA.",example:"Para caravanas o remolques pesados que pasen de 3.500 kg pero no de 4.250 kg."},{term:"miDGT",fullName:"Aplicación móvil oficial de la DGT",category:"Documentación",icon:"phone",shortDef:"App oficial donde llevar el permiso de conducir y documentación del vehículo en formato digital. Solo es válida dentro de España.",example:"Para viajar a otros países de la UE necesitarás el carnet físico hasta implantarse la Cartera Digital Europea."},{term:"ADAS",fullName:"Advanced Driver Assistance Systems",category:"Seguridad y ADAS",icon:"radar",shortDef:"Sistemas avanzados de asistencia a la conducción obligatorios progresivamente en vehículos nuevos en la UE. Unos solo avisan y otros intervienen.",example:"LDW solo avisa de salida de carril; LKA corrige suavemente el volante."},{term:"ABS",fullName:"Anti-lock Braking System",category:"Seguridad y ADAS",icon:"disc",shortDef:"Sistema antibloqueo de frenos que evita que las ruedas patinen fijas en una frenada fuerte, permitiéndote seguir girando el volante.",example:"Con ABS pisa a fondo y no sueltes aunque vibre el pedal."},{term:"ASR",fullName:"Anti-Slip Regulation (Control de tracción)",category:"Seguridad y ADAS",icon:"disc",shortDef:"Evita que las ruedas motrices patinen en vacío al acelerar sobre firme mojado, nieve o grava (también llamado TCS).",example:"Complementa al ABS al arrancar o acelerar."},{term:"ESP",fullName:"Electronic Stability Program (ESC)",category:"Seguridad y ADAS",icon:"shield",shortDef:"Control electrónico de estabilidad: frena ruedas de forma independiente para evitar derrapes o salidas de curva.",example:"Muy eficaz ante volantazos imprevistos."},{term:"EBS",fullName:"Electronic Braking System",category:"Profesional C/C+E/CAP",icon:"truck",shortDef:"Sistema de frenado electrónico en camiones y tráilers que transmite la señal por cable más rápido que el aire, sincronizando tractora y remolque.",example:"Acorta la distancia de frenada y reduce el riesgo de efecto tijera."},{term:"RSP",fullName:"Roll Stability Program",category:"Profesional C/C+E/CAP",icon:"trailer",shortDef:"Control antivuelco específico de semirremolques que detecta inclinación lateral excesiva en curva y frena selectivamente.",example:"Imprescindible en cisternas y cargas altas."},{term:"LDW",fullName:"Lane Departure Warning",category:"Seguridad y ADAS",icon:"radar",shortDef:"Alerta de salida involuntaria de carril: SOLO avisa (pitido, luz o vibración) si pisas una línea sin intermitente.",example:"La «W» de Warning significa aviso."},{term:"LKA",fullName:"Lane Keeping Assist",category:"Seguridad y ADAS",icon:"radar",shortDef:"Asistente de mantenimiento de carril: INTERVIENE corrigiendo suavemente la dirección para mantener el coche dentro del carril.",example:"La «A» de Assist significa ayuda activa."},{term:"BSM",fullName:"Blind Spot Monitor",category:"Seguridad y ADAS",icon:"radar",shortDef:"Detector de ángulo muerto: SOLO avisa (testigo en espejo o sonido) cuando hay otro vehículo en el punto ciego lateral.",example:"No actúa sobre el volante."},{term:"AEB",fullName:"Autonomous Emergency Braking",category:"Seguridad y ADAS",icon:"alert",shortDef:"Frenada autónoma de emergencia: alerta de colisión inminente y FRENA por sí solo si el conductor no reacciona.",example:"La «B» es de Brake (freno)."},{term:"ISA",fullName:"Intelligent Speed Assistance",category:"Seguridad y ADAS",icon:"speed",shortDef:"Asistente inteligente de velocidad que lee señales/GPS y avisa o ayuda a no sobrepasar el límite de la vía.",example:"El conductor puede superarlo voluntariamente pisando firme el acelerador."},{term:"DDR",fullName:"Driver Drowsiness Recognition",category:"Seguridad y ADAS",icon:"clock",shortDef:"Detector de fatiga y somnolencia que analiza correcciones de volante o parpadeo y recomienda parar a descansar.",example:"Suele ir acompañado de ADDW (detector de distracciones)."},{term:"ADDW",fullName:"Advanced Driver Distraction Warning",category:"Seguridad y ADAS",icon:"alert",shortDef:"Sistema que avisa cuando la mirada del conductor se aparta demasiado tiempo de la carretera.",example:"Complementa al DDR en vehículos de nueva homologación."},{term:"RCTA",fullName:"Rear Cross Traffic Alert",category:"Seguridad y ADAS",icon:"radar",shortDef:"Alerta de tráfico cruzado trasero al salir marcha atrás de un aparcamiento (habitualmente hasta unos 15 km/h).",example:"Algunos modelos añaden frenada automática."},{term:"TPMS",fullName:"Tyre Pressure Monitoring System",category:"Seguridad y ADAS",icon:"disc",shortDef:"Monitor continuo de la presión de inflado de cada neumático; enciende un testigo en el cuadro si baja la presión.",example:"Ahorra carburante y previene reventones."},{term:"EDR",fullName:"Event Data Recorder",category:"Seguridad y ADAS",icon:"doc",shortDef:"«Caja negra» que registra de forma anónima datos técnicos (velocidad, frenada, cinturón, airbag) segundos antes y después de un choque.",example:"Sirve para investigar accidentes."},{term:"ESS",fullName:"Emergency Stop Signal",category:"Seguridad y ADAS",icon:"headlight",shortDef:"Señal de frenada de emergencia que hace parpadear rápido las luces de freno ante una deceleración brusca.",example:"Reduce colisiones por alcance."},{term:"PAS",fullName:"Proteger · Avisar · Socorrer",category:"Seguridad",icon:"heart",shortDef:"Orden obligatorio de actuación ante un accidente de tráfico: 1.º Proteger la zona, 2.º Avisar al 112 y 3.º Socorrer sin mover a los heridos.",example:"Nunca quites el casco a un motorista salvo riesgo vital inminente."},{term:"CAP",fullName:"Certificado de Aptitud Profesional",category:"Profesional C/C+E/CAP",icon:"graduation",shortDef:"Acreditación obligatoria para trabajar profesionalmente conduciendo camiones o autobuses. Inicial: 140 h (acelerado) o 280 h (ordinario) + examen. Renovación: 35 h cada 5 años sin examen.",example:"Se refleja en el carnet o tarjeta con el código 95."},{term:"Código 95",fullName:"Código armonizado UE del CAP",category:"Profesional C/C+E/CAP",icon:"doc",shortDef:"Número impreso junto a la categoría C/C+E/D (o en la tarjeta CAP) que confirma que el conductor tiene su formación CAP al día y su fecha de caducidad.",example:"Sin código 95 vigente no puedes conducir comercialmente."},{term:"ADR",fullName:"Acuerdo sobre Mercancías Peligrosas por Carretera",category:"Profesional C/C+E/CAP",icon:"alert",shortDef:"Normativa internacional que regula el transporte seguro de materias inflamables, tóxicas, corrosivas o explosivas (paneles naranjas y reducción de −10 km/h).",example:"En el panel naranja, una «X» delante significa prohibido apagar con agua."},{term:"ATP",fullName:"Acuerdo sobre Transportes de Mercancías Perecederas",category:"Profesional C/C+E/CAP",icon:"truck",shortDef:"Norma que regula vehículos isotermos, refrigerantes y frigoríficos que mantienen la cadena de frío en alimentos.",example:"FRC identifica un frigorífico reforzado de clase C (hasta −20 °C)."},{term:"CMR",fullName:"Convenio / Carta de porte internacional",category:"Profesional C/C+E/CAP",icon:"doc",shortDef:"Documento contractual que ampara el transporte internacional de mercancías por carretera (suele expedirse en 3 copias originales).",example:"Si la carga llega dañada, deben anotarse reservas por escrito en el CMR."},{term:"TIR",fullName:"Transports Internationaux Routiers",category:"Profesional C/C+E/CAP",icon:"link",shortDef:"Sistema aduanero de precintado que permite cruzar países en tránsito sin abrir la carga ni pagar aranceles en cada frontera intermedia.",example:"Habitual en rutas hacia o desde países fuera de la Unión Europea."},{term:"NOx",fullName:"Óxidos de nitrógeno",category:"Profesional C/C+E/CAP",icon:"leaf",shortDef:"Gases contaminantes generados en la combustión diésel a alta temperatura. Los sistemas EGR y SCR (con AdBlue) los reducen drásticamente.",example:"El AdBlue (urea al 32,5%) nunca se mezcla en el depósito de gasoil."},{term:"DPF",fullName:"Diesel Particulate Filter (Filtro de partículas)",category:"Profesional C/C+E/CAP",icon:"leaf",shortDef:"Filtro en el escape que atrapa hollín y partículas sólidas de la combustión diésel (también llamado FAP).",example:"Regenera quemando el hollín acumulado a alta temperatura."},{term:"SCR",fullName:"Selective Catalytic Reduction",category:"Profesional C/C+E/CAP",icon:"leaf",shortDef:"Catalizador que inyecta AdBlue en los gases de escape para convertir los óxidos de nitrógeno (NOx) en nitrógeno y vapor de agua.",example:"Obligatorio en la mayoría de camiones Euro VI."}],Ie=new Map(Ee.map(e=>[e.term.toUpperCase(),e])),Ma=Ee.slice().sort((e,a)=>a.term.length-e.term.length).map(e=>e.term),Ea=Ma.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),Da=new RegExp(`(?<![\\p{L}\\p{N}_/-])(${Ea})(?![\\p{L}\\p{N}_/-])`,"gu");function Ca(e){return e&&Ie.get(String(e).toUpperCase())||null}function de(e){return String(e??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}function Le(e,a=Ee){const t=de(e);if(!t)return a;const n=t.split(/\s+/).filter(Boolean);return a.filter(i=>{const o=de(`${i.term} ${i.fullName} ${i.shortDef} ${i.example||""} ${i.category}`);return n.every(s=>o.includes(s))})}function T(e){const a=u(e),t=new Set;return a.replace(Da,n=>{const i=n.toUpperCase(),o=Ie.get(i);return!o||t.has(i)?n:(t.add(i),`<button type="button" class="term-link" data-term="${u(o.term)}" title="Ver significado de ${u(o.term)}">${n}</button>`)})}let G=null;function ze(){return!!document.getElementById("apruebapp-modal")}function U(){const e=document.getElementById("apruebapp-modal");e&&e.remove(),G&&(G(),G=null)}function De({title:e,bodyHtml:a,footerHtml:t,role:n="dialog"}){U();const i=document.activeElement,o=document.createElement("div");o.id="apruebapp-modal",o.className="modal-backdrop",o.innerHTML=`
    <div class="modal-dialog" role="${n}" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-header">
        <h3 id="modal-title" class="modal-title">${e}</h3>
        <button type="button" class="icon-btn" data-modal-close aria-label="Cerrar">${M.close}</button>
      </div>
      <div class="modal-body">${a}</div>
      ${t?`<div class="modal-footer">${t}</div>`:""}
    </div>
  `;const s=l=>{l.key==="Escape"&&(l.preventDefault(),U())};return document.addEventListener("keydown",s),G=()=>{if(document.removeEventListener("keydown",s),i&&typeof i.focus=="function")try{i.focus()}catch{}},o.addEventListener("click",l=>{l.target===o&&U()}),o.querySelector("[data-modal-close]")?.addEventListener("click",U),document.body.appendChild(o),o}function Ce({title:e,message:a,confirmText:t="Confirmar",cancelText:n="Cancelar",danger:i=!1}){return new Promise(o=>{let s=!1;const l=r=>{s||(s=!0,U(),o(r))},p=De({title:u(e),bodyHtml:`<p class="small muted">${u(a)}</p>`,footerHtml:`
        <button type="button" class="btn" data-confirm-cancel>${u(n)}</button>
        <button type="button" class="btn ${i?"btn-danger":"btn-primary"}" data-confirm-ok>${u(t)}</button>
      `,role:"alertdialog"}),d=G;G=()=>{d&&d(),s||(s=!0,o(!1))},p.querySelector("[data-confirm-cancel]")?.addEventListener("click",()=>l(!1)),p.querySelector("[data-confirm-ok]")?.addEventListener("click",()=>l(!0)),p.querySelector("[data-confirm-cancel]")?.focus()})}function Ta(e){const a=Ca(e);a&&(De({title:`<span class="flex-row" style="gap:8px;"><span class="mode-icon">${I(a.icon)}</span><span>${u(a.term)}</span></span>`,bodyHtml:`
      <div class="stack-sm">
        <div class="flex-between">
          <strong class="small">${u(a.fullName)}</strong>
          <span class="count-tag accent">${u(a.category)}</span>
        </div>
        <p class="small">${u(a.shortDef)}</p>
        ${a.example?`<div class="callout"><strong>Ejemplo:</strong> ${u(a.example)}</div>`:""}
      </div>
    `,footerHtml:'<button type="button" class="btn btn-primary" data-modal-done>Entendido</button>'}),document.querySelector("[data-modal-done]")?.addEventListener("click",U))}function _a(e,a){De({title:`<span class="flex-row" style="gap:8px;"><span>${u(e.codigo)}</span>${e.es_nueva_2025?'<span class="count-tag accent">RD 465/2025</span>':""}</span>`,bodyHtml:`
      <div class="stack-md">
        <div class="sign-detail-frame">
          <img src="./data/${u(e.imagen)}" alt="${u(e.codigo+" "+e.nombre)}" class="sign-detail-img" />
        </div>
        <div class="stack-sm">
          <div class="flex-between">
            <h4 style="margin:0;font-size:1.05rem;">${u(e.nombre)}</h4>
            <span class="count-tag">${u(a||e.categoria)}</span>
          </div>
          <p class="small muted">${u(e.descripcion)}</p>
          <p class="xs muted">Fuente gráfica: Dominio Público (Wikimedia Commons · Catálogo España ${e.es_nueva_2025?"RD 465/2025":"RGCir"}).</p>
        </div>
      </div>
    `,footerHtml:'<button type="button" class="btn btn-primary" data-modal-done>Cerrar</button>'}),document.querySelector("[data-modal-done]")?.addEventListener("click",U)}function Oe({questions:e,licenseType:a,statsMap:t={},examHistory:n=[]}){const i=e.length,o=ee[a]||[];let s=0;for(const y of e){const C=t[y.id];C&&((C.correct_count||0)>0||C.correct_streak>0||C.mastered)&&(s+=1)}const l=i>0?Math.round(s/i*100):0,p=i>0&&l>=q.coveragePct,d=n.filter(y=>y.licenseType===a&&y.mode==="official"&&y.blind).slice().sort((y,C)=>(C.finishedAt||"").localeCompare(y.finishedAt||""));let r=0;for(const y of d)if(y.passedSafeMargin)r+=1;else break;const m=q.officialStreak,g=r>=m,h=e.filter(y=>y.is_trap||y.is_update_2026);let v=0,k=0;for(const y of h){const C=t[y.id];C&&C.attempts>0&&(v+=C.attempts,k+=C.correct_count||0)}const x=v>0?Math.round(k/v*100):0,w=h.length===0||v>0&&x>=q.trapAccuracyPct,A=o.map(y=>{const C=e.filter(ve=>ve.topic===y.id);let L=0,V=0,ae=0;for(const ve of C){const se=t[ve.id];se&&se.attempts>0&&(ae+=1,L+=se.attempts,V+=se.correct_count||0)}const te=L>0?Math.round(V/L*100):0,he=L===0||te<q.minTopicAccuracyPct;return{id:y.id,label:y.label,shortLabel:y.shortLabel,total:C.length,answeredUnique:ae,attempts:L,correct:V,accuracyPct:te,isWeak:he}}),b=A.filter(y=>y.isWeak),f=A.length>0&&b.length===0,S=A.length>0?Math.round((A.length-b.length)/A.length*100):0,D=Math.round(Math.min(1,l/q.coveragePct)*30+Math.min(1,r/m)*30+Math.min(1,x/q.trapAccuracyPct)*20+S/100*20);return{licenseType:a,score:D,ready:p&&g&&w&&f,totalQuestions:i,coveredCount:s,coveragePct:l,safeStreak:r,streakTarget:m,officialExamCount:d.length,trapTotal:h.length,trapAttempts:v,trapAccuracyPct:x,topicStats:A,weakTopics:b,criteria:[{id:"coverage",label:"Cobertura del banco",detail:`${s} / ${i} acertadas al menos una vez`,valueText:`${l}%`,targetText:`≥ ${q.coveragePct}%`,progress:Math.min(100,Math.round(l/q.coveragePct*100)),met:p},{id:"streak",label:"Racha de simulacros oficiales",detail:a==="CAP"?"Últimos 10 simulacros ciegos con ≥ 65 puntos":a==="B"?"Últimos 10 simulacros ciegos con ≤ 2 fallos":"Últimos 10 simulacros ciegos con ≤ 1 fallo",valueText:`${r} / ${m}`,targetText:`${m} seguidos`,progress:Math.min(100,Math.round(r/m*100)),met:g},{id:"traps",label:"Dominio de trampas y novedades 2026",detail:`${k} aciertos sobre ${v} intentos`,valueText:v>0?`${x}%`:"—",targetText:`≥ ${q.trapAccuracyPct}%`,progress:Math.min(100,Math.round(x/q.trapAccuracyPct*100)),met:w},{id:"topics",label:"Cero bloques débiles",detail:b.length===0?"Todos los bloques superan el mínimo":`${b.length} bloque(s) por debajo del ${q.minTopicAccuracyPct}%`,valueText:`${A.length-b.length} / ${A.length}`,targetText:`≥ ${q.minTopicAccuracyPct}% cada uno`,progress:S,met:f}]}}function Pa(e,a){const t=e.activeLicense,n=z[t],i=e.banks[t]||[],o=Oe({questions:i,licenseType:t,statsMap:e.statsMap,examHistory:e.examHistory}),s=Ze({readiness:o,licenseType:t}),l=Ae(i,e.statsMap).length,p=i.filter(f=>f.is_trap).length,d=i.filter(f=>f.is_update_2026).length,r=(e.signs||[]).length,m=2*Math.PI*40,g=m*(1-o.score/100),h=e.quickCount||10,v=e.studyStreak?.count||0,k=ee[t]||[],x=new Map(o.topicStats.map(f=>[f.id,f])),w=new Map;for(const f of k){const S=f.level||1;w.has(S)||w.set(S,[]),w.get(S).push({...f,stat:x.get(f.id)})}const A=Array.from(w.keys()).sort((f,S)=>f-S),b=document.createElement("div");return b.className="stack-lg",b.innerHTML=`
    <div class="stack-sm">
      <div class="license-strip" role="tablist" aria-label="Selector de permiso">
        ${X.map(f=>{const S=z[f],D=f===t,P=f==="B"?M.car:f==="C"?M.truck:f==="C+E"?M.trailer:M.graduation;return`<button type="button" role="tab" aria-selected="${D}" class="license-pill ${D?"active":""}" data-license="${f}">${P}<span>${u(S.name)}</span></button>`}).join("")}
      </div>
    </div>

    <section class="card home-hero" aria-labelledby="home-heading">
      <div>
        <div class="hero-eyebrow">${u(n.subtitle)}</div>
        <h1 id="home-heading">${u(n.name)}</h1>
        <p class="hero-sub">${u(n.ruleSummary)}</p>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" data-start="official">
            ${M.clock}
            <span>Simulacro oficial</span>
          </button>
          ${t==="CAP"?`<button type="button" class="btn" data-start="cap_express">${M.bolt}<span>Exprés (25 preg.)</span></button>`:`<button type="button" class="btn" data-start="quick">${M.bolt}<span>Test rápido (${h})</span></button>`}
        </div>
      </div>

      <div class="hero-ring-wrap">
        <div class="ring" aria-label="Índice de preparación ${o.score}%">
          <svg viewBox="0 0 96 96">
            <circle class="ring-track" cx="48" cy="48" r="40" />
            <circle class="ring-fill" cx="48" cy="48" r="40"
              stroke-dasharray="${m.toFixed(1)}"
              stroke-dashoffset="${g.toFixed(1)}" />
          </svg>
          <div class="ring-label">
            <span class="ring-value tabular">${o.score}%</span>
            <span class="ring-caption">${o.ready?"Preparado":"En curso"}</span>
          </div>
        </div>
        <div class="hero-kpis">
          <div class="kpi-line">Racha diaria: <strong class="tabular">${v} ${v===1?"día":"días"}</strong></div>
          <div class="kpi-line">Cobertura: <strong class="tabular">${o.coveredCount}/${o.totalQuestions}</strong></div>
          <div class="kpi-line">Simulacros seguidos: <strong class="tabular">${o.safeStreak}/${o.streakTarget}</strong></div>
        </div>
      </div>
    </section>

    <section class="next-step-card" aria-label="Siguiente paso recomendado">
      <div class="next-step-main">
        <span class="next-step-icon">${M.graduation}</span>
        <div class="stack-sm" style="gap:2px;">
          <span class="xs" style="font-weight:700;color:var(--accent);text-transform:uppercase;letter-spacing:0.04em;">Siguiente paso · Nivel ${s.level}</span>
          <strong>${u(s.title)}</strong>
          <span class="xs muted">${u(s.reason)}</span>
        </div>
      </div>
      <button type="button" class="btn btn-sm btn-primary" data-recommended>
        <span>${u(s.cta)}</span>${M.arrowRight}
      </button>
    </section>

    <section class="stack-sm" aria-label="Modos de práctica">
      <div class="section-header">
        <h2>Modos de estudio</h2>
        <span class="xs muted">Banco propio · v${u(e.manifest?.schema_version||J)}</span>
      </div>
      <div class="modes-grid">
        <button type="button" class="mode-card" data-open-signs ${r===0?"disabled":""}>
          <div class="mode-head">
            <span class="mode-icon">${M.sign}</span>
            <span class="count-tag accent">${r} SVG</span>
          </div>
          <strong>Señales RD 465/2025</strong>
          <span class="xs muted">Catálogo oficial y test visual</span>
        </button>

        <button type="button" class="mode-card" data-start="review" ${l===0?"disabled":""}>
          <div class="mode-head">
            <span class="mode-icon">${M.repeat}</span>
            <span class="count-tag ${l>0?"danger":""}">${l} pend.</span>
          </div>
          <strong>Repaso de fallos</strong>
          <span class="xs muted">Repetición espaciada 1 · 3 · 7 · 14 días</span>
        </button>

        <button type="button" class="mode-card" data-start="traps" ${p===0?"disabled":""}>
          <div class="mode-head">
            <span class="mode-icon">${M.alert}</span>
            <span class="count-tag ${p>0?"warn":""}">${p} preg.</span>
          </div>
          <strong>Solo trampas</strong>
          <span class="xs muted">Matices legales y enunciados frecuentes</span>
        </button>

        <button type="button" class="mode-card" data-start="updates_2026" ${d===0?"disabled":""}>
          <div class="mode-head">
            <span class="mode-icon">${M.spark}</span>
            <span class="count-tag ${d>0?"accent":""}">${d} preg.</span>
          </div>
          <strong>Novedades 2026</strong>
          <span class="xs muted">Baliza V-16, RD 518/2026 y UE 2025/2205</span>
        </button>
      </div>

      <div class="card card-tight quick-row">
        <div class="flex-row">
          <span class="mode-icon">${M.bulb}</span>
          <div>
            <strong class="small">Test rápido configurable</strong>
            <div class="xs muted">Elige cuántas preguntas practicar al azar ahora.</div>
          </div>
        </div>
        <div class="flex-row">
          <div class="seg-group" role="group" aria-label="Número de preguntas">
            ${[10,20,30].map(f=>`<button type="button" class="seg-btn ${h===f?"active":""}" data-quick="${f}">${f}</button>`).join("")}
          </div>
          <button type="button" class="btn btn-sm" data-start="quick">Empezar</button>
        </div>
      </div>
    </section>

    <section class="stack-md" aria-label="Ruta por niveles de aprendizaje">
      <div class="section-header">
        <h2>Ruta de aprendizaje por niveles</h2>
        <span class="xs muted">Ordenado de básico a avanzado · feedback inmediato</span>
      </div>

      ${A.map(f=>{const S=Ke[f]||{label:`Nivel ${f}`,desc:""},D=w.get(f);return`<div class="level-group stack-sm">
            <div class="level-header">
              <span class="level-badge">N${f}</span>
              <div>
                <h3>${u(S.label)}</h3>
                <p class="xs muted">${u(S.desc)}</p>
              </div>
            </div>
            <div class="topic-list">
              ${D.map(P=>{const y=P.stat||{attempts:0,accuracyPct:0,answeredUnique:0,total:0},C=y.attempts===0?"":y.accuracyPct>=88?"ok":y.accuracyPct>=70?"warn":"danger";return`<button type="button" class="topic-row" data-topic="${u(P.id)}">
                    <div class="topic-row-top">
                      <span class="flex-row" style="gap:9px;min-width:0;">
                        <span class="mode-icon">${I(P.icon)}</span>
                        <span class="topic-title">${u(P.label)}</span>
                      </span>
                      <span class="count-tag ${C} tabular">${y.attempts>0?`${y.accuracyPct}%`:`${y.total} preg.`}</span>
                    </div>
                    <p class="xs muted">${u(P.shortDesc||"")}</p>
                    <div class="progress-bar" aria-hidden="true">
                      <div class="progress-fill ${C}" style="width: ${y.attempts>0?y.accuracyPct:0}%"></div>
                    </div>
                    <span class="xs muted tabular">${y.answeredUnique} de ${y.total} vistas · ${y.attempts} intentos</span>
                  </button>`}).join("")}
            </div>
          </div>`}).join("")}
    </section>

    <p class="legal-mini">
      Proyecto independiente de estudio con banco propio basado en normativa vigente (RDL 6/2015, RD 1428/2003, RD 465/2025, RD 518/2026, RD 818/2009 y Reg. CE 561/2006). Sin afiliación con la Dirección General de Tráfico (DGT).
    </p>
  `,b.querySelectorAll("[data-license]").forEach(f=>{f.addEventListener("click",()=>a.selectLicense(f.dataset.license))}),b.querySelectorAll("[data-quick]").forEach(f=>{f.addEventListener("click",()=>a.setQuickCount(Number(f.dataset.quick)))}),b.querySelector("[data-open-signs]")?.addEventListener("click",()=>{a.setGuideTab("senales"),a.navigate("temario")}),b.querySelector("[data-recommended]")?.addEventListener("click",()=>{s.type==="topic"?a.startExam({licenseType:t,mode:"topic",topic:s.topicId}):a.startExam({licenseType:t,mode:"official"})}),b.querySelectorAll("[data-start]").forEach(f=>{f.addEventListener("click",()=>{const S=f.dataset.start;a.startExam({licenseType:t,mode:S,count:S==="quick"?h:null})})}),b.querySelectorAll("[data-topic]").forEach(f=>{f.addEventListener("click",()=>{a.startExam({licenseType:t,mode:"topic",topic:f.dataset.topic})})}),b}const Ve={v16:{title:"Baliza V-16 conectada",caption:"Señal de emergencia geolocalizada (DGT 3.0)",svg:`<svg viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Baliza luminosa V-16 conectada">
      <rect x="0" y="0" width="180" height="120" rx="12" fill="var(--surface-muted)"/>
      <!-- signal waves -->
      <path d="M62 28 Q90 8 118 28" fill="none" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <path d="M72 37 Q90 24 108 37" fill="none" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <!-- amber dome -->
      <path d="M62 72 C62 46 118 46 118 72 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
      <rect x="54" y="72" width="72" height="14" rx="5" fill="#1F2937"/>
      <rect x="40" y="86" width="100" height="8" rx="4" fill="#64748B"/>
      <text x="90" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-secondary)">V-16 · DGT 3.0</text>
    </svg>`},r108:{title:"Señal R-108",caption:"Prohibida entrada a vehículos con remolque (excepto 1 eje o semirremolque)",svg:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señal R-108">
      <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#C81E1E" stroke-width="11"/>
      <g fill="#111827">
        <rect x="24" y="48" width="26" height="18" rx="2"/>
        <rect x="50" y="59" width="9" height="4"/>
        <rect x="59" y="46" width="32" height="20" rx="2"/>
        <circle cx="31" cy="70" r="5.5"/>
        <circle cx="44" cy="70" r="5.5"/>
        <circle cx="68" cy="70" r="5.5"/>
        <circle cx="83" cy="70" r="5.5"/>
      </g>
    </svg>`},r120:{title:"Señal R-120 · ZBE",caption:"Zona de Bajas Emisiones (acceso sujeto a distintivo ambiental)",svg:`<svg viewBox="0 0 140 156" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señal R-120 Zona de Bajas Emisiones">
      <rect x="14" y="6" width="112" height="144" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
      <circle cx="70" cy="56" r="38" fill="#FFFFFF" stroke="#C81E1E" stroke-width="9"/>
      <rect x="50" y="50" width="34" height="14" rx="3" fill="#111827"/>
      <circle cx="57" cy="65" r="4" fill="#111827"/>
      <circle cx="77" cy="65" r="4" fill="#111827"/>
      <circle cx="91" cy="48" r="3.5" fill="#64748B"/>
      <circle cx="96" cy="40" r="2.8" fill="#94A3B8"/>
      <rect x="26" y="106" width="88" height="34" rx="5" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.5"/>
      <circle cx="44" cy="123" r="9" fill="#0284C7"/>
      <circle cx="68" cy="123" r="9" fill="#16A34A"/>
      <circle cx="92" cy="123" r="9" fill="#EAB308"/>
      <text x="44" y="126.5" text-anchor="middle" font-size="8" font-weight="800" fill="#FFF">0</text>
      <text x="68" y="126" text-anchor="middle" font-size="6.5" font-weight="800" fill="#FFF">ECO</text>
      <text x="92" y="126.5" text-anchor="middle" font-size="8" font-weight="800" fill="#111">B/C</text>
    </svg>`},r301_p1:{title:"Peligro + límite de velocidad",caption:"El límite finaliza al superar el tramo de peligro",svg:`<svg viewBox="0 0 120 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señal de peligro con límite de 60 km/h debajo">
      <rect x="57" y="18" width="6" height="146" fill="#64748B"/>
      <polygon points="60,10 104,84 16,84" fill="#FFFFFF" stroke="#C81E1E" stroke-width="8" stroke-linejoin="round"/>
      <path d="M52 72 L52 54 C52 44 68 44 68 34" fill="none" stroke="#111827" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="60" cy="124" r="30" fill="#FFFFFF" stroke="#C81E1E" stroke-width="7"/>
      <text x="60" y="133" text-anchor="middle" font-size="24" font-weight="800" fill="#111827">60</text>
    </svg>`},r2_amarillo:{title:"Amarillo intermitente + STOP",caption:"Prevalece la obligación de detenerse ante el STOP",svg:`<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Semáforo amarillo intermitente junto a señal de STOP">
      <rect x="34" y="14" width="44" height="106" rx="10" fill="#1E293B"/>
      <circle cx="56" cy="36" r="10" fill="#334155"/>
      <circle cx="56" cy="67" r="12" fill="#F59E0B" stroke="#FDE68A" stroke-width="3"/>
      <circle cx="56" cy="98" r="10" fill="#334155"/>
      <polygon points="116,38 144,38 164,58 164,86 144,106 116,106 96,86 96,58" fill="#C81E1E" stroke="#FFFFFF" stroke-width="4"/>
      <text x="130" y="79" text-anchor="middle" font-size="18" font-weight="800" fill="#FFFFFF">STOP</text>
    </svg>`},s430_450:{title:"Colores red autonómica (RGCir)",caption:"S-430 1.er nivel · S-440 2.º nivel · S-450 3.er nivel (puede variar según CCAA)",svg:`<svg viewBox="0 0 260 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señales S-430 naranja, S-440 marrón y S-450 amarilla">
      <rect x="10" y="14" width="72" height="36" rx="5" fill="#EA580C"/>
      <text x="46" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">S-430</text>
      <text x="46" y="66" text-anchor="middle" font-size="10" fill="var(--text-secondary)">1.er nivel</text>
      <rect x="94" y="14" width="72" height="36" rx="5" fill="#78350F"/>
      <text x="130" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">S-440</text>
      <text x="130" y="66" text-anchor="middle" font-size="10" fill="var(--text-secondary)">2.º nivel</text>
      <rect x="178" y="14" width="72" height="36" rx="5" fill="#EAB308"/>
      <text x="214" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#111827">S-450</text>
      <text x="214" y="66" text-anchor="middle" font-size="10" fill="var(--text-secondary)">3.er nivel</text>
    </svg>`},v20:{title:"Panel V-20 (carga sobresaliente)",caption:"Dos paneles en V invertida si la carga ocupa todo el ancho posterior",svg:`<svg viewBox="0 0 210 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paneles V-20 formando una V invertida">
      <g transform="translate(24,18)">
        <rect width="62" height="62" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
        <path d="M0 44 L44 0 L62 0 L62 4 L4 62 L0 62 Z" fill="#DC2626"/>
        <path d="M0 16 L16 0 L28 0 L0 28 Z" fill="#DC2626"/>
        <path d="M36 62 L62 36 L62 50 L50 62 Z" fill="#DC2626"/>
      </g>
      <g transform="translate(124,18)">
        <rect width="62" height="62" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
        <path d="M62 44 L18 0 L0 0 L0 4 L58 62 L62 62 Z" fill="#DC2626"/>
        <path d="M62 16 L46 0 L34 0 L62 28 Z" fill="#DC2626"/>
        <path d="M26 62 L0 36 L0 50 L12 62 Z" fill="#DC2626"/>
      </g>
      <text x="105" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-secondary)">V-20 · V invertida en carga ancha</text>
    </svg>`},pasillo_emergencia:{title:"Pasillo de emergencia (RD 518/2026)",caption:"Izquierda pegada a la mediana · resto de carriles a la derecha",svg:`<svg viewBox="0 0 260 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de pasillo de emergencia en 3 carriles">
      <rect x="8" y="10" width="244" height="96" rx="8" fill="#334155"/>
      <line x1="8" y1="42" x2="252" y2="42" stroke="#E2E8F0" stroke-width="2" stroke-dasharray="10 8"/>
      <line x1="8" y1="74" x2="252" y2="74" stroke="#E2E8F0" stroke-width="2" stroke-dasharray="10 8"/>
      <!-- Corridor highlight -->
      <rect x="12" y="34" width="236" height="22" fill="#22C55E" opacity="0.28"/>
      <text x="130" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="#DCFCE7">PASILLO EMERGENCIA →</text>
      <!-- Vehicles -->
      <rect x="30" y="16" width="38" height="16" rx="4" fill="#F8FAFC"/>
      <rect x="112" y="16" width="38" height="16" rx="4" fill="#F8FAFC"/>
      <rect x="192" y="16" width="38" height="16" rx="4" fill="#F8FAFC"/>
      <rect x="44" y="57" width="38" height="16" rx="4" fill="#CBD5E1"/>
      <rect x="136" y="57" width="38" height="16" rx="4" fill="#CBD5E1"/>
      <rect x="36" y="84" width="38" height="16" rx="4" fill="#94A3B8"/>
      <rect x="148" y="84" width="38" height="16" rx="4" fill="#94A3B8"/>
    </svg>`},r201_tonelaje:{title:"Señal R-201 (masa en carga)",caption:"Cifra sola = masa real en carga · Con camión dibujado = MMA documental",svg:`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señal R-201 5,5 t">
      <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#C81E1E" stroke-width="11"/>
      <text x="60" y="69" text-anchor="middle" font-size="30" font-weight="800" fill="#111827">5,5 t</text>
    </svg>`},r101_r400:{title:"Prohibición vs. Obligación",caption:"Roja = grupo amplio · Azul = subgrupo reducido",svg:`<svg viewBox="0 0 210 106" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativa señal roja prohibición vs azul obligación">
      <circle cx="56" cy="48" r="36" fill="#FFFFFF" stroke="#C81E1E" stroke-width="9"/>
      <text x="56" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#111827">PROHIB.</text>
      <text x="56" y="99" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Grupo amplio</text>
      <circle cx="154" cy="48" r="36" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="3"/>
      <text x="154" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">OBLIG.</text>
      <text x="154" y="99" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Solo subgrupo</text>
    </svg>`},v6_largo:{title:"Placa V-6 (vehículo largo)",caption:"Obligatoria para vehículos o conjuntos > 12 metros",svg:`<svg viewBox="0 0 220 76" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placa V-6 amarilla con borde rojo">
      <rect x="14" y="16" width="192" height="44" rx="4" fill="#FACC15" stroke="#DC2626" stroke-width="7"/>
      <text x="110" y="43" text-anchor="middle" font-size="13" font-weight="800" fill="#7F1D1D">V-6 · &gt; 12 m</text>
    </svg>`},adr_naranja:{title:"Panel naranja ADR",caption:"Arriba: peligro (X = prohibido agua) · Abajo: código ONU",svg:`<svg viewBox="0 0 180 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Panel naranja ADR X336 / 1231">
      <rect x="20" y="12" width="140" height="88" rx="4" fill="#F97316" stroke="#111827" stroke-width="6"/>
      <line x1="20" y1="56" x2="160" y2="56" stroke="#111827" stroke-width="5"/>
      <text x="90" y="44" text-anchor="middle" font-size="24" font-weight="800" fill="#111827">X336</text>
      <text x="90" y="88" text-anchor="middle" font-size="24" font-weight="800" fill="#111827">1231</text>
    </svg>`}};function Ra(e,a){const{exam:t,answers:n,flagged:i,currentIndex:o,remainingSeconds:s,result:l}=e,p=document.createElement("div");if(p.className="stack-md",l)return La(p,e,a),p;const d=t.questions[o],r=n[d.id]??null,m=r!==null,g=m&&r===d.correct_key,h=!t.blind&&m,v=!!i[d.id],k=d.sign_id?Ve[d.sign_id]:null,x=d.sign_svg?`./data/${d.sign_svg}`:null,w=Object.keys(n).length,A=t.durationSeconds>0&&s<=180;return p.innerHTML=`
    <div class="exam-header">
      <div class="exam-meta">
        <button type="button" class="btn btn-sm btn-ghost" data-action="exit">${M.back}<span>Salir</span></button>
        <div>
          <div class="small" style="font-weight:700;">${u(t.title)}</div>
          <div class="xs muted tabular">Pregunta ${o+1} de ${t.questions.length} · ${w} respondidas</div>
        </div>
      </div>
      <div class="flex-row">
        ${t.durationSeconds>0?`<div class="timer-badge tabular ${A?"urgent":""}" id="exam-timer" aria-live="off">${M.clock}<span>${ge(s)}</span></div>`:""}
        <button type="button" class="btn btn-sm ${v?"btn-primary":""}" data-action="flag" aria-pressed="${v}" title="Marcar pregunta (tecla F)">
          ${M.flag}
          <span>${v?"Marcada":"Marcar"}</span>
        </button>
      </div>
    </div>

    <div class="progress-bar" aria-hidden="true">
      <div class="progress-fill" style="width:${Math.round((o+1)/t.questions.length*100)}%"></div>
    </div>

    <article class="card question-card" aria-labelledby="q-stem">
      <div class="question-tags">
        <span class="count-tag">${u(ke(t.licenseType,d.topic))}</span>
        ${d.is_update_2026?`<span class="count-tag accent">${d.sign_svg?"RD 465/2025":"Novedad 2026"}</span>`:""}
        ${!t.blind&&d.is_trap?'<span class="count-tag warn">Pregunta trampa</span>':""}
      </div>

      <h2 id="q-stem" class="question-text">${T(d.question_text)}</h2>

      ${x?`<figure class="sign-box" style="margin:0;">
              <img src="${u(x)}" alt="Señal de tráfico a identificar" class="sign-img" />
            </figure>`:k?`<figure class="sign-box" style="margin:0;">
                ${k.svg}
                <figcaption class="xs muted" style="text-align:center;">${u(k.title)} — ${u(k.caption)}</figcaption>
              </figure>`:""}

      <div class="options-list" role="radiogroup" aria-label="Opciones de respuesta">
        ${d.options.map((b,f)=>{let S="option-btn";h?b.key===d.correct_key?S+=" correct":b.key===r&&(S+=" wrong"):b.key===r&&(S+=" selected");const D=h;return`<button type="button" class="${S}" role="radio" aria-checked="${b.key===r}" data-opt="${b.key}" ${D?"disabled":""}>
              <span class="option-key">${u(b.key)}</span>
              <span>${u(b.text)}</span>
              <span class="sr-only">(tecla ${f+1})</span>
            </button>`}).join("")}
      </div>

      ${h?`<div class="feedback-panel ${g?"ok":"wrong"}" role="status" aria-live="polite">
              <div class="feedback-title">${g?"Correcto":`Incorrecto · La respuesta correcta es ${u(d.correct_key)}`}</div>
              <p class="small">${T(d.explanation)}</p>
              <div class="trick-note"><strong>Regla para recordar:</strong> ${T(d.mnemonic_trick)}</div>
              <div class="xs muted">Base legal: ${T(d.law_ref)}</div>
            </div>`:""}
    </article>

    <div class="exam-nav-bar">
      <button type="button" class="btn" data-action="prev" ${o===0?"disabled":""}>Anterior</button>
      <div class="flex-row">
        ${o<t.questions.length-1?'<button type="button" class="btn btn-primary" data-action="next">Siguiente</button>':'<button type="button" class="btn btn-primary" data-action="finish">Corregir test</button>'}
        ${o<t.questions.length-1&&(w===t.questions.length||t.blind)?'<button type="button" class="btn" data-action="finish">Finalizar</button>':""}
      </div>
    </div>

    <section class="card card-tight stack-sm" aria-label="Mapa de preguntas">
      <div class="flex-between">
        <span class="xs muted" style="font-weight:600;">Navegación rápida</span>
        <span class="xs muted">Atajos: 1–${d.options.length} responder · ←/→ mover · F marcar · Enter avanzar</span>
      </div>
      <div class="q-grid">
        ${t.questions.map((b,f)=>{const S=n[b.id],D=["q-dot"];return f===o&&D.push("current"),i[b.id]?D.push("flagged"):S!==void 0&&(t.blind?D.push("answered"):D.push(S===b.correct_key?"ok":"wrong")),`<button type="button" class="${D.join(" ")}" data-jump="${f}" aria-label="Ir a pregunta ${f+1}">${f+1}</button>`}).join("")}
      </div>
    </section>
  `,p.querySelectorAll("[data-opt]").forEach(b=>{b.addEventListener("click",()=>a.onAnswer(d.id,b.dataset.opt))}),p.querySelector('[data-action="prev"]')?.addEventListener("click",a.onPrev),p.querySelector('[data-action="next"]')?.addEventListener("click",a.onNext),p.querySelector('[data-action="finish"]')?.addEventListener("click",a.onFinish),p.querySelector('[data-action="flag"]')?.addEventListener("click",()=>a.onToggleFlag(d.id)),p.querySelector('[data-action="exit"]')?.addEventListener("click",a.onExit),p.querySelectorAll("[data-jump]").forEach(b=>{b.addEventListener("click",()=>a.onJump(Number(b.dataset.jump)))}),p}function La(e,a,t){const{exam:n,answers:i,result:o,reviewFilter:s="all"}=a,l={};for(const r of o.details)l[r.questionId]=r;const p=n.questions.filter(r=>{const m=l[r.id];return s==="wrong"?!m.isCorrect:s==="correct"?m.isCorrect:!0}),d=o.scoringType==="points"?`${o.score} / ${o.total} puntos (mínimo ${o.minScore})`:`${o.errors} ${o.errors===1?"fallo/sin contestar":"fallos/sin contestar"} (máx. ${o.maxErrors})`;e.innerHTML=`
    <section class="result-hero ${o.passed?"passed":"failed"}" role="status">
      <div class="xs muted" style="font-weight:700;text-transform:uppercase;">${u(o.title)}</div>
      <div class="result-verdict">${o.passed?"APTO":"NO APTO"}</div>
      <p class="small">${u(d)}</p>
      <div class="flex-row" style="margin-top:8px;">
        <button type="button" class="btn btn-primary" data-res="home">Volver a inicio</button>
        <button type="button" class="btn" data-res="retry">Nuevo intento</button>
      </div>
    </section>

    <section class="stat-strip">
      <div class="stat-cell">
        <div class="xs muted">Aciertos</div>
        <div class="stat-cell-val tabular">${o.correct}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Fallos</div>
        <div class="stat-cell-val tabular">${o.wrong}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Sin responder</div>
        <div class="stat-cell-val tabular">${o.unanswered}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Tiempo</div>
        <div class="stat-cell-val tabular">${ge(o.elapsedSeconds)}</div>
      </div>
    </section>

    <section class="card stack-sm">
      <h3>Desglose por bloque</h3>
      ${Object.entries(o.byTopic).map(([r,m])=>{const g=m.total>0?Math.round(m.correct/m.total*100):0,h=g>=88?"ok":g>=60?"warn":"danger";return`<div class="stack-sm" style="gap:4px;">
            <div class="flex-between small">
              <span>${u(ke(n.licenseType,r))}</span>
              <span class="tabular"><strong>${m.correct}/${m.total}</strong> (${g}%)</span>
            </div>
            <div class="progress-bar"><div class="progress-fill ${h}" style="width:${g}%"></div></div>
          </div>`}).join("")}
    </section>

    <section class="stack-sm">
      <div class="flex-between">
        <h2>Revisión comentada</h2>
        <div class="seg-group" role="group" aria-label="Filtrar preguntas revisadas">
          <button type="button" class="seg-btn ${s==="all"?"active":""}" data-filter="all">Todas (${n.questions.length})</button>
          <button type="button" class="seg-btn ${s==="wrong"?"active":""}" data-filter="wrong">Falladas (${o.wrong+o.unanswered})</button>
          <button type="button" class="seg-btn ${s==="correct"?"active":""}" data-filter="correct">Acertadas (${o.correct})</button>
        </div>
      </div>
      ${p.length===0?'<div class="callout ok">No hay preguntas en este filtro.</div>':p.map(r=>{const m=l[r.id],g=i[r.id],h=r.sign_id?Ve[r.sign_id]:null,v=r.sign_svg?`./data/${r.sign_svg}`:null;return`<article class="card stack-sm">
                  <div class="flex-between">
                    <span class="xs muted">${u(ke(n.licenseType,r.topic))}</span>
                    <span class="count-tag ${m.isCorrect?"ok":"danger"}">${m.isCorrect?"Acertada":m.isAnswered?"Fallada":"En blanco"}</span>
                  </div>
                  <h3 style="font-size:1rem;">${u(r.question_text)}</h3>
                  ${v?`<div class="sign-box"><img src="${u(v)}" alt="Señal ${u(r.sign_code||"")}" class="sign-img" /></div>`:h?`<div class="sign-box">${h.svg}</div>`:""}
                  <div class="small">
                    ${g?`Tu respuesta: <strong>${u(g)}</strong> · `:"Sin responder · "}Correcta: <strong>${u(r.correct_key)} — ${u(r.options.find(k=>k.key===r.correct_key)?.text||"")}</strong>
                  </div>
                  <p class="small muted">${T(r.explanation)}</p>
                  <div class="xs"><strong>Regla:</strong> ${T(r.mnemonic_trick)} · <span class="muted">${T(r.law_ref)}</span></div>
                </article>`}).join("")}
    </section>
  `,e.querySelector('[data-res="home"]')?.addEventListener("click",t.onExitConfirmed),e.querySelector('[data-res="retry"]')?.addEventListener("click",t.onRetry),e.querySelectorAll("[data-filter]").forEach(r=>{r.addEventListener("click",()=>t.onSetReviewFilter(r.dataset.filter))})}const He=[{name:"RD 465/2025 — Nuevo Catálogo Oficial de Señales de Circulación",status:"Vigente desde julio de 2025",url:"https://www.boe.es/eli/es/rd/2025/06/10/465",note:"BOE-A-2025-12199. Actualiza pictogramas e incorpora nuevas señales (VMP, ZBE, P-24a jabalíes, carriles trenzados, etc.)."},{name:"RDL 6/2015 — Ley sobre Tráfico, Circulación y Seguridad Vial",status:"Vigente",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722",note:"Régimen sancionador, permiso por puntos (Anexos II y IV) y art. 14 sobre alcohol y drogas."},{name:"RD 1428/2003 — Reglamento General de Circulación (RGCir)",status:"Vigente (actualizado)",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514",note:"Velocidades, alumbrado, señales, carga (Art. 15) y maniobras."},{name:"RD 518/2026, de 24 de junio — Reforma Usuarios Vulnerables",status:"Vigente desde 01/10/2026",url:"https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-13889",note:"Adelantamiento a ciclistas (-20 km/h), casco sin excepciones, pasillo de emergencia, VMP, fin de exenciones cinturón."},{name:"Nota oficial DGT sobre entrada en vigor RD 518/2026",status:"Publicada 30/09/2026",url:"https://www.dgt.es/comunicacion/notas-de-prensa/20260930-reforma-del-reglamento-de-circulacion-usuarios-vulnerables/",note:"Casco y chaleco en uso profesional de bici/VMP/moto y equipamiento en interurbanas."},{name:"Directiva (UE) 2025/2205 — Permisos de conducción",status:"DOUE 05/11/2025 · Transposición hasta 26/11/2028",url:"https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=OJ:L_202502205",note:"Permiso móvil europeo en la Cartera Digital UE, periodo de prueba armonizado y formación ADAS."},{name:"RD 818/2009 — Reglamento General de Conductores (RGCon)",status:"Vigente",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2009-9481",note:"Clases de permisos (B, C, C+E), vigencias y maniobras en circuito cerrado (Anexo V)."},{name:"Reglamento (CE) 561/2006 — Tiempos de conducción y descanso",status:"Vigente UE",url:"https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=CELEX:32006R0561",note:"Pausas (45 min o 15+30), límites 9/10 h, 56 h/sem, 90 h/2 sem y descansos."}],Fa=[{shape:"Triángulo rojo",meaning:"Peligro (P)",example:"Advierte de un riesgo próximo (curva, paso peatones, animales P-24a).",colorClass:"danger",icon:"alert"},{shape:"Octógono / Triángulo invertido",meaning:"Prioridad (R-1 a R-6)",example:"Formas únicas para reconocerse incluso de espaldas o con nieve: STOP y Ceda.",colorClass:"danger",icon:"sign"},{shape:"Círculo borde rojo",meaning:"Prohibición / Restricción (R-1xx a R-3xx)",example:"Prohíbe entrada, paso por peso/altura, velocidad máxima o estacionamiento.",colorClass:"danger",icon:"speed"},{shape:"Círculo fondo azul",meaning:"Obligación (R-4xx)",example:"Ordena un sentido, velocidad mínima, cadenas o vía exclusiva (bici/VMP/peatones).",colorClass:"accent",icon:"shield"},{shape:"Círculo blanco con banda negra",meaning:"Fin de prohibición (R-5xx)",example:"Levanta una prohibición o restricción impuesta anteriormente.",colorClass:"",icon:"check"},{shape:"Cuadrado / Rectángulo azul o blanco",meaning:"Indicación y paneles (S)",example:"Informa de autovía, túnel, paso peatones, ZBE, distancias o servicios.",colorClass:"accent",icon:"info"},{shape:"Fondo amarillo",meaning:"Obras (TP / TR / TS)",example:"Señalización circunstancial temporal: prevalece sobre las señales fijas normales.",colorClass:"warn",icon:"wrench"}],qa=[{title:"Calzada, carril y arcén",icon:"road",body:"La calzada es la parte asfaltada para vehículos y se divide en carriles. El arcén es la franja lateral para emergencias y vehículos lentos/ligeros (bicis, ciclomotores, PMR y especiales ≤ 3.500 kg). La acera es solo para peatones."},{title:"Vía urbana, travesía e interurbana",icon:"building",body:"Vía urbana: calle dentro de poblado. Travesía: tramo de carretera que cruza un poblado (parte en 50 km/h). Interurbana: carretera fuera de poblado (convencional, autovía o autopista)."},{title:"Orden de prioridad entre señales",icon:"trafficLight",body:"Si dos señales se contradicen manda este orden: 1.º Agentes · 2.º Obras/balizamiento · 3.º Semáforos · 4.º Señales verticales · 5.º Marcas viales en el suelo. A igual nivel, manda la más restrictiva."},{title:"¿Qué es la MMA y la Tara?",icon:"truck",body:"La Tara es el peso del vehículo vacío. La MMA (Masa Máxima Autorizada) es el peso máximo legal cargado (vehículo + personas + carga). Con el permiso B puedes llevar vehículos de hasta 3.500 kg de MMA."}],Na=[{title:"Baliza V-16 conectada y geolocalizada",badge:"Desde 01/01/2026",kind:"Novedad obligatoria (RD 159/2021)",icon:"alert",body:"Sustituye definitivamente a los triángulos de emergencia en España. Debe estar homologada, conectada a DGT 3.0 y guardarse al alcance del conductor (guantera). De noche en arcén se mantiene también la luz de posición."},{title:"Adelantar a ciclistas y vehículos en arcén",badge:"RD 518/2026",kind:"Se amplía y endurece (01/10/2026)",icon:"bike",body:"Se mantiene la separación lateral mínima de 1,5 m (dentro y fuera de poblado). Fuera de poblado, al adelantar ciclistas o rebasar vehículos averiados/asistencia en arcén, hay que reducir la velocidad al menos 20 km/h respecto al límite máximo de la vía y cambiar completamente de carril si hay dos o más por sentido. En ciudad: 5 m detrás de un ciclista."},{title:"Casco ciclista sin excepciones en interurbanas",badge:"RD 518/2026",kind:"Elimina excepciones (01/10/2026)",icon:"bike",body:"Desaparecen las antiguas exenciones por rampas ascendentes prolongadas o calor extremo. El casco homologado es obligatorio para ciclistas en todas las vías interurbanas."},{title:"Fin de exenciones al cinturón en poblado",badge:"RD 518/2026",kind:"Elimina excepciones (01/10/2026)",icon:"shield",body:"Taxistas, repartidores en trayectos cortos y profesores de autoescuela dejan de estar exentos en poblado. Solo siguen exentos: maniobras de marcha atrás o estacionamiento, certificado médico acreditado y servicios de urgencia en poblado."},{title:"Patinetes eléctricos (VMP) y uso profesional",badge:"RD 518/2026",kind:"Se refuerza (01/10/2026)",icon:"scooter",body:"Edad mínima 15 años, casco obligatorio, chaleco reflectante de noche o con baja visibilidad, velocidad entre 6 y 25 km/h e inscripción en el Registro de VMP. Prohibido por aceras y vías interurbanas. En actividad profesional (bici, VMP, ciclomotor o moto): casco y chaleco reflectante siempre."},{title:"Equipamiento de motoristas y arcén en atascos",badge:"RD 518/2026",kind:"Novedad (01/10/2026)",icon:"moto",body:"En vías interurbanas, los motoristas deben llevar guantes de protección y calzado cerrado junto con el casco. En atascos, las motos solo pueden circular por el arcén cuando el tramo esté expresamente señalizado, máximo 30 km/h y respetando a quienes están obligados a usar el arcén."},{title:"Pasillo de emergencia, línea continua y pasos",badge:"RD 518/2026",kind:"Novedad (01/10/2026)",icon:"road",body:"Pasillo de emergencia obligatorio en retenciones: en 2 carriles, se abre por el centro; en 3 o más, el izquierdo se pega a la mediana y los demás a la derecha. Se permite pisar línea continua para adelantar vehículos especiales ≤ 3.500 kg. Prohibido adelantar en pasos de peatones sin excepciones."},{title:"Tasas de alcoholemia vigentes (y borrador)",badge:"Estado dic-2026",kind:"Sin cambio aprobado",icon:"drop",body:"En examen siguen vigentes: 0,25 mg/l aire (0,50 g/l sangre) general; 0,15 mg/l aire (0,30 g/l sangre) noveles (2 primeros años) y profesionales; y 0,0 para menores de edad. La propuesta de rebaja general a 0,10 mg/l continúa en fase de borrador sin entrada en vigor."}],ja=[{icon:"car",group:"Turismo, moto, pick-up, autocaravana ≤3,5t",autopista:"120",convencional:"90",minima:"60 / 45"},{icon:"bus",group:"Autobús, derivado turismo, mixto",autopista:"100",convencional:"90",minima:"60 / 45"},{icon:"truck",group:"Camión, furgón, >3,5t o remolque",autopista:"90",convencional:"80",minima:"60 / 40"},{icon:"alert",group:"Mercancías peligrosas (ADR)",autopista:"−10",convencional:"−10",minima:"Ciudad inc."},{icon:"car",group:"Cuadriciclo NO ligero",autopista:"No*",convencional:"70",minima:"35"},{icon:"moto",group:"Ciclomotor / cuadriciclo ligero",autopista:"No",convencional:"45",minima:"22,5"},{icon:"pedestrian",group:"Ciudad: plataforma única",autopista:"—",convencional:"20",minima:"—"},{icon:"building",group:"Ciudad: 1 carril utilizable",autopista:"—",convencional:"30",minima:"No bus/bici"},{icon:"building",group:"Ciudad: 2+ carriles / travesía",autopista:"—",convencional:"50",minima:"—"},{icon:"road",group:"Autopista / autovía urbana",autopista:"80",convencional:"—",minima:"Salvo señal"}],be={intro:"En España el carnet funciona con un saldo de «puntos» (como un crédito de confianza al conducir). No se ganan por aprobar exámenes extra: te los dan al sacarte el permiso y suben si no cometes infracciones. Las infracciones graves o muy graves restan puntos. Si tu saldo llega a 0, pierdes temporalmente el derecho a conducir y tienes que hacer un curso y aprobar un examen para recuperarlo.",progression:["Inicio (conductor novel o tras recuperación total): 8 puntos","Tras 2 años sin infracciones que resten: 12 puntos (saldo general)","Tras otros 3 años limpios: 14 puntos (+2)","Tras otros 3 años limpios (8 años desde novel): 15 puntos (máximo)","Tope diario por acumulación: 8 puntos/día (salvo infracciones muy graves)","Recuperación parcial: curso de 10 h sin examen → hasta +4 puntos (cada 2 años; 1 año prof.)","Recuperación total (0 puntos): 6 meses sin conducir (3 prof.), curso 20 h + examen → 8 puntos"],infractions:[{pts:"6 puntos",items:"Alcohol > 0,50 mg/l (o > 0,30 noveles/prof.) · Drogas · Negativa a pruebas · Conducción temeraria o sentido contrario · Móvil sujetado con la mano · Arrojar objetos peligrosos · Adelantar poniendo en riesgo a ciclistas (o sin 1,5 m) · Inhibidores de radar"},{pts:"4 puntos",items:"Alcohol 0,26–0,50 mg/l (o 0,16–0,30 noveles/prof.) · Sin cinturón, SRI o casco · Saltarse STOP, ceda o semáforo en rojo · No respetar distancia de seguridad · Adelantamiento indebido · Marcha atrás en autopista"},{pts:"3 puntos",items:"Cambio de sentido prohibido · Usar auriculares o cascos de audio · Llevar detectores de radar"},{pts:"Velocidad",items:"Tabla específica del Anexo IV RDL 6/2015: según límite y exceso, pérdida de 2, 4 o 6 puntos (y multa de 100 a 600 €)."}]},Ba=[{title:"Periodicidad ITV — Turismos particulares",icon:"wrench",body:"Hasta 4 años: exento · De 4 a 10 años: cada 2 años · Más de 10 años: anual. Pegatina V-19 en el ángulo superior derecho interior del parabrisas."},{title:"Resultado ITV",icon:"check",body:"Favorable: circula normal · Desfavorable: solo taller ↔ ITV (máx. 2 meses) · Negativa: prohibido circular por sus medios (solo grúa)."},{title:"ITV — Camiones y remolques > 3.500 kg",icon:"truck",body:"Hasta 10 años: anual · A partir de 10 años: cada 6 meses (semestral)."},{title:"Seguro Obligatorio (SOA)",icon:"shield",body:"Cubre responsabilidad civil frente a terceros (daños materiales y lesiones de terceros y ocupantes). NO cubre daños materiales propios ni lesiones del conductor culpable. El recibo en papel no es obligatorio (consulta FIVA)."},{title:"Etiquetas ambientales y ZBE (señal R-120)",icon:"leaf",body:"0 (Azul): eléctricos puros, pila combustible y PHEV ≥ 40 km · ECO (Verde/Azul): híbridos no enchufables, PHEV < 40 km y gas (GLP/GNC) · C (Verde): gasolina Euro 4+ / diésel Euro 6+ · B (Amarilla): gasolina Euro 3 / diésel Euro 4–5."},{title:"Permiso móvil UE vs. miDGT (Dir. UE 2025/2205)",icon:"phone",body:"Hoy la app miDGT solo tiene validez dentro de España. La Directiva (UE) 2025/2205 (publicada el 05/11/2025; transposición límite 26/11/2028) introduce el permiso móvil europeo integrado en la Cartera Digital Europea de Identidad (válido en toda la UE), periodo de prueba armonizado de al menos 2 años y formación ADAS."}],Ia=[{code:"LDW",type:"Solo avisa",desc:"Alerta de salida involuntaria de carril (vibración, sonido o testigo)."},{code:"LKA",type:"Interviene",desc:"Mantenimiento de carril: corrige suavemente la dirección."},{code:"BSM",type:"Solo avisa",desc:"Control de ángulo muerto mediante luz en espejo o aviso sonoro."},{code:"AEB",type:"Interviene",desc:"Frenada autónoma de emergencia ante colisión inminente."},{code:"ISA",type:"Avisa / Asiste",desc:"Asistente inteligente de velocidad según señalización y mapa."},{code:"DDR / ADDW",type:"Solo avisa",desc:"Detección de somnolencia/fatiga (DDR) y distracciones (ADDW)."},{code:"RCTA",type:"Avisa / Frena",desc:"Alerta de tráfico cruzado trasero al salir marcha atrás (baja velocidad)."},{code:"ESS",type:"Solo avisa",desc:"Parpadeo rápido de luces de freno ante frenada fuerte."},{code:"TPMS",type:"Solo avisa",desc:"Vigilancia de presión de los neumáticos en tiempo real."},{code:"EDR",type:"Registra",desc:"Registrador de datos de eventos («caja negra» antes y después de colisión)."}],za=[{n:1,title:"T-A / C-D con alcohol, sueño o fatiga",rule:"El Tiempo de reacción siempre Aumenta (tardas más) y la Capacidad de reacción siempre Disminuye (respondes peor)."},{n:2,title:"Escalera interurbana 120 / 100 / 90",rule:"Turismo/moto/pick-up: 120-90 · Bus/mixto/derivado: 100-90 · Camión/furgoneta/cualquier remolque: 90-80."},{n:3,title:"El «MUY» en la antiniebla trasera",rule:"Niebla espesa, nieve fuerte, humo o polvo activan la trasera; con lluvia solo es obligatoria si es lluvia MUY intensa."},{n:4,title:"Círculo rojo amplio vs. azul concreto",rule:"Con el mismo pictograma, la prohibición roja abarca al grupo amplio (todos los agrícolas/motor); la obligación azul al subgrupo (tractores/automóviles)."},{n:5,title:"Cifra sola vs. camión dibujado",rule:"Solo el peso en la señal limita la masa real en carga (báscula). Si incluye dibujo de camión, limita la MMA de los papeles aunque vayas vacío."},{n:6,title:"Regla urbana 20 / 30 / 50 / 80",rule:"Cuenta únicamente los carriles utilizables por turismos (bus-taxi y bici no suman). Travesías parten en 50; autopistas en poblado, 80."},{n:7,title:"Amarillo intermitente deja vivo al STOP",rule:"Un semáforo amarillo intermitente equivale a apagado: obedeces la señal vertical de STOP. Solo el verde fijo lo anula."},{n:8,title:"La llave de no invadir sentido contrario",rule:"En curvas o cambios de rasante sin visibilidad, adelantar sí se permite cuando los carriles permiten hacerlo sin invadir el sentido contrario."},{n:9,title:"Peligro + velocidad en el mismo poste",rule:"Al superar el tramo de peligro se acaba únicamente el límite de velocidad; prohibido adelantar y demás restricciones siguen vigentes."},{n:10,title:"Clave de siglas ADAS: W vs. A",rule:"La W (Warning: LDW, ADDW) advierte. La A (Assist: LKA) ayuda e interviene. AEB lleva B de Brake (frena). TPMS vigila Tu Presión."},{n:11,title:"Colores de carreteras autonómicas (S-430/440/450)",rule:"Referencia del catálogo RGCir: 1.º Naranja, 2.º Marrón, 3.º Amarillo. Aviso: puede variar según comunidad autónoma."},{n:12,title:"Silbato del agente",rule:"Toques cortos y repetidos = párate. Toque largo = continúa la marcha."},{n:13,title:"Filtro anti-absolutismos",rule:"Lee dos veces las opciones con «siempre», «nunca», «todos» o «en ningún caso», y comprueba si preguntan quién pasa primero o quién cede."}],Oa={C:{title:"Permiso C — Camión rígido > 3.500 kg",icon:"truck",points:["Ruta legal: B → C (21 años, o 18 años con CAP inicial ordinario de 280 h).","Examen teórico específico: 20 preguntas, 3 opciones, 20 min, máx. 2 fallos.","Circuito cerrado (Anexo V RGCon): maniobras G (marcha atrás recta y curva), I (estacionamiento en línea) y K (aproximación a muelle).","Dimensiones: anchura 2,55 m (2,60 m frigo) · altura 4,00 m · longitud rígido 12,00 m.","Velocidades: 90 autopista/autovía · 80 convencional (−10 km/h con ADR dentro y fuera de poblado).","Distancias: 50 m fuera de poblado (>3.500 kg o >10 m) · 150 m o 6 s en túneles · Prohibido 3.er carril.","ITV: anual hasta 10 años; cada 6 meses desde los 10 años. Tasa alcohol profesional: 0,15 mg/l aire."]},"C+E":{title:"Permiso C+E — Tráiler y tren de carretera",icon:"trailer",points:["Requisito previo: poseer permiso C en vigor.","Examen teórico específico: 20 preguntas, 3 opciones, 20 min, máx. 2 fallos.","Circuito cerrado (Anexo V RGCon): maniobras G (articulado), K (muelle) y M (acoplamiento/desacoplamiento).","Desacoplar: inmovilizar y calzar → bajar patas → manguera ROJA (alimentación/frena) → manguera AMARILLA (servicio) → cable eléctrico → quinta rueda.","Acoplar: altura plato ligeramente baja → verificar mordaza/pasador → conectar AMARILLA → ROJA → cable → recoger patas → prueba suave de tracción.","Longitudes: articulado 16,50 m · tren de carretera 18,75 m · placa trasera V-6 obligatoria (>12 m).","Seguridad: evitar efecto tijera (suavidad con retardador en mojado) y balanceo/látigo (soltar gas recto)."]},CAP:{title:"CAP Mercancías — Inicial y Renovación",icon:"graduation",points:["CAP Inicial acelerado: 140 h (desde 21 años) · Ordinario: 280 h (permite C/C+E desde 18 años).","Examen oficial: 100 preguntas (75 comunes + 25 específicas), 4 opciones, 120 min. Acierto +1 · Fallo −0,5 · En blanco 0 · Aprobado ≥ 50 puntos.","Plazo: 1 año para aprobar tras acabar el curso. Código armonizado: 95.","CAP Renovación (formación continua): curso obligatorio de 35 horas cada 5 años, SIN examen final.","Paquete de Movilidad: en controles en ruta se exige el día en curso + 56 días anteriores. Descarga tarjeta: 28 días · camión: 90 días.","Documentación específica: carta de porte CMR (internacional), ATP (perecederos, ej. FRC −20 °C), ADR (panel naranja: arriba peligro / abajo ONU)."]}},R={maxContinuousMin:270,normalBreakMin:45,splitBreakFirstMin:15,splitBreakSecondMin:30,normalDailyDriveMin:540,extendedDailyDriveMin:600,maxExtendedDaysPerWeek:2,maxWeeklyDriveMin:3360,maxBiweeklyDriveMin:5400,maxReducedRestsBetweenWeekly:3,normalWeeklyRestHours:45,reducedWeeklyRestHours:24};function Z(e){const a=Math.max(0,Math.round(e)),t=Math.floor(a/60),n=a%60;return`${t} h ${String(n).padStart(2,"0")} min`}function Va(e){const a=[],t=e.splitBreak?e.breakFirstMin>=R.splitBreakFirstMin&&e.breakSecondMin>=R.splitBreakSecondMin:e.breakFirstMin>=R.normalBreakMin;let n;e.continuousDriveMin<=R.maxContinuousMin?t?n=e.splitBreak?`Pausa fraccionada válida (${e.breakFirstMin} + ${e.breakSecondMin} min, en orden ≥15 + ≥30).`:`Pausa continua válida (${e.breakFirstMin} min ≥ 45 min).`:e.splitBreak?e.breakFirstMin>=30&&e.breakSecondMin>=15&&e.breakFirstMin<45?n="Orden inválido: el fraccionamiento 30 + 15 NO es reglamentario. Debe ser al menos 15 min primero y 30 min después.":n=`Pausa fraccionada insuficiente (${e.breakFirstMin} + ${e.breakSecondMin} min). Mínimo exigido: 15 min primero y 30 min después.`:n=`Pausa insuficiente (${e.breakFirstMin} min). Mínimo: 45 min continuos (o 15 + 30 min).`:n=`Excede las 4 h 30 min máximas de conducción ininterrumpida (${Z(e.continuousDriveMin)}).`,a.push({id:"continuous_break",title:"Conducción ininterrumpida y pausa",ok:e.continuousDriveMin<=R.maxContinuousMin&&t,detail:n});let i=!0,o=`Jornada ordinaria válida (${Z(e.dailyDriveMin)} ≤ 9 h 00 min).`;e.dailyDriveMin>R.extendedDailyDriveMin?(i=!1,o=`Supera el máximo absoluto diario de 10 horas (${Z(e.dailyDriveMin)}).`):e.dailyDriveMin>R.normalDailyDriveMin&&(e.extendedDaysUsed<=R.maxExtendedDaysPerWeek?o=`Ampliación válida hasta 10 h (${e.extendedDaysUsed} de ${R.maxExtendedDaysPerWeek} usadas esta semana).`:(i=!1,o=`Excedido el cupo de ampliaciones a 10 h (${e.extendedDaysUsed} veces; máximo 2 por semana).`)),a.push({id:"daily_drive",title:"Conducción diaria",ok:i,detail:o});const s=e.weeklyDriveHours*60,l=e.weeklyDriveHours+e.prevWeekDriveHours,p=s<=R.maxWeeklyDriveMin,d=l*60<=R.maxBiweeklyDriveMin;a.push({id:"weekly_biweekly",title:"Límite semanal y bisemanal",ok:p&&d,detail:p?d?`Correcto: ${e.weeklyDriveHours} h / 56 h esta semana · ${l} h / 90 h acumuladas.`:`Excede 90 h bisemanales acumuladas (${l} h en dos semanas).`:`Excede 56 h semanales (${e.weeklyDriveHours} h).`});let r=!0,m="";e.splitDailyRest?(r=e.restFirstHours>=3&&e.restSecondHours>=9,m=r?`Descanso diario normal fraccionado válido (${e.restFirstHours} h + ${e.restSecondHours} h = ${e.restFirstHours+e.restSecondHours} h).`:`Fraccionamiento inválido (${e.restFirstHours} h + ${e.restSecondHours} h). Exige mínimo 3 h primero y 9 h después (12 h totales).`):e.restFirstHours>=11?m=`Descanso diario normal válido (${e.restFirstHours} h ≥ 11 h).`:e.restFirstHours>=9?e.reducedRestsUsed<=R.maxReducedRestsBetweenWeekly?m=`Descanso diario reducido válido (${e.restFirstHours} h; ${e.reducedRestsUsed} de 3 permitidos entre descansos semanales).`:(r=!1,m=`Excedido el límite de 3 descansos diarios reducidos entre descansos semanales (${e.reducedRestsUsed}).`):(r=!1,m=`Descanso diario insuficiente (${e.restFirstHours} h). Mínimo absoluto: 9 h (reducido) o 11 h (normal).`),a.push({id:"daily_rest",title:"Descanso diario",ok:r,detail:m});let g=!0,h="";if(e.weeklyRestHours>=R.normalWeeklyRestHours)h=`Descanso semanal normal válido (${e.weeklyRestHours} h ≥ 45 h). Debe realizarse fuera de la cabina.`;else if(e.weeklyRestHours>=R.reducedWeeklyRestHours){const x=R.normalWeeklyRestHours-e.weeklyRestHours;h=`Descanso semanal reducido (${e.weeklyRestHours} h). Compensar ${x} h juntas + otro descanso ≥ 9 h antes del fin de la 3.ª semana siguiente.`}else g=!1,h=`Descanso semanal insuficiente (${e.weeklyRestHours} h). Mínimo reducido: 24 h.`;a.push({id:"weekly_rest",title:"Descanso semanal",ok:g,detail:h});const v=a.every(x=>x.ok),k=Math.max(0,Math.min(56-e.weeklyDriveHours,90-l));return{allOk:v,checks:a,remainingBiweeklyHours:Math.max(0,90-l),remainingWeekHours:k}}const Ue=[{id:"all",label:"Todas"},{id:"peligro",label:"Peligro (P)"},{id:"prioridad",label:"Prioridad"},{id:"prohibicion",label:"Prohibición"},{id:"restriccion",label:"Restricción"},{id:"obligacion",label:"Obligación"},{id:"fin_prohibicion",label:"Fin prohib."},{id:"indicacion",label:"Indicación (S)"},{id:"paneles",label:"Paneles (S-8/9)"},{id:"obras",label:"Obras"}],Ha=Object.fromEntries(Ue.map(e=>[e.id,e.label]));function Ua(e,a){const t=e.signs||[],n=e.signsCategory||"all",i=!!e.signsOnly2025,o=de(e.signsQuery||""),s=o?o.split(/\s+/).filter(Boolean):[],l=document.createElement("div");l.className="stack-md";const p=t.filter(g=>{if(n!=="all"&&g.categoria!==n||i&&!g.es_nueva_2025)return!1;if(s.length>0){const h=de(`${g.codigo} ${g.nombre} ${g.descripcion} ${g.categoria}`);if(!s.every(v=>h.includes(v)))return!1}return!0}),d=t.filter(g=>g.es_nueva_2025).length;l.innerHTML=`
    <section class="card stack-sm">
      <div class="flex-between">
        <div>
          <h2 style="font-size:1.15rem;">Cómo leer cualquier señal (forma y color)</h2>
          <p class="xs muted">Aprende la forma primero: te ayuda a descartar opciones aunque nunca hayas visto el dibujo.</p>
        </div>
        <button type="button" class="btn btn-sm btn-primary" data-signs-quiz ${p.length<3?"disabled":""}>
          ${M.bolt}<span>Test visual (${Math.min(15,p.length)})</span>
        </button>
      </div>
      <div class="shapes-grid">
        ${Fa.map(g=>`<div class="shape-chip">
            <span class="mode-icon">${I(g.icon)}</span>
            <div>
              <div class="xs" style="font-weight:700;">${u(g.shape)} · <span class="muted">${u(g.meaning)}</span></div>
              <div class="xs muted">${u(g.example)}</div>
            </div>
          </div>`).join("")}
      </div>
    </section>

    <section class="card card-tight stack-sm">
      <div class="signs-toolbar">
        <div class="search-field">
          <span class="search-icon">${M.search}</span>
          <input id="signs-search" type="search" value="${u(e.signsQuery||"")}" placeholder="Buscar por código o nombre (ej. P-24a, jabalí, VMP, 50)…" aria-label="Buscar señales de tráfico" />
        </div>
        <button type="button" class="btn btn-sm ${i?"btn-primary":""}" data-signs-2025 aria-pressed="${i}">
          ${M.spark}<span>Solo RD 465/2025 (${d})</span>
        </button>
      </div>

      <div class="tabs signs-cat-tabs" role="tablist" aria-label="Categorías de señales">
        ${Ue.map(g=>`<button type="button" role="tab" aria-selected="${n===g.id}" class="tab-btn ${n===g.id?"active":""}" data-sign-cat="${g.id}">${u(g.label)}</button>`).join("")}
      </div>

      <div class="xs muted tabular">Mostrando ${p.length} de ${t.length} señales oficiales (SVG en Dominio Público). Toca una señal para ampliarla.</div>
    </section>

    ${p.length===0?'<div class="callout">No se encontraron señales con ese filtro. Prueba con otro código o desactiva «Solo RD 465/2025».</div>':`<div class="signs-grid">
            ${p.map(g=>`<button type="button" class="sign-card" data-sign-code="${u(g.codigo)}">
                  <div class="sign-card-top">
                    <span class="sign-code">${u(g.codigo)}</span>
                    ${g.es_nueva_2025?'<span class="count-tag accent" style="font-size:0.65rem;padding:1px 6px;">2025</span>':""}
                  </div>
                  <div class="sign-card-media">
                    <img src="./data/${u(g.imagen)}" alt="${u(g.codigo+" "+g.nombre)}" loading="lazy" decoding="async" />
                  </div>
                  <span class="sign-card-name">${u(g.nombre)}</span>
                </button>`).join("")}
          </div>`}
  `;const r=l.querySelector("#signs-search");let m=null;return r?.addEventListener("input",()=>{clearTimeout(m);const g=r.value;m=setTimeout(()=>{a.setSignsFilter({query:g})},180)}),l.querySelector("[data-signs-2025]")?.addEventListener("click",()=>{a.setSignsFilter({only2025:!i})}),l.querySelectorAll("[data-sign-cat]").forEach(g=>{g.addEventListener("click",()=>{a.setSignsFilter({category:g.dataset.signCat})})}),l.querySelector("[data-signs-quiz]")?.addEventListener("click",()=>{a.startSignsQuiz({category:n,only2025:i,count:Math.min(15,p.length)})}),l.querySelectorAll("[data-sign-code]").forEach(g=>{g.addEventListener("click",()=>{const h=t.find(v=>v.codigo===g.dataset.signCode);h&&_a(h,Ha[h.categoria]||h.categoria)})}),l}const Ga=[{id:"bases",label:"1. Bases y glosario",icon:"graduation"},{id:"senales",label:"2. Señales 2025",icon:"sign"},{id:"itv_zbe",label:"3. ITV · ZBE",icon:"doc"},{id:"velocidades",label:"4. Velocidades",icon:"speed"},{id:"puntos",label:"5. Puntos",icon:"star"},{id:"adas",label:"6. ADAS",icon:"radar"},{id:"novedades",label:"7. Novedades 2026",icon:"spark"},{id:"trucos",label:"8. 13 Trucos",icon:"bulb"},{id:"pro",label:"9. C · C+E · CAP",icon:"truck"},{id:"tacografo",label:"10. Tacógrafo UE",icon:"clock"}],Wa={continuousDriveMin:270,splitBreak:!0,breakFirstMin:15,breakSecondMin:30,dailyDriveMin:540,extendedDaysUsed:1,weeklyDriveHours:48,prevWeekDriveHours:40,splitDailyRest:!1,restFirstHours:11,restSecondHours:9,reducedRestsUsed:1,weeklyRestHours:45};function Qa(e,a){const t=e.guideTab||"bases",n=e.tachoInput||Wa,i=document.createElement("div");i.className="stack-lg",i.innerHTML=`
    <div class="stack-sm">
      <h1>Temario ordenado por nivel</h1>
      <p class="small muted">De los conceptos básicos al nivel examen. Toca cualquier <span class="term-demo">sigla subrayada</span> para ver su explicación.</p>
      <div class="tabs" id="guide-tabs" role="tablist" aria-label="Secciones del temario">
        ${Ga.map(s=>`<button type="button" role="tab" aria-selected="${t===s.id}" class="tab-btn ${t===s.id?"active":""}" data-tab="${s.id}">${I(s.icon)}<span>${u(s.label)}</span></button>`).join("")}
      </div>
    </div>
    <div id="guide-panel" class="stack-md"></div>
  `;const o=i.querySelector("#guide-panel");if(t==="bases"){const s=e.glossaryQuery||"",l=Le(s);o.innerHTML=`
      <section class="stack-sm">
        <h2>Lo esencial antes de empezar</h2>
        <div class="guide-grid">
          ${qa.map(m=>`<article class="card stack-sm">
              <div class="flex-row" style="gap:8px;">
                <span class="mode-icon">${I(m.icon)}</span>
                <h3>${u(m.title)}</h3>
              </div>
              <p class="small muted">${T(m.body)}</p>
            </article>`).join("")}
        </div>
      </section>

      <section class="stack-sm">
        <div class="flex-between">
          <h2 id="glossary-heading">Glosario de siglas y conceptos (${l.length})</h2>
          <div class="search-field" style="max-width:340px;">
            <span class="search-icon">${M.search}</span>
            <input id="glossary-search" type="search" value="${u(s)}" placeholder="Buscar sigla o descripción (MMA, freno, patinete…)" aria-label="Buscar por sigla o descripción en el glosario" />
          </div>
        </div>
        <div id="glossary-results">${Fe(l,s)}</div>
      </section>
    `;const p=o.querySelector("#glossary-search"),d=o.querySelector("#glossary-heading"),r=o.querySelector("#glossary-results");p?.addEventListener("input",()=>{const m=p.value;a.setGlossaryQuery(m,{silent:!0});const g=Le(m);d&&(d.textContent=`Glosario de siglas y conceptos (${g.length})`),r&&(r.innerHTML=Fe(g,m))})}else t==="senales"?o.appendChild(Ua(e,a)):t==="itv_zbe"?o.innerHTML=`
      <div class="guide-grid">
        ${Ba.map(s=>`<article class="card stack-sm">
            <div class="flex-row" style="gap:8px;">
              <span class="mode-icon">${I(s.icon)}</span>
              <h3>${u(s.title)}</h3>
            </div>
            <p class="small muted">${T(s.body)}</p>
          </article>`).join("")}
      </div>
    `:t==="velocidades"?o.innerHTML=`
      <div class="flex-between">
        <p class="small muted">Todas las cifras están en <strong>km/h</strong>. Tabla optimizada para verse completa en móvil sin scroll lateral.</p>
      </div>
      <div class="table-wrap speed-table-wrap">
        <table class="data-table speed-table">
          <thead>
            <tr>
              <th>Vehículo / vía</th>
              <th>Autop.</th>
              <th>Conv.</th>
              <th>Mín.</th>
            </tr>
          </thead>
          <tbody>
            ${ja.map(s=>`<tr>
                <td>
                  <span class="speed-cell-label">
                    <span class="mode-icon">${I(s.icon)}</span>
                    <span>${T(s.group)}</span>
                  </span>
                </td>
                <td class="tabular speed-num">${u(s.autopista)}</td>
                <td class="tabular speed-num">${u(s.convencional)}</td>
                <td class="speed-min muted">${u(s.minima)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="callout warn">
        <strong>Recuerda:</strong> Se suprimió el margen de +20 km/h para adelantar en convencionales. Al adelantar a ciclistas fuera de poblado (${T("RD 518/2026")}) hay que reducir al menos 20 km/h por debajo del límite de la vía. *Los cuadriciclos no ligeros no pueden ir por autopista salvo si cumplen velocidad mínima reglamentaria.
      </div>
    `:t==="puntos"?o.innerHTML=`
      <article class="card stack-sm" style="border-color:var(--accent);">
        <div class="flex-row" style="gap:8px;">
          <span class="mode-icon">${M.star}</span>
          <h2>¿Qué es el permiso por puntos?</h2>
        </div>
        <p class="small">${T(be.intro)}</p>
      </article>
      <div class="card stack-sm">
        <h3>Cómo sube y baja tu saldo</h3>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
          ${be.progression.map(s=>`<li class="small">${u(s)}</li>`).join("")}
        </ul>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:110px;">Pérdida</th>
              <th>Principales infracciones (${T("RDL 6/2015")}, Anexos II y IV)</th>
            </tr>
          </thead>
          <tbody>
            ${be.infractions.map(s=>`<tr>
                  <td><span class="count-tag ${s.pts==="6 puntos"?"danger":s.pts==="4 puntos"?"warn":""}">${u(s.pts)}</span></td>
                  <td class="small">${T(s.items)}</td>
                </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `:t==="adas"?o.innerHTML=`
      <div class="callout">
        Los sistemas <strong>${T("ADAS")}</strong> ayudan a prevenir accidentes. En el examen suelen preguntar si <strong>solo avisan</strong> o si <strong>intervienen</strong> en volante/frenos.
      </div>
      <div class="table-wrap adas-table-wrap">
        <table class="data-table adas-table">
          <thead>
            <tr>
              <th>Siglas</th>
              <th>Tipo</th>
              <th>Función</th>
            </tr>
          </thead>
          <tbody>
            ${Ia.map(s=>`<tr>
                <td><strong>${T(s.code)}</strong></td>
                <td><span class="count-tag ${s.type.includes("Interviene")?"accent":""}">${u(s.type)}</span></td>
                <td class="small muted">${u(s.desc)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    `:t==="novedades"?o.innerHTML=`
      <div class="guide-grid">
        ${Na.map(s=>`<article class="card stack-sm">
            <div class="flex-between">
              <span class="count-tag accent">${u(s.badge)}</span>
              <span class="xs muted">${u(s.kind)}</span>
            </div>
            <div class="flex-row" style="gap:8px;">
              <span class="mode-icon">${I(s.icon)}</span>
              <h3>${u(s.title)}</h3>
            </div>
            <p class="small muted">${T(s.body)}</p>
          </article>`).join("")}
      </div>
      <div class="card stack-sm">
        <h3>Fuentes oficiales consultadas (${T("BOE")} / ${T("DOUE")} / ${T("DGT")})</h3>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;">
          ${He.map(s=>`<li class="small"><a href="${u(s.url)}" target="_blank" rel="noopener noreferrer">${u(s.name)}</a> <span class="xs muted">(${u(s.status)}) — ${u(s.note)}</span></li>`).join("")}
        </ul>
      </div>
    `:t==="trucos"?o.innerHTML=`
      <p class="small muted">Reglas mnemotécnicas originales redactadas para memorizar los puntos que más se preguntan.</p>
      <div class="trick-list">
        ${za.map(s=>`<article class="trick-card">
            <div class="trick-num">${s.n}</div>
            <div class="stack-sm" style="gap:4px;">
              <strong>${u(s.title)}</strong>
              <p class="small muted">${T(s.rule)}</p>
            </div>
          </article>`).join("")}
      </div>
    `:t==="pro"?o.innerHTML=Object.values(Oa).map(s=>`<article class="card stack-sm">
          <div class="flex-row" style="gap:8px;">
            <span class="mode-icon">${I(s.icon)}</span>
            <h3>${u(s.title)}</h3>
          </div>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
            ${s.points.map(l=>`<li class="small muted">${T(l)}</li>`).join("")}
          </ul>
        </article>`).join(""):t==="tacografo"&&(o.innerHTML=Ka(n),Za(o,n,a));return i.querySelectorAll("[data-tab]").forEach(s=>{s.addEventListener("click",()=>a.setGuideTab(s.dataset.tab))}),i}function Ka(e){const a=Va(e);return`
    <div class="card stack-md">
      <div class="flex-between">
        <div>
          <h2>Simulador de Tacógrafo UE</h2>
          <p class="small muted">Comprueba una jornada frente al Reglamento (CE) 561/2006.</p>
        </div>
        <span class="count-tag ${a.allOk?"ok":"danger"}">${a.allOk?"Jornada reglamentaria":"Incumplimiento"}</span>
      </div>

      <div class="field-grid">
        <div class="field">
          <label for="tg-cont">Conducción ininterrumpida (<span class="tabular">${Z(e.continuousDriveMin)}</span>)</label>
          <input id="tg-cont" type="range" min="60" max="360" step="15" value="${e.continuousDriveMin}" data-tacho="continuousDriveMin" />
        </div>
        <div class="field">
          <label for="tg-split">Modo de pausa</label>
          <select id="tg-split" data-tacho="splitBreak">
            <option value="false" ${e.splitBreak?"":"selected"}>Pausa continua (45 min)</option>
            <option value="true" ${e.splitBreak?"selected":""}>Fraccionada (15 + 30 min)</option>
          </select>
        </div>
        <div class="field">
          <label for="tg-b1">${e.splitBreak?"1.ª pausa (min)":"Pausa continua (min)"}</label>
          <input id="tg-b1" type="number" min="0" max="120" value="${e.breakFirstMin}" data-tacho="breakFirstMin" />
        </div>
        ${e.splitBreak?`<div class="field">
                <label for="tg-b2">2.ª pausa (min)</label>
                <input id="tg-b2" type="number" min="0" max="120" value="${e.breakSecondMin}" data-tacho="breakSecondMin" />
              </div>`:`<div class="field">
                <label for="tg-ext">Días de 10 h usados esta semana (máx. 2)</label>
                <input id="tg-ext" type="number" min="0" max="7" value="${e.extendedDaysUsed}" data-tacho="extendedDaysUsed" />
              </div>`}
        <div class="field">
          <label for="tg-daily">Conducción diaria total (<span class="tabular">${Z(e.dailyDriveMin)}</span>)</label>
          <input id="tg-daily" type="range" min="180" max="690" step="15" value="${e.dailyDriveMin}" data-tacho="dailyDriveMin" />
        </div>
        ${e.splitBreak?`<div class="field">
                <label for="tg-ext">Días de 10 h usados esta semana (máx. 2)</label>
                <input id="tg-ext" type="number" min="0" max="7" value="${e.extendedDaysUsed}" data-tacho="extendedDaysUsed" />
              </div>`:""}
        <div class="field">
          <label for="tg-week">Horas semana actual (máx. 56 h)</label>
          <input id="tg-week" type="number" min="0" max="70" value="${e.weeklyDriveHours}" data-tacho="weeklyDriveHours" />
        </div>
        <div class="field">
          <label for="tg-prev">Horas semana anterior (bisemanal ≤ 90 h)</label>
          <input id="tg-prev" type="number" min="0" max="56" value="${e.prevWeekDriveHours}" data-tacho="prevWeekDriveHours" />
        </div>
        <div class="field">
          <label for="tg-rsplit">Descanso diario</label>
          <select id="tg-rsplit" data-tacho="splitDailyRest">
            <option value="false" ${e.splitDailyRest?"":"selected"}>Continuo (normal 11 h / reducido 9 h)</option>
            <option value="true" ${e.splitDailyRest?"selected":""}>Fraccionado (3 h + 9 h = 12 h)</option>
          </select>
        </div>
        <div class="field">
          <label for="tg-r1">${e.splitDailyRest?"1.er tramo descanso (h)":"Duración descanso diario (h)"}</label>
          <input id="tg-r1" type="number" min="1" max="24" value="${e.restFirstHours}" data-tacho="restFirstHours" />
        </div>
        ${e.splitDailyRest?`<div class="field">
                <label for="tg-r2">2.º tramo descanso (h)</label>
                <input id="tg-r2" type="number" min="1" max="24" value="${e.restSecondHours}" data-tacho="restSecondHours" />
              </div>`:`<div class="field">
                <label for="tg-rred">Descansos reducidos usados (máx. 3)</label>
                <input id="tg-rred" type="number" min="0" max="6" value="${e.reducedRestsUsed}" data-tacho="reducedRestsUsed" />
              </div>`}
        <div class="field">
          <label for="tg-wrest">Descanso semanal (h)</label>
          <input id="tg-wrest" type="number" min="0" max="72" value="${e.weeklyRestHours}" data-tacho="weeklyRestHours" />
        </div>
      </div>

      <div class="callout">
        Margen disponible esta semana (sin rebasar 56 h ni 90 h bisemanales): <strong class="tabular">${a.remainingWeekHours} h</strong>
      </div>

      <div class="check-list">
        ${a.checks.map(t=>`<div class="check-item ${t.ok?"ok":"fail"}">
              <span class="check-dot" aria-hidden="true">${t.ok?"✓":"✕"}</span>
              <div>
                <div class="small" style="font-weight:700;">${u(t.title)}</div>
                <div class="xs muted">${u(t.detail)}</div>
              </div>
            </div>`).join("")}
      </div>
    </div>
  `}function Za(e,a,t){e.querySelectorAll("[data-tacho]").forEach(n=>{const i=n.dataset.tacho,o=()=>{let s;n.tagName==="SELECT"?s=n.value==="true":s=Number(n.value)||0;const l={...a,[i]:s};i==="splitBreak"&&s?(l.breakFirstMin=15,l.breakSecondMin=30):i==="splitBreak"&&!s&&(l.breakFirstMin=45),i==="splitDailyRest"&&s?(l.restFirstHours=3,l.restSecondHours=9):i==="splitDailyRest"&&!s&&(l.restFirstHours=11),t.setTachoInput(l)};n.addEventListener("change",o)})}function Fe(e,a){return e.length===0?`<div class="callout">No se encontraron siglas ni descripciones para «${u(a.trim())}».</div>`:`<div class="glossary-grid">
    ${e.map(t=>`<article class="card card-tight stack-sm">
          <div class="flex-between">
            <span class="flex-row" style="gap:8px;">
              <span class="mode-icon">${I(t.icon)}</span>
              <strong>${u(t.term)}</strong>
            </span>
            <span class="count-tag">${u(t.category)}</span>
          </div>
          <div class="xs" style="font-weight:600;color:var(--accent);">${u(t.fullName)}</div>
          <p class="xs muted">${u(t.shortDef)}</p>
          ${t.example?`<p class="xs"><strong>Ej.:</strong> ${u(t.example)}</p>`:""}
        </article>`).join("")}
  </div>`}function Ja(e,a){const t=e.activeLicense,n=e.banks[t]||[],i=Oe({questions:n,licenseType:t,statsMap:e.statsMap,examHistory:e.examHistory}),o=n.filter(d=>e.statsMap[d.id]?.mastered).length,s=Ae(n,e.statsMap).length,l=e.examHistory.filter(d=>d.licenseType===t).slice(0,20),p=document.createElement("div");return p.className="stack-lg",p.innerHTML=`
    <div class="flex-between">
      <div>
        <h1>Progreso y preparación</h1>
        <p class="small muted">Los 4 criterios deben cumplirse a la vez para marcar el permiso como listo.</p>
      </div>
      <div class="license-strip" role="tablist" aria-label="Filtrar progreso por permiso">
        ${X.map(d=>{const r=d===t;return`<button type="button" role="tab" aria-selected="${r}" class="license-pill ${r?"active":""}" data-license="${d}">${u(z[d].shortName)}</button>`}).join("")}
      </div>
    </div>

    <section class="stat-strip" aria-label="Resumen de métricas">
      <div class="stat-cell">
        <div class="xs muted">Preparación</div>
        <div class="stat-cell-val tabular">${i.score}%</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Dominadas (3 seguidas)</div>
        <div class="stat-cell-val tabular">${o} / ${n.length}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Pendientes de repaso</div>
        <div class="stat-cell-val tabular">${s}</div>
      </div>
      <div class="stat-cell">
        <div class="xs muted">Racha de estudio</div>
        <div class="stat-cell-val tabular">${e.studyStreak?.count||0} d</div>
      </div>
    </section>

    <section class="stack-sm">
      <div class="flex-between">
        <h2>Índice de preparación (${u(z[t].name)})</h2>
        <span class="count-tag ${i.ready?"ok":"warn"}">${i.ready?"Listo para examen":"En progreso"}</span>
      </div>
      <div class="guide-grid">
        ${i.criteria.map(d=>`<div class="criteria-card">
              <div class="flex-between">
                <strong>${u(d.label)}</strong>
                <span class="count-tag ${d.met?"ok":""} tabular">${u(d.valueText)}</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill ${d.met?"ok":""}" style="width:${d.progress}%"></div>
              </div>
              <div class="flex-between xs muted">
                <span>${u(d.detail)}</span>
                <span>Objetivo: ${u(d.targetText)}</span>
              </div>
            </div>`).join("")}
      </div>
    </section>

    <section class="stack-sm">
      <h2>Dominio por bloque</h2>
      <div class="topic-list">
        ${i.topicStats.map(d=>{const r=d.attempts===0?"":d.accuracyPct>=88?"ok":d.accuracyPct>=70?"warn":"danger";return`<div class="criteria-card">
              <div class="flex-between">
                <span class="topic-title">${u(d.label)}</span>
                <span class="count-tag ${r} tabular">${d.attempts>0?`${d.accuracyPct}%`:"Sin datos"}</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill ${r}" style="width:${d.attempts>0?d.accuracyPct:0}%"></div>
              </div>
              <span class="xs muted tabular">${d.correct} aciertos de ${d.attempts} intentos (${d.answeredUnique}/${d.total} únicas)</span>
            </div>`}).join("")}
      </div>
    </section>

    <section class="stack-sm">
      <h2>Historial de tests (${u(z[t].shortName)})</h2>
      ${l.length===0?`<div class="callout">Todavía no has completado ningún test para ${u(z[t].name)}. Empieza con un simulacro o test rápido desde Inicio.</div>`:`<div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Modo</th>
                    <th>Resultado</th>
                    <th>Tiempo</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  ${l.map(d=>{const r=d.scoringType==="points"?`${d.score} pts`:`${d.errors} ${d.errors===1?"fallo":"fallos"} (${d.accuracyPct}%)`;return`<tr>
                        <td class="small tabular">${u(Aa(d.finishedAt))}</td>
                        <td class="small">${u(d.title)}</td>
                        <td class="small tabular"><strong>${u(r)}</strong></td>
                        <td class="small tabular">${u(ge(d.elapsedSeconds||0))}</td>
                        <td><span class="count-tag ${d.passed?"ok":"danger"}">${d.passed?"APTO":"NO APTO"}</span></td>
                      </tr>`}).join("")}
                </tbody>
              </table>
            </div>`}
    </section>
  `,p.querySelectorAll("[data-license]").forEach(d=>{d.addEventListener("click",()=>a.selectLicense(d.dataset.license))}),p}function Ya(e,a){const t=Me(),n=$a(),i=e.manifest||{},o=!!window.ApruebAppAndroid,s=document.createElement("div");return s.className="stack-lg",s.innerHTML=`
    <div class="stack-sm">
      <h1>Ajustes y datos</h1>
      <p class="small muted">ApruebApp funciona offline-first: tu progreso nunca sale de tu dispositivo.</p>
    </div>

    <section class="card stack-sm">
      <h2>Apariencia y accesibilidad</h2>
      <div class="setting-row">
        <div>
          <strong>Tema visual</strong>
          <div class="xs muted">El modo Noche reduce la luz azul para estudiar con poca luz.</div>
        </div>
        <div class="seg-group" role="radiogroup" aria-label="Elegir tema visual">
          ${[["light","Claro"],["dark","Oscuro"],["night","Noche"]].map(([l,p])=>`<button type="button" class="seg-btn ${t===l?"active":""}" role="radio" aria-checked="${t===l}" data-set-theme="${l}">${p}</button>`).join("")}
        </div>
      </div>

      <div class="setting-row">
        <div>
          <strong>Tamaño de texto</strong>
          <div class="xs muted">Aumenta la legibilidad de enunciados y explicaciones.</div>
        </div>
        <div class="seg-group" role="radiogroup" aria-label="Tamaño de texto">
          <button type="button" class="seg-btn ${n==="normal"?"active":""}" data-font="normal">Normal</button>
          <button type="button" class="seg-btn ${n==="large"?"active":""}" data-font="large">Grande</button>
        </div>
      </div>
    </section>

    <section class="card stack-sm">
      <h2>Actualizaciones (GitHub Releases)</h2>
      <div class="setting-row">
        <div>
          <strong>Versión del banco local: v${u(i.schema_version||J)}</strong>
          <div class="xs muted">
            ${u(String(i.total_questions||311))} preguntas · ${u(String((e.signs||[]).length))} señales RD 465/2025 · App v${xe} · ${ue}
          </div>
          ${e.syncStatusText?`<div class="xs" style="margin-top:6px;color:var(--accent);font-weight:600;">${u(e.syncStatusText)}</div>`:""}
        </div>
        <button type="button" class="btn btn-primary" data-action="sync" ${e.syncing?"disabled":""}>
          ${e.syncing?"Comprobando…":"Buscar actualizaciones"}
        </button>
      </div>
      ${e.availableAppUpdate?.available?`<div class="callout ok flex-between">
              <div>
                <strong>Nueva APK disponible: v${u(e.availableAppUpdate.version)}</strong>
                <div class="xs muted">Actualiza la app para instalar las últimas mejoras y señales.</div>
              </div>
              <a class="btn btn-sm btn-primary" href="${u(e.availableAppUpdate.apkUrl)}" target="_blank" rel="noopener noreferrer">Descargar APK v${u(e.availableAppUpdate.version)}</a>
            </div>`:""}
      <div class="xs muted">
        Las actualizaciones validan integridad SHA-256 antes de guardarse y no borran tu historial ni tus rachas.
      </div>
    </section>

    <section class="card stack-sm">
      <h2>Respaldo y plataformas</h2>
      <div class="setting-row">
        <div>
          <strong>Exportar / Importar progreso</strong>
          <div class="xs muted">Mueve tu progreso entre Web y Android mediante un archivo JSON local.</div>
        </div>
        <div class="flex-row">
          <button type="button" class="btn btn-sm" data-action="export">Exportar JSON</button>
          <label class="btn btn-sm" style="cursor:pointer;">
            Importar JSON
            <input type="file" accept="application/json,.json" data-action="import-file" hidden />
          </label>
        </div>
      </div>

      ${o?`<div class="setting-row">
              <div>
                <strong>Aplicación Android</strong>
                <div class="xs muted">Estás usando la versión APK nativa offline-first.</div>
              </div>
              <div class="flex-row">
                <span class="count-tag ok">v${xe}</span>
                <a class="btn btn-sm" href="${ne}" target="_blank" rel="noopener noreferrer">Releases</a>
              </div>
            </div>`:`<div class="setting-row">
              <div>
                <strong>Instalar app (PWA o Android APK)</strong>
                <div class="xs muted">Accede offline desde la pantalla de inicio o descarga la APK directamente desde GitHub Releases.</div>
              </div>
              <div class="flex-row">
                ${e.installPromptEvent?'<button type="button" class="btn btn-sm btn-primary" data-action="install-pwa">Instalar PWA</button>':""}
                <a class="btn btn-sm btn-primary" href="${Qe}" target="_blank" rel="noopener noreferrer">Descargar APK</a>
                <a class="btn btn-sm" href="${ne}" target="_blank" rel="noopener noreferrer">Releases</a>
              </div>
            </div>`}

      <div class="setting-row">
        <div>
          <strong>Reiniciar progreso local</strong>
          <div class="xs muted">Borra estadísticas, repetición espaciada e historial de simulacros.</div>
        </div>
        <button type="button" class="btn btn-sm btn-danger" data-action="reset">Borrar progreso</button>
      </div>
    </section>

    <section class="card stack-sm">
      <h2>Aviso legal, privacidad (RGPD) y fuentes</h2>
      <p class="small muted">
        <strong>Proyecto independiente:</strong> ApruebApp no está afiliada, patrocinada ni vinculada oficialmente a la Dirección General de Tráfico (DGT) ni a ningún organismo público.
      </p>
      <p class="small muted">
        <strong>Banco propio:</strong> Las preguntas, explicaciones y trucos mnemotécnicos son redacción original basada en la legislación española y europea vigente. Las preguntas oficiales de examen no son de dominio público.
      </p>
      <p class="small muted">
        <strong>Privacidad y RGPD:</strong> No usamos cookies de seguimiento, analítica externa ni cuentas obligatorias. Todo el progreso se guarda exclusivamente en tu dispositivo (IndexedDB / almacenamiento local). La única conexión opcional se produce al pulsar «Buscar actualizaciones» contra GitHub Releases.
      </p>
      <p class="small muted">
        <strong>Licencia:</strong> Código publicado bajo licencia MIT.
      </p>
      <hr class="divider" />
      <div class="xs muted"><strong>Fuentes normativas:</strong></div>
      <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;">
        ${He.map(l=>`<li class="xs"><a href="${u(l.url)}" target="_blank" rel="noopener noreferrer">${u(l.name)}</a></li>`).join("")}
      </ul>
    </section>
  `,s.querySelectorAll("[data-set-theme]").forEach(l=>{l.addEventListener("click",()=>a.setTheme(l.dataset.setTheme))}),s.querySelectorAll("[data-font]").forEach(l=>{l.addEventListener("click",()=>a.setFontScale(l.dataset.font))}),s.querySelector('[data-action="sync"]')?.addEventListener("click",a.syncUpdates),s.querySelector('[data-action="export"]')?.addEventListener("click",a.exportData),s.querySelector('[data-action="import-file"]')?.addEventListener("change",l=>{const p=l.target.files?.[0];p&&a.importData(p),l.target.value=""}),s.querySelector('[data-action="install-pwa"]')?.addEventListener("click",a.installPwa),s.querySelector('[data-action="reset"]')?.addEventListener("click",a.resetProgress),s}const qe=[{id:"inicio",label:"Inicio",icon:M.home},{id:"temario",label:"Temario",icon:M.book},{id:"progreso",label:"Progreso",icon:M.chart},{id:"ajustes",label:"Ajustes",icon:M.settings}],c={route:"inicio",activeLicense:"B",quickCount:10,guideTab:"bases",glossaryQuery:"",signs:[],signsCategory:"all",signsOnly2025:!1,signsQuery:"",tachoInput:null,banks:{B:[],C:[],"C+E":[],CAP:[]},manifest:null,statsMap:{},examHistory:[],studyStreak:{count:0,lastDay:null},session:null,syncing:!1,syncStatusText:"",availableAppUpdate:null,installPromptEvent:null};let ie=null,Y=!1;const Q=document.getElementById("app");function j(){ie&&(clearInterval(ie),ie=null)}function Xa(){j();const e=c.session;!e||e.result||!e.exam.durationSeconds||(ie=setInterval(()=>{if(!c.session||c.session.result){j();return}c.session.elapsedSeconds+=1,c.session.remainingSeconds=Math.max(0,c.session.exam.durationSeconds-c.session.elapsedSeconds);const a=document.getElementById("exam-timer");if(a){const t=a.querySelector("span");t&&(t.textContent=ge(c.session.remainingSeconds)),a.classList.toggle("urgent",c.session.remainingSeconds<=180)}c.session.remainingSeconds===0&&(j(),N("Tiempo finalizado. Corrigiendo tu simulacro…"),Ge())},1e3))}function ye(e){const a=e.startsWith("#")?e:`#${e}`;location.hash!==a&&(Y=!0,history.pushState(null,"",a),setTimeout(()=>{Y=!1},0))}function et(e){const a=e.startsWith("#")?e:`#${e}`;location.hash!==a&&(Y=!0,history.replaceState(null,"",a),setTimeout(()=>{Y=!1},0))}function at(){const e={},a=["#guide-tabs",".signs-cat-tabs",".license-strip"];for(const t of a){const n=document.querySelector(t);n&&(e[t]=n.scrollLeft)}return e}function tt(e,a=!1){for(const[t,n]of Object.entries(e)){const i=document.querySelector(t);if(i&&(i.scrollLeft=n,a)){const o=i.querySelector(".active");if(o){const s=o.offsetLeft-i.clientWidth/2+o.offsetWidth/2;i.scrollTo({left:Math.max(0,s),behavior:"smooth"})}}}}async function fe(e="inicio"){const a=c.session;if(!a||a.result)return j(),c.session=null,F.navigate(e),!0;const t=Object.keys(a.answers).length;return t===0?(j(),c.session=null,N("Has salido de la prueba."),F.navigate(e),!0):await Ce({title:"¿Salir de la prueba en curso?",message:`Perderás el progreso de este intento (${t} ${t===1?"respuesta":"respuestas"} sin corregir).`,confirmText:"Salir y descartar",cancelText:"Seguir en la prueba",danger:!0})?(j(),c.session=null,N("Prueba descartada."),F.navigate(e),!0):!1}function st(e){const a=Me(),t=c.route==="test"&&!!c.session,n=document.createDocumentFragment(),i=document.createElement("header");i.className="topbar",i.innerHTML=`
    <div class="topbar-inner">
      <button type="button" class="brand" data-nav="inicio" aria-label="ApruebApp Inicio">
        <img src="./icons/icon.svg" alt="" class="brand-mark" width="34" height="34" />
        <span class="brand-name">ApruebApp</span>
      </button>

      <nav class="desktop-nav" aria-label="Navegación principal">
        ${qe.map(s=>`<button type="button" class="nav-link ${c.route===s.id?"active":""}" data-nav="${s.id}" ${c.route===s.id?'aria-current="page"':""}>
            ${s.icon}<span>${s.label}</span>
          </button>`).join("")}
      </nav>

      <div class="topbar-actions">
        <div class="theme-switch" role="group" aria-label="Cambiar modo de color">
          <button type="button" class="theme-btn ${a==="light"?"active":""}" data-theme-pick="light" aria-label="Modo claro" aria-pressed="${a==="light"}" title="Claro">
            ${M.sun}<span class="label">Claro</span>
          </button>
          <button type="button" class="theme-btn ${a==="dark"?"active":""}" data-theme-pick="dark" aria-label="Modo oscuro" aria-pressed="${a==="dark"}" title="Oscuro">
            ${M.moon}<span class="label">Oscuro</span>
          </button>
          <button type="button" class="theme-btn ${a==="night"?"active":""}" data-theme-pick="night" aria-label="Modo noche" aria-pressed="${a==="night"}" title="Noche (sin luz azul)">
            ${M.lamp}<span class="label">Noche</span>
          </button>
        </div>
      </div>
    </div>
  `;const o=document.createElement("main");if(o.id="main-content",o.className=`main-content ${t?"exam-mode":""}`,o.appendChild(e),n.appendChild(i),n.appendChild(o),!t){const s=document.createElement("nav");s.className="bottom-nav",s.setAttribute("aria-label","Navegación móvil"),s.innerHTML=qe.map(l=>`<button type="button" class="bottom-nav-btn ${c.route===l.id?"active":""}" data-nav="${l.id}" ${c.route===l.id?'aria-current="page"':""}>
        ${l.icon}<span>${l.label}</span>
      </button>`).join(""),n.appendChild(s)}return n}const F={navigate(e){e!=="test"&&j(),c.route=e,ye(e),E(),window.scrollTo({top:0,behavior:"auto"})},async selectLicense(e){X.includes(e)&&(c.activeLicense=e,await Se("active_license",e),E({centerTabs:!0}))},setQuickCount(e){c.quickCount=e,E()},setGuideTab(e){c.guideTab=e,E({centerTabs:!0})},setGlossaryQuery(e,a={}){c.glossaryQuery=e,a.silent||E({focusId:"glossary-search"})},setSignsFilter({category:e,only2025:a,query:t}){e!==void 0&&(c.signsCategory=e),a!==void 0&&(c.signsOnly2025=a),t!==void 0&&(c.signsQuery=t),E({centerTabs:e!==void 0,focusId:t!==void 0?"signs-search":null})},setTachoInput(e){c.tachoInput=e,E()},setTheme(e){Be(e),E()},setFontScale(e){wa(e),E()},startExam({licenseType:e,mode:a,topic:t=null,count:n=null}){const i=c.banks[e]||[];if(i.length===0){N("No hay preguntas cargadas para este permiso.");return}const o=pa({questions:i,licenseType:e,mode:a,topic:t,count:n,statsMap:c.statsMap});if(o.questions.length===0){N("No hay preguntas disponibles para este modo.");return}c.activeLicense=e,c.session={exam:o,config:{type:"exam",licenseType:e,mode:a,topic:t,count:n},answers:{},flagged:{},currentIndex:0,elapsedSeconds:0,remainingSeconds:o.durationSeconds,result:null,reviewFilter:"all"},c.route="test",ye("test"),Xa(),E(),window.scrollTo({top:0,behavior:"auto"})},startSignsQuiz({category:e="all",only2025:a=!1,count:t=15}){if(!c.signs||c.signs.length<3){N("Catálogo de señales no disponible.");return}const n=fa({signs:c.signs,category:e,only2025:a,count:t});if(n.questions.length===0){N("No hay señales para este filtro.");return}c.session={exam:n,config:{type:"signs",category:e,only2025:a,count:t},answers:{},flagged:{},currentIndex:0,elapsedSeconds:0,remainingSeconds:0,result:null,reviewFilter:"all"},c.route="test",ye("test"),E(),window.scrollTo({top:0,behavior:"auto"})},async syncUpdates(){if(c.syncing)return;c.syncing=!0,c.syncStatusText="Comprobando…",E();const e=await ya({onProgress:a=>{c.syncStatusText=a,E()}});if(c.syncing=!1,c.syncStatusText=e.message,c.availableAppUpdate=e.appUpdate?.available?e.appUpdate:null,e.status==="updated"&&e.downloadedBanks){for(const[a,t]of Object.entries(e.downloadedBanks))c.banks[a]=t;c.manifest=await we()||c.manifest}N(e.message),E()},async exportData(){const e=await na(),a=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),t=URL.createObjectURL(a),n=document.createElement("a");n.href=t,n.download=`apruebapp-progreso-${W()}.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3),N("Respaldo JSON descargado.")},async importData(e){try{const a=await e.text(),t=JSON.parse(a);await ra(t),c.statsMap=await Ne(),c.examHistory=await je(),c.studyStreak=await ce("study_streak",{count:0,lastDay:null}),N("Progreso importado correctamente."),E()}catch(a){N(a?.message||"Error al importar el archivo JSON.")}},async installPwa(){const e=c.installPromptEvent;e&&(e.prompt(),await e.userChoice,c.installPromptEvent=null,E())},async resetProgress(){await Ce({title:"¿Borrar todo el progreso?",message:"Se eliminarán tus estadísticas de aciertos, repetición espaciada e historial de simulacros guardados en este dispositivo.",confirmText:"Borrar todo",cancelText:"Cancelar",danger:!0})&&(await ia(),c.statsMap={},c.examHistory=[],c.studyStreak={count:0,lastDay:null},N("Progreso reiniciado."),E())}};async function Ge(){const e=c.session;if(!e||e.result)return;j();const a=ma({exam:e.exam,answers:e.answers,elapsedSeconds:e.elapsedSeconds||Math.max(1,e.exam.durationSeconds-e.remainingSeconds)});e.result=a;const t=new Date;if(!e.exam.skipGlobalStats){const o=[];for(const s of a.details){if(!s.isAnswered&&!e.exam.blind)continue;const l=c.statsMap[s.questionId],p=da(l,s.questionId,s.isCorrect,t);c.statsMap[s.questionId]=p,o.push(p)}o.length>0&&await sa(o),await oa(a),c.examHistory=[a,...c.examHistory]}const n=W(t),i=la(c.studyStreak,n);c.studyStreak=i,await Se("study_streak",i),E(),window.scrollTo({top:0,behavior:"auto"})}const H={onAnswer(e,a){const t=c.session;!t||t.result||!t.exam.blind&&t.answers[e]!==void 0||(t.answers[e]=a,E())},onPrev(){!c.session||c.session.currentIndex<=0||(c.session.currentIndex-=1,E())},onNext(){c.session&&c.session.currentIndex<c.session.exam.questions.length-1&&(c.session.currentIndex+=1,E())},onJump(e){c.session&&(c.session.currentIndex=Math.max(0,Math.min(c.session.exam.questions.length-1,e)),E())},onToggleFlag(e){c.session&&(c.session.flagged[e]=!c.session.flagged[e],E())},async onFinish(){const e=c.session;if(!e)return;const a=e.exam.questions.length-Object.keys(e.answers).length;a>0&&e.exam.blind&&!await Ce({title:"¿Finalizar con preguntas sin responder?",message:`Te quedan ${a} pregunta(s) en blanco. En modo simulacro cuentan como fallo al corregir.`,confirmText:"Corregir ahora",cancelText:"Volver a revisar"})||Ge()},onExit(){fe("inicio")},onExitConfirmed(){j(),c.session=null,F.navigate("inicio")},onRetry(){const e=c.session?.config;e&&(e.type==="signs"?F.startSignsQuiz(e):F.startExam(e))},onSetReviewFilter(e){c.session&&(c.session.reviewFilter=e,E())}};function E(e={}){if(!Q)return;const a=at();let t;if(c.route==="test"&&c.session?t=Ra(c.session,H):c.route==="temario"?t=Qa(c,F):c.route==="progreso"?t=Ja(c,F):c.route==="ajustes"?t=Ya(c,F):(c.route="inicio",t=Pa(c,F)),Q.innerHTML="",Q.appendChild(st(t)),tt(a,!!e.centerTabs),e.focusId){const n=document.getElementById(e.focusId);if(n){n.focus();const i=n.value?.length||0;try{n.setSelectionRange(i,i)}catch{}}}Q.querySelectorAll("[data-nav]").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.nav;if(c.route==="test"&&c.session&&!c.session.result&&i!=="test"){fe(i);return}c.route==="test"&&c.session?.result&&(j(),c.session=null),F.navigate(i)})}),Q.querySelectorAll("[data-theme-pick]").forEach(n=>{n.addEventListener("click",()=>F.setTheme(n.dataset.themePick))})}document.addEventListener("click",e=>{const a=e.target.closest?.("[data-term]");a&&(e.preventDefault(),e.stopPropagation(),Ta(a.dataset.term))});window.addEventListener("keydown",e=>{if(ze())return;const a=c.session;if(c.route!=="test"||!a||a.result)return;const t=document.activeElement?.tagName;if(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")return;const n=a.exam.questions[a.currentIndex];if(n)if(["1","2","3","4"].includes(e.key)){const i=n.options[Number(e.key)-1];i&&H.onAnswer(n.id,i.key)}else e.key==="ArrowRight"?H.onNext():e.key==="ArrowLeft"?H.onPrev():e.key.toLowerCase()==="f"?H.onToggleFlag(n.id):e.key==="Enter"&&(a.currentIndex<a.exam.questions.length-1?H.onNext():H.onFinish())});window.__apruebappHandleBack=()=>ze()?(U(),!0):c.route==="test"&&c.session?(c.session.result?H.onExitConfirmed():fe("inicio"),!0):c.route!=="inicio"?(F.navigate("inicio"),!0):!1;window.addEventListener("hashchange",()=>{if(Y)return;const e=location.hash.replace("#","")||"inicio";if(c.route==="test"&&c.session&&!c.session.result&&e!=="test"){et("test"),fe(["inicio","temario","progreso","ajustes"].includes(e)?e:"inicio");return}["inicio","temario","progreso","ajustes"].includes(e)&&(c.route==="test"&&c.session?.result&&(j(),c.session=null),c.route=e,E())});window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),c.installPromptEvent=e,c.route==="ajustes"&&E()});async function ot(){Sa();const e=location.hash.replace("#","");["inicio","temario","progreso","ajustes"].includes(e)&&(c.route=e);const[{banks:a,manifest:t},n,i,o,s,l]=await Promise.all([ea(),Ne(),je(),ce("active_license","B"),ce("study_streak",{count:0,lastDay:null}),fetch("./data/senales_espana_2025.json").then(d=>d.ok?d.json():[]).catch(()=>[])]);c.banks=a,c.manifest=t,c.statsMap=n,c.examHistory=i,c.activeLicense=z[o]?o:"B",c.studyStreak=s,c.signs=Array.isArray(l)?l:[],E({centerTabs:!0});const p=location.hostname==="appassets.androidplatform.net";"serviceWorker"in navigator&&!p&&!window.ApruebAppAndroid&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}ot();
