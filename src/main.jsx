import React,{useEffect,useMemo,useRef,useState} from 'react';
import{createRoot}from'react-dom/client';
import'./style.css';

const CATALOG=[
['Sentadilla goblet','Piernas','Mancuernas','Fuerza','Sujeta una mancuerna cerca del pecho. Baja llevando la cadera atrás y mantén los pies apoyados.'],
['Sentadilla a banco','Piernas','Peso corporal','Fuerza','Lleva la cadera hacia el banco con control y vuelve a subir empujando el suelo.'],
['Sentadilla con barra en rack','Piernas','Power Rack 900, Barra y discos','Fuerza','Coloca la barra de forma estable y utiliza los seguros del rack. Empieza con carga ligera y supervisión.'],
['Peso muerto rumano con mancuernas','Piernas','Mancuernas','Fuerza','Flexiona ligeramente las rodillas y lleva la cadera atrás manteniendo la espalda neutra.'],
['Puente de glúteos','Glúteos','Esterilla','Fuerza','Tumbado boca arriba, apoya los pies y eleva la pelvis sin arquear la zona lumbar.'],
['Zancada atrás asistida','Piernas','Peso corporal','Fuerza','Da un paso atrás corto, baja hasta donde controles y utiliza apoyo si lo necesitas.'],
['Extensión de rodilla','Cuádriceps','Banco con accesorios de piernas','Fuerza','Extiende las rodillas de forma controlada, sin bloquearlas con fuerza.'],
['Curl femoral','Isquiotibiales','Banco con accesorios de piernas','Fuerza','Flexiona las rodillas lentamente y controla también la vuelta.'],
['Elevación de gemelos','Gemelos','Peso corporal','Fuerza','Sube sobre las puntas de los pies y baja despacio.'],
['Press de pecho con mancuernas','Pecho','Banco, Mancuernas','Fuerza','Empuja las mancuernas sobre el pecho manteniendo las muñecas alineadas.'],
['Press de banca con barra','Pecho','Banco, Barra y discos','Fuerza','Mantén los pies apoyados y baja la barra con control. Usa soportes y supervisión.'],
['Flexiones inclinadas','Pecho','Peso corporal','Fuerza','Apoya las manos en una superficie estable y acerca el pecho manteniendo el cuerpo alineado.'],
['Aperturas con mancuernas','Pecho','Banco, Mancuernas','Fuerza','Con codos ligeramente flexionados, abre los brazos sin bajar más de lo cómodo.'],
['Remo con mancuerna','Espalda','Mancuernas','Fuerza','Apoya una mano, lleva el codo hacia la cadera y evita girar el tronco.'],
['Remo con barra','Espalda','Barra y discos','Fuerza','Inclina el tronco desde la cadera y lleva la barra hacia el abdomen con control.'],
['Pullover con mancuerna','Espalda','Banco, Mancuernas','Fuerza','Mueve la mancuerna en un arco cómodo, manteniendo el abdomen activo.'],
['Pájaros con mancuernas','Hombros','Mancuernas','Fuerza','Inclina ligeramente el tronco y abre los brazos sin impulso.'],
['Press de hombros sentado','Hombros','Banco, Mancuernas','Fuerza','Empuja las mancuernas hacia arriba sin arquear la espalda.'],
['Elevaciones laterales','Hombros','Mancuernas','Fuerza','Eleva los brazos hasta una altura cómoda, con poco peso y sin balanceo.'],
['Curl de bíceps','Bíceps','Mancuernas','Fuerza','Flexiona los codos manteniéndolos cerca del cuerpo.'],
['Curl martillo','Bíceps','Mancuernas','Fuerza','Sube las mancuernas con las palmas enfrentadas y sin mover el tronco.'],
['Extensión de tríceps tumbado','Tríceps','Banco, Mancuernas','Fuerza','Flexiona los codos llevando las mancuernas junto a la cabeza y extiende con control.'],
['Extensión de tríceps por encima de cabeza','Tríceps','Mancuernas','Fuerza','Sujeta una mancuerna con ambas manos y extiende los codos sin forzar.'],
['Plancha sobre rodillas','Core','Esterilla','Fuerza','Apoya antebrazos y rodillas, mantén el abdomen activo y respira con normalidad.'],
['Plancha frontal','Core','Esterilla','Fuerza','Mantén el cuerpo alineado apoyado en antebrazos y pies; detente si pierdes la postura.'],
['Bird-dog','Core','Esterilla','Movilidad','A cuatro apoyos, extiende brazo y pierna contrarios sin girar la pelvis.'],
['Dead bug','Core','Esterilla','Fuerza','Tumbado boca arriba, alterna brazo y pierna contrarios manteniendo la zona lumbar estable.'],
['Crunch corto','Core','Esterilla','Fuerza','Eleva suavemente hombros y parte alta de la espalda sin tirar del cuello.'],
['Paseo del granjero','Cuerpo completo','Mancuernas','Fuerza','Camina con dos mancuernas ligeras, tronco erguido y pasos controlados.'],
['Elíptica suave','Cardio','Elíptica','Cardio','Mantén un ritmo que te permita hablar y aumenta el tiempo gradualmente.'],
['Marcha en el sitio','Cardio','Peso corporal','Cardio','Marcha a ritmo cómodo moviendo brazos y manteniendo espacio libre alrededor.'],
['Step touch lateral','Cardio','Peso corporal','Cardio','Da pasos laterales alternos con ritmo cómodo y sin saltos.'],
['Shadow boxing suave','Cardio','Peso corporal','Cardio','Alterna golpes al aire sin bloquear codos ni girar bruscamente.'],
['Movilidad de hombros','Movilidad','Peso corporal','Movilidad','Realiza círculos lentos de hombros dentro de un rango cómodo.'],
['Gato-vaca','Movilidad','Esterilla','Movilidad','A cuatro apoyos, alterna suavemente redondear y extender la espalda.'],
['Rotación torácica en suelo','Movilidad','Esterilla','Movilidad','De lado, abre el brazo superior siguiendo la mano sin forzar el giro.'],
['Estiramiento dinámico de cadera','Movilidad','Esterilla','Movilidad','Alterna movimientos suaves de cadera, sin rebotes ni dolor.'],
['Elevación de rodillas suave','Cardio','Peso corporal','Cardio','Eleva rodillas alternas a una altura cómoda, sin impacto.'],
['Sentarse y levantarse','Piernas','Banco','Fuerza','Practica levantarte de una silla estable y volver a sentarte despacio.'],
['Remo inclinado con dos mancuernas','Espalda','Mancuernas','Fuerza','Inclina la cadera y lleva ambos codos atrás manteniendo el tronco estable.'],
['Press de suelo con mancuernas','Pecho','Mancuernas, Esterilla','Fuerza','Tumbado en el suelo, empuja las mancuernas y apoya suavemente los brazos al bajar.'],
['Abducción de cadera tumbado','Glúteos','Esterilla','Fuerza','De lado, eleva la pierna superior sin girar la pelvis.'],
['Clamshell','Glúteos','Esterilla','Fuerza','De lado y con rodillas flexionadas, abre la rodilla superior manteniendo los pies juntos.'],
['Superman alterno','Espalda','Esterilla','Fuerza','Boca abajo, eleva brazo y pierna contrarios suavemente, sin hiperextender.'],
['Paseo lateral sin banda','Glúteos','Peso corporal','Fuerza','Flexiona ligeramente las rodillas y da pasos laterales cortos y controlados.'],
['Caminata cómoda','Cardio','Sin material','Cardio','Camina a un ritmo sostenible y aumenta el tiempo según te adaptes.'],
['Respiración diafragmática','Recuperación','Esterilla','Movilidad','Tumbado o sentado, respira despacio sin forzar y relaja hombros.'],
['Equilibrio a una pierna asistido','Equilibrio','Peso corporal','Movilidad','Sujétate a un apoyo estable y mantén unos segundos cada lado.'],
['Elevación de brazos en pared','Movilidad','Sin material','Movilidad','Desliza los brazos por la pared dentro de un recorrido cómodo.'],
['Buenos días sin carga','Piernas','Peso corporal','Fuerza','Lleva la cadera atrás con rodillas ligeramente flexionadas y espalda neutra.']
].map((x,i)=>({id:i+1,name:x[0],muscle:x[1],equipment:x[2].split(', '),type:x[3],tip:x[4],sets:x[3]==='Cardio'?1:2,reps:x[3]==='Cardio'?'8–15 min':x[3]==='Movilidad'?'6–10 repeticiones':'8–12 repeticiones'}));


const DAYS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
const DEFAULT_EQUIP=['Power Rack 900','Banco','Banco con accesorios de piernas','Barra y discos','Mancuernas','Esterilla','Elíptica'];
const DEFAULT_CONFIG={days:['Lunes','Miércoles','Viernes'],types:['Fuerza','Cardio','Movilidad'],minutes:40,level:'Principiante',goal:'Mejorar condición física'};
const initialPlan=[1,10,14,4,24,30].map(id=>CATALOG.find(e=>e.id===id));
function App(){
 const [tab,setTab]=useState('Inicio');
 const [equipment,setEquipment]=useState(()=>JSON.parse(localStorage.getItem('mg_equipment')||'null')||DEFAULT_EQUIP);
 const [config,setConfig]=useState(()=>JSON.parse(localStorage.getItem('mg_config')||'null')||DEFAULT_CONFIG);
 const [plan,setPlan]=useState(()=>JSON.parse(localStorage.getItem('mg_plan')||'null')||initialPlan);
 const [custom,setCustom]=useState(()=>JSON.parse(localStorage.getItem('mg_custom')||'[]'));
 const [weights,setWeights]=useState(()=>JSON.parse(localStorage.getItem('mg_weights')||'[]'));
 const [exerciseLoads,setExerciseLoads]=useState(()=>JSON.parse(localStorage.getItem('mg_exercise_loads')||'{}'));
 const [history,setHistory]=useState(()=>JSON.parse(localStorage.getItem('mg_history')||'[]'));
 const [circuits,setCircuits]=useState(()=>JSON.parse(localStorage.getItem('mg_circuits')||'[]'));
 const [circuitDraft,setCircuitDraft]=useState(()=>JSON.parse(localStorage.getItem('mg_circuit_draft')||'null')||{name:'Mi circuito',rounds:3,roundRest:90,countdown:10,items:[]});
 const [circuitRun,setCircuitRun]=useState({active:false,phase:'ready',index:0,round:1,left:0});
 const audioRef=useRef(null); const circuitSavedRef=useRef(false);
 const [completedSets,setCompletedSets]=useState({});
 const [sessionStarted,setSessionStarted]=useState(false);
 const [sessionStartedAt,setSessionStartedAt]=useState(null);
 const [bodyWeight,setBodyWeight]=useState(''); const [newItem,setNewItem]=useState('');
 const [search,setSearch]=useState(''); const [filterType,setFilterType]=useState('Todos'); const [filterMuscle,setFilterMuscle]=useState('Todos');
 const [chooser,setChooser]=useState(null); const [detail,setDetail]=useState(null); const [notice,setNotice]=useState('');
 const allExercises=useMemo(()=>[...CATALOG,...custom], [custom]);
 useEffect(()=>{localStorage.setItem('mg_equipment',JSON.stringify(equipment))},[equipment]);
 useEffect(()=>{localStorage.setItem('mg_config',JSON.stringify(config))},[config]);
 useEffect(()=>{localStorage.setItem('mg_plan',JSON.stringify(plan))},[plan]);
 useEffect(()=>{localStorage.setItem('mg_custom',JSON.stringify(custom))},[custom]);
 useEffect(()=>{localStorage.setItem('mg_weights',JSON.stringify(weights))},[weights]);
 useEffect(()=>{localStorage.setItem('mg_exercise_loads',JSON.stringify(exerciseLoads))},[exerciseLoads]);
 useEffect(()=>{localStorage.setItem('mg_history',JSON.stringify(history))},[history]);
 useEffect(()=>{localStorage.setItem('mg_circuits',JSON.stringify(circuits))},[circuits]);
 useEffect(()=>{localStorage.setItem('mg_circuit_draft',JSON.stringify(circuitDraft))},[circuitDraft]);
 useEffect(()=>{if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})},[]);
 const available=allExercises.filter(e=>e.equipment.every(m=>m==='Peso corporal'||m==='Sin material'||m==='Banco'||equipment.includes(m)));
 const filtered=allExercises.filter(e=>(filterType==='Todos'||e.type===filterType)&&(filterMuscle==='Todos'||e.muscle===filterMuscle)&&e.name.toLowerCase().includes(search.toLowerCase()));
 const muscles=['Todos',...new Set(allExercises.map(e=>e.muscle))];
 function generatePlan(){
  const pool=available.filter(e=>config.types.includes(e.type));
  if(!pool.length){setNotice('Con el material y tipos seleccionados no hay ejercicios disponibles. Activa algún tipo más o revisa tu equipo.');return}
  const strength=pool.filter(e=>e.type==='Fuerza'),cardio=pool.filter(e=>e.type==='Cardio'),mobility=pool.filter(e=>e.type==='Movilidad');
  const target=Math.max(3,Math.min(7,Math.round(config.minutes/8)));
  const priorities=[...strength,...cardio,...mobility];
  const next=priorities.slice(0,target);
  setPlan(next);setCompletedSets({});setSessionStarted(false);setSessionStartedAt(null);
  setNotice(`Plan actualizado: ${next.length} ejercicios disponibles según tu selección.`);setTab('Inicio');
 }
 function addToPlan(e){if(plan.some(x=>x.id===e.id)){setNotice('Ese ejercicio ya está en la sesión.');return}setPlan(p=>[...p,e]);setChooser(null);setDetail(null);setNotice(`${e.name} añadido a tu sesión.`)}
 function replaceExercise(oldId,e){setPlan(p=>p.map(x=>x.id===oldId?e:x));setChooser(null);setDetail(null);setNotice(`Ejercicio sustituido por ${e.name}.`)}
 function removeExercise(id){setPlan(p=>p.filter(x=>x.id!==id));setCompletedSets(d=>{const n={...d};delete n[id];return n})}
 function startSession(){setCompletedSets({});setSessionStarted(true);setSessionStartedAt(Date.now());setNotice('Entrenamiento iniciado. Registra las cargas y completa las series a tu ritmo.')}
 function finishSession(){
  const duration=sessionStartedAt?Math.max(1,Math.round((Date.now()-sessionStartedAt)/60000)):0;
  const details=plan.map(e=>({name:e.name,sets:completedSets[e.id]||0,total:Number(e.sets)||2,load:exerciseLoads[e.id]||''}));
  const totalDone=details.reduce((a,x)=>a+x.sets,0);
  const entry={id:Date.now(),date:new Date().toLocaleDateString('es-ES'),duration,exercises:details,sets:totalDone};
  setHistory(h=>[entry,...h]);setSessionStarted(false);setSessionStartedAt(null);setNotice(`Sesión guardada: ${totalDone} series completadas.`);setTab('Progreso');
 }
 function saveWeight(){if(!bodyWeight||Number(bodyWeight)<=0)return;setWeights(w=>[{value:Number(bodyWeight),date:new Date().toLocaleDateString('es-ES')},...w]);setBodyWeight('')}
 function addCustom(){const name=search.trim();if(!name)return;const item={id:`c${Date.now()}`,name,muscle:filterMuscle==='Todos'?'General':filterMuscle,equipment:['Peso corporal'],type:filterType==='Todos'?'Fuerza':filterType,tip:'Ejercicio personalizado. Añade una descripción y una carga adecuada antes de realizarlo.',sets:2,reps:'8–12 repeticiones'};setCustom(c=>[...c,item]);setSearch('');setNotice('Ejercicio personalizado añadido al catálogo.')}
   function makeCircuitItem(e,work=40,rest=20){return {id:`ci-${e.id}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,exerciseId:e.id,name:e.name,muscle:e.muscle,equipment:e.equipment,tip:e.tip,workSeconds:work,restSeconds:rest};}
  function createEmptyCircuit(){setCircuitDraft({name:'Mi circuito',rounds:3,roundRest:90,countdown:10,items:[]});setCircuitRun({active:false,phase:'ready',index:0,round:1,left:0});setNotice('Circuito nuevo creado. Añade ejercicios desde el catálogo.')}
  function addExerciseToCircuit(e){setCircuitDraft(d=>({...d,items:[...d.items,makeCircuitItem(e)]}));setChooser(null);setNotice(`${e.name} añadido al circuito.`)}
  function updateCircuitItem(id,patch){setCircuitDraft(d=>({...d,items:d.items.map(x=>x.id===id?{...x,...patch}:x)}))}
  function moveCircuitItem(index,delta){setCircuitDraft(d=>{const a=[...d.items],to=index+delta;if(to<0||to>=a.length)return d;[a[index],a[to]]=[a[to],a[index]];return {...d,items:a}})}
  function removeCircuitItem(id){setCircuitDraft(d=>({...d,items:d.items.filter(x=>x.id!==id)}))}
  function saveCircuit(){if(!circuitDraft.items.length){setNotice('Añade al menos un ejercicio antes de guardar.');return}const entry={...circuitDraft,id:circuitDraft.id||`circuit-${Date.now()}`,updatedAt:new Date().toISOString()};setCircuits(all=>[entry,...all.filter(x=>x.id!==entry.id)]);setCircuitDraft(entry);setNotice('Circuito guardado. Puedes volver a editarlo cuando quieras.')}
  function loadCircuit(c){setCircuitDraft({...c,items:c.items.map(x=>({...x}))});setCircuitRun({active:false,phase:'ready',index:0,round:1,left:0});setNotice(`Circuito «${c.name}» cargado para editar o comenzar.`)}
  function proposeCircuit(){
   const pool=available.filter(e=>e.type==='Fuerza'||e.type==='Cardio').filter(e=>!['Press de banca con barra','Sentadilla con barra en rack'].includes(e.name));
   const groups=[pool.filter(e=>e.type==='Cardio'),pool.filter(e=>e.muscle==='Piernas'),pool.filter(e=>e.muscle==='Pecho'||e.muscle==='Espalda'),pool.filter(e=>e.muscle==='Core'),pool.filter(e=>e.muscle==='Glúteos')];
   const chosen=groups.map(group=>group[0]).filter(Boolean);
   for(const e of pool){if(chosen.length>=5)break;if(!chosen.some(x=>x.id===e.id))chosen.push(e)}
   setCircuitDraft({name:'Circuito propuesto · cuerpo completo',rounds:3,roundRest:90,countdown:10,items:chosen.map(e=>makeCircuitItem(e,35,20))});
   setCircuitRun({active:false,phase:'ready',index:0,round:1,left:0});
   setNotice('Propuesta creada según tu material. Puedes cambiar cualquier ejercicio, tiempo u orden antes de empezar.');
  }
  function playCircuitBeep(long=false){
   try{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;let ctx=audioRef.current;if(!ctx){ctx=new Ctx();audioRef.current=ctx}if(ctx.state==='suspended')ctx.resume();const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=long?880:660;gain.gain.setValueAtTime(.0001,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.085,ctx.currentTime+.012);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+(long?.62:.13));osc.connect(gain);gain.connect(ctx.destination);osc.start(ctx.currentTime);osc.stop(ctx.currentTime+(long?.65:.16));}catch(e){}
  }
  function prepareCircuitAudio(){
   try{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;let ctx=audioRef.current;if(!ctx){ctx=new Ctx();audioRef.current=ctx}if(ctx.state==='suspended')ctx.resume();}catch(e){}
  }
  function startCircuit(){
   if(!circuitDraft.items.length){setNotice('Añade ejercicios para poder iniciar el circuito.');return}
   prepareCircuitAudio();circuitSavedRef.current=false;const first=Math.max(0,Number(circuitDraft.countdown)||0);
   setCircuitRun({active:true,phase:first?'countdown':'work',index:0,round:1,left:first||Number(circuitDraft.items[0].workSeconds)||40});
  }
  function stopCircuit(){setCircuitRun(r=>({...r,active:false}))}
  function resetCircuit(){setCircuitRun({active:false,phase:'ready',index:0,round:1,left:0})}
  function advanceCircuit(){
   setCircuitRun(r=>{
    const item=circuitDraft.items[r.index];
    if(r.phase==='countdown')return {...r,phase:'work',left:Number(item?.workSeconds)||40};
    if(r.phase==='work'&&Number(item?.restSeconds)>0)return {...r,phase:'rest',left:Number(item.restSeconds)};
    if(r.index<circuitDraft.items.length-1)return {...r,index:r.index+1,phase:'work',left:Number(circuitDraft.items[r.index+1].workSeconds)||40};
    if(r.round<Math.max(1,Number(circuitDraft.rounds)||1))return {...r,phase:'roundRest',left:Number(circuitDraft.roundRest)||0};
    return {...r,active:false,phase:'done',left:0};
   });
  }
  useEffect(()=>{
   if(!circuitRun.active)return;
   const id=setInterval(()=>setCircuitRun(r=>r.left>0?{...r,left:r.left-1}:r),1000);
   return()=>clearInterval(id);
  },[circuitRun.active]);
  useEffect(()=>{
   if(!circuitRun.active||circuitRun.left<1||circuitRun.left>5)return;
   // Aviso de preparación: un pitido corto por segundo y uno largo en el último segundo.
   playCircuitBeep(circuitRun.left===1);
  },[circuitRun.active,circuitRun.left,circuitRun.phase]);
  useEffect(()=>{
   if(!circuitRun.active||circuitRun.left!==0)return;
   if(circuitRun.phase==='roundRest'){setCircuitRun(r=>({...r,round:r.round+1,index:0,phase:'work',left:Number(circuitDraft.items[0]?.workSeconds)||40}));return}
   if(['countdown','work','rest'].includes(circuitRun.phase)){advanceCircuit();}
  },[circuitRun.active,circuitRun.left,circuitRun.phase]);
  useEffect(()=>{
   if(circuitRun.phase!=='done'||circuitSavedRef.current)return;
   circuitSavedRef.current=true;const rounds=Math.max(1,Number(circuitDraft.rounds)||1);
   const seconds=circuitDraft.items.reduce((sum,x)=>sum+(Number(x.workSeconds)||0)+(Number(x.restSeconds)||0),0)*rounds+(Number(circuitDraft.roundRest)||0)*Math.max(0,rounds-1);
   const entry={id:Date.now(),kind:'Circuito',date:new Date().toLocaleDateString('es-ES'),duration:Math.max(1,Math.round(seconds/60)),sets:0,rounds,exercises:circuitDraft.items.map(x=>({name:x.name,workSeconds:x.workSeconds,restSeconds:x.restSeconds}))};
   setHistory(h=>[entry,...h]);setNotice('Circuito terminado y guardado en tu historial.');
  },[circuitRun.phase]);
  function skipCircuitPhase(){if(circuitRun.active){advanceCircuit()}}
  const dayLabel=config.days.length?config.days.join(' · '):'Sin días seleccionados';
 const currentCircuitItem=circuitDraft.items[circuitRun.index];
 const nextCircuitItem=circuitRun.phase==='roundRest'?circuitDraft.items[0]:circuitRun.index<circuitDraft.items.length-1?circuitDraft.items[circuitRun.index+1]:(circuitRun.round<Number(circuitDraft.rounds)?circuitDraft.items[0]:null);
 const previewCircuitItem=['rest','roundRest'].includes(circuitRun.phase)?nextCircuitItem:currentCircuitItem;
 const previewCircuitExercise=previewCircuitItem?(allExercises.find(e=>e.id===previewCircuitItem.exerciseId)||allExercises.find(e=>e.name===previewCircuitItem.name)):null;
 return <main>
 <header><div className="brand">🏋️ <span>MI GIMNASIO</span><em>VERSIÓN 11.1 · CIRCUITOS</em></div><p>Tu entrenamiento, a tu ritmo.</p></header>
 <nav>{['Inicio','Configurar','Circuitos','Catálogo','Mi equipo','Progreso'].map(x=><button className={tab===x?'active':''} onClick={()=>setTab(x)} key={x}>{x==='Configurar'?'Configurar entrenamiento':x}</button>)}</nav>
 {tab==='Inicio'&&<section>
  <div className="welcome"><div><span className="eyebrow">TU SESIÓN DE HOY</span><h1>Mi entrenamiento</h1><p className="muted">Tu plan está preparado. Ajusta las cargas y completa cada serie con calma.</p></div><div className="welcome-icon">💪</div></div>
  <div className="stats"><div><b>{plan.length}</b><span>ejercicios</span></div><div><b>{config.minutes}′</b><span>tiempo previsto</span></div><div><b>{history.length}</b><span>sesiones guardadas</span></div></div>
  <div className="hero"><div><span className="eyebrow">TU PLAN</span><h2>{config.goal}</h2><p>{dayLabel}</p><p>{config.types.join(' · ')||'Sin tipos seleccionados'} · {config.level}</p></div><button onClick={()=>setTab('Configurar')}>Editar plan <span>→</span></button></div>
  {sessionStarted?<div className="notice session-live">● Entrenamiento en curso. Puedes pausar entre ejercicios y terminar cuando hayas acabado.</div>:<button className="wide primary start-session" disabled={!plan.length} onClick={startSession}>▶ Empezar entrenamiento</button>}
  <PhaseTimer title="Calentamiento" icon="🔥" description="Prepara el cuerpo con unos minutos de elíptica suave y movilidad cómoda de hombros, cadera y tobillos." defaultMinutes={8} options={[5,8,10]} />
  <div className="section-head"><h2>Ejercicios de la sesión</h2><button className="text-button" onClick={()=>setTab('Configurar')}>Editar lista</button></div>
  {plan.length?plan.map((e,i)=><ExerciseWorkCard key={e.id} exercise={e} index={i} sessionStarted={sessionStarted} completed={completedSets[e.id]||0} load={exerciseLoads[e.id]||''} onLoadChange={v=>setExerciseLoads(x=>({...x,[e.id]:v}))} onSetComplete={()=>setCompletedSets(x=>({...x,[e.id]:(x[e.id]||0)+1}))} onReplace={()=>{setTab('Configurar');setChooser({mode:'replace',oldId:e.id})}} onRemove={()=>removeExercise(e.id)} onDetail={()=>setDetail(e)}/>):<p className="muted">Todavía no hay ejercicios. Entra en Configurar entrenamiento para crear tu sesión.</p>}
  <PhaseTimer title="Cardio final" icon="❤️" description="Si está previsto en tu sesión, termina con actividad suave y un ritmo que te permita hablar con comodidad." defaultMinutes={10} options={[5,10,15,20]} />
  {sessionStarted&&<button className="wide primary finish-session" onClick={finishSession}>Finalizar y guardar entrenamiento</button>}
  <div className="local-note">ⓘ Tus planes, cargas e historial se guardan en este dispositivo. La sincronización en la nube aún no está conectada.</div>
 </section>}
 {tab==='Configurar'&&<section><h1>Configurar tu entrenamiento</h1><p className="muted">Prepara los días, el tipo de sesión y los ejercicios. Los cambios se reflejarán en Inicio.</p>
  <h3 className="field-title">¿Qué días quieres entrenar?</h3><div className="chips">{DAYS.map(d=><button key={d} className={config.days.includes(d)?'chip selected':'chip'} onClick={()=>setConfig(c=>({...c,days:c.days.includes(d)?c.days.filter(x=>x!==d):[...c.days,d]}))}>{d.slice(0,3)}</button>)}</div>
  <h3 className="field-title">Tipos de entrenamiento</h3><div className="option-grid">{['Fuerza','Cardio','Movilidad'].map(t=><button key={t} className={config.types.includes(t)?'option selected':'option'} onClick={()=>setConfig(c=>({...c,types:c.types.includes(t)?c.types.filter(x=>x!==t):[...c.types,t]}))}><span>{t==='Fuerza'?'🏋️':t==='Cardio'?'❤️':'🧘'}</span>{t}<small>{t==='Fuerza'?'Músculos y fuerza':t==='Cardio'?'Resistencia aeróbica':'Movilidad y recuperación'}</small></button>)}</div>
  <div className="form-grid"><label>Duración aproximada<select value={config.minutes} onChange={e=>setConfig(c=>({...c,minutes:Number(e.target.value)}))}>{[20,30,40,50,60].map(n=><option value={n} key={n}>{n} minutos</option>)}</select></label><label>Nivel<select value={config.level} onChange={e=>setConfig(c=>({...c,level:e.target.value}))}><option>Principiante</option><option>Intermedio</option><option>Avanzado</option></select></label></div>
  <label className="full-label">Objetivo<select value={config.goal} onChange={e=>setConfig(c=>({...c,goal:e.target.value}))}><option>Mejorar condición física</option><option>Ganar fuerza general</option><option>Mejorar resistencia</option><option>Movilidad y bienestar</option><option>Entrenamiento equilibrado</option></select></label>
  <button className="wide primary" onClick={generatePlan}>Generar una sesión según mis preferencias</button>
  <div className="section-head"><h2>Ejercicios de mi plan</h2><button className="text-button" onClick={()=>setChooser({mode:'add'})}>+ Añadir</button></div>
  {plan.map((e,i)=><div className="exercise-row" key={e.id}><span className="number">{i+1}</span><div className="exercise-main"><b>{e.name}</b><small>{e.muscle} · {e.sets||2} series · {e.reps}</small></div><button className="mini" onClick={()=>setDetail(e)}>Ver</button><button className="mini" onClick={()=>setChooser({mode:'replace',oldId:e.id})}>Cambiar</button><button className="icon-button" onClick={()=>removeExercise(e.id)}>×</button></div>)}
  {!plan.length&&<p className="muted">No hay ejercicios seleccionados.</p>}
  <p className="tiny muted">El calentamiento y el cardio final se pueden cronometrar desde Inicio. Los ejercicios se pueden añadir desde el catálogo.</p>{notice&&<p className="notice">{notice}</p>}
 </section>}
   {tab==='Circuitos'&&<section>
   <div className="welcome"><div><span className="eyebrow">ENTRENAMIENTO POR INTERVALOS</span><h1>Mis circuitos</h1><p className="muted">Alterna ejercicios por tiempo con avisos y cambios automáticos.</p></div><div className="welcome-icon">⏱️</div></div>
   <div className="circuit-actions"><button className="primary" onClick={createEmptyCircuit}>＋ Crear circuito</button><button onClick={proposeCircuit}>✨ Proponer circuito</button></div>
   {circuits.length>0&&<><h2>Mis circuitos guardados</h2>{circuits.map(c=><div className="saved-circuit" key={c.id}><div><b>{c.name}</b><small>{c.items.length} ejercicios · {c.rounds} rondas</small></div><button className="mini" onClick={()=>loadCircuit(c)}>Editar</button><button className="remove mini" onClick={()=>setCircuits(all=>all.filter(x=>x.id!==c.id))}>Borrar</button></div>)}</>}
   <h2>Editor de circuito</h2>
   <label className="full-label">Nombre del circuito<input value={circuitDraft.name} onChange={e=>setCircuitDraft(d=>({...d,name:e.target.value}))}/></label>
   <div className="form-grid">
    <label>Número de rondas<select value={circuitDraft.rounds} onChange={e=>setCircuitDraft(d=>({...d,rounds:Number(e.target.value)}))}>{[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
    <label>Descanso entre rondas<select value={circuitDraft.roundRest} onChange={e=>setCircuitDraft(d=>({...d,roundRest:Number(e.target.value)}))}>{[0,30,45,60,90,120,180].map(n=><option key={n} value={n}>{n===0?'Sin descanso':`${n} segundos`}</option>)}</select></label>
    <label>Cuenta atrás inicial<select value={circuitDraft.countdown} onChange={e=>setCircuitDraft(d=>({...d,countdown:Number(e.target.value)}))}>{[0,5,10,15].map(n=><option key={n} value={n}>{n===0?'Sin cuenta atrás':`${n} segundos`}</option>)}</select></label>
   </div>
   <div className="section-head"><h2>Ejercicios ({circuitDraft.items.length})</h2><button className="text-button" onClick={()=>setChooser({mode:'circuit-add'})}>＋ Añadir</button></div>
   {circuitDraft.items.length?circuitDraft.items.map((item,i)=><article className="circuit-item" key={item.id}>
    <div className="circuit-item-head"><span className="number">{i+1}</span><div className="exercise-main"><b>{item.name}</b><small>{item.muscle} · {item.equipment.join(', ')}</small></div><button className="mini" onClick={()=>{const e=allExercises.find(x=>x.id===item.exerciseId)||allExercises.find(x=>x.name===item.name);if(e)setDetail(e)}}>Ficha</button></div>
    <div className="form-grid"><label>Trabajo (segundos)<input type="number" min="5" max="600" step="5" value={item.workSeconds} onChange={e=>updateCircuitItem(item.id,{workSeconds:Math.max(5,Math.min(600,Number(e.target.value)||5))})}/></label><label>Descanso (segundos)<input type="number" min="0" max="300" step="5" value={item.restSeconds} onChange={e=>updateCircuitItem(item.id,{restSeconds:Math.max(0,Math.min(300,Number(e.target.value)||0))})}/></label></div>
    <div className="circuit-item-actions"><button className="mini" disabled={i===0} onClick={()=>moveCircuitItem(i,-1)}>↑ Subir</button><button className="mini" disabled={i===circuitDraft.items.length-1} onClick={()=>moveCircuitItem(i,1)}>↓ Bajar</button><button className="mini" onClick={()=>setChooser({mode:'circuit-replace',itemId:item.id})}>Cambiar</button><button className="remove mini" onClick={()=>removeCircuitItem(item.id)}>Quitar</button></div>
   </article>):<p className="muted">Todavía no hay ejercicios. Crea un circuito propuesto o añade ejercicios del catálogo.</p>}
   <div className="circuit-actions"><button className="primary" onClick={saveCircuit} disabled={!circuitDraft.items.length}>Guardar circuito</button><button onClick={startCircuit} disabled={!circuitDraft.items.length||circuitRun.active}>▶ Empezar circuito</button></div>
   {circuitRun.phase!=='ready'&&<div className="circuit-player">
    <div className="circuit-player-top"><span className="eyebrow">{circuitRun.phase==='done'?'CIRCUITO TERMINADO':!circuitRun.active&&circuitRun.phase!=='done'&&circuitRun.phase!=='ready'?'CIRCUITO PAUSADO':circuitRun.phase==='countdown'?'PREPÁRATE':circuitRun.phase==='rest'?'DESCANSO':circuitRun.phase==='roundRest'?'DESCANSO ENTRE RONDAS':'TIEMPO DE TRABAJO'}</span><b>Ronda {circuitRun.round}/{Math.max(1,Number(circuitDraft.rounds)||1)}</b></div>
    <strong className="circuit-clock">{String(Math.floor(circuitRun.left/60)).padStart(2,'0')}:{String(circuitRun.left%60).padStart(2,'0')}</strong>
    <h3>{circuitRun.phase==='countdown'?'El circuito comienza en breve':circuitRun.phase==='roundRest'?'Descanso entre rondas':circuitRun.phase==='rest'?'Descanso · prepárate para el siguiente ejercicio':circuitRun.phase==='done'?'¡Circuito completado!':currentCircuitItem?.name||'Circuito'}</h3>
    {previewCircuitExercise&&['work','rest','roundRest','countdown'].includes(circuitRun.phase)&&<div className="demo big"><ExerciseVisual exercise={previewCircuitExercise}/></div>}
    {circuitRun.phase==='rest'&&<div className="circuit-next"><span className="eyebrow">SIGUIENTE EJERCICIO</span><strong>{nextCircuitItem?.name||'Fin del circuito'}</strong><p>Prepárate durante el descanso. Al llegar a cero comenzará automáticamente.</p></div>}
    {circuitRun.phase==='roundRest'&&<div className="circuit-next"><span className="eyebrow">PRÓXIMA RONDA</span><strong>{nextCircuitItem?.name||'Siguiente ejercicio'}</strong><p>Este será el primer ejercicio de la siguiente ronda.</p></div>}
    {circuitRun.phase==='work'&&<p className="muted">Siguiente: {nextCircuitItem?.name||'Final del circuito'}</p>}
    {circuitRun.active&&circuitRun.left<=5&&circuitRun.left>0&&<p className="circuit-countdown-label">{circuitRun.left===1?'¡CAMBIO!':`Cambio en ${circuitRun.left}…`}</p>}
    <div className="circuit-progress">{circuitDraft.items.map((x,i)=><span key={x.id} className={i<circuitRun.index?'done':i===circuitRun.index?'current':''}/>)}</div>
    {circuitRun.active?<div className="circuit-actions"><button onClick={stopCircuit}>Pausar</button><button className="primary" onClick={skipCircuitPhase}>Saltar fase</button></div>:!circuitRun.active&&circuitRun.phase!=='done'?<div className="circuit-actions"><button className="primary" onClick={()=>{prepareCircuitAudio();setCircuitRun(r=>({...r,active:true}))}}>Reanudar</button><button onClick={resetCircuit}>Reiniciar</button></div>:<button className="wide primary" onClick={resetCircuit}>Cerrar resumen</button>}
    <p className="tiny muted">Los avisos sonoros dependen del volumen y de que el navegador permita reproducir audio. Mantén la aplicación abierta y en primer plano durante el circuito.</p>
   </div>}
   {notice&&<p className="notice">{notice}</p>}
   <div className="local-note">Los circuitos se guardan en este dispositivo, igual que el resto de tus datos. La sincronización en la nube se podrá incorporar más adelante.</div>
  </section>}
  {tab==='Catálogo'&&<section><h1>Catálogo de ejercicios</h1><p className="muted">Explora alternativas y añade ejercicios a tu sesión. Se muestran opciones compatibles con tu equipo y ejercicios sin material.</p><input className="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar ejercicio…"/><div className="filters"><select value={filterType} onChange={e=>setFilterType(e.target.value)}><option>Todos</option><option>Fuerza</option><option>Cardio</option><option>Movilidad</option></select><select value={filterMuscle} onChange={e=>setFilterMuscle(e.target.value)}>{muscles.map(m=><option key={m}>{m}</option>)}</select></div><p className="count">{filtered.length} ejercicios en el catálogo · {available.length} compatibles con tu equipo</p><p className="media-status">Guías visuales integradas: no necesitan conexión ni bibliotecas externas.</p>{filtered.map(e=><article className="catalog-card" key={e.id}><div className="demo"><ExerciseVisual exercise={e} compact/><span>INICIO → FINAL</span></div><div className="catalog-info"><b>{e.name}</b><small>{e.muscle} · {e.equipment.join(', ')}</small><p>{e.tip}</p><div className="card-actions"><button className="mini" onClick={()=>setDetail(e)}>Ver ficha</button><button className="mini add" onClick={()=>addToPlan(e)}>+ Añadir</button></div></div></article>)}<div className="custom-box"><h3>¿Falta algún ejercicio?</h3><p className="muted">Puedes crear uno propio y guardarlo en tu catálogo local.</p><button className="text-button" onClick={addCustom}>Crear ejercicio personalizado con el texto del buscador</button></div>{notice&&<p className="notice">{notice}</p>}</section>}
 {tab==='Mi equipo'&&<section><h1>Mi equipo</h1><p className="muted">Marca el material que tienes. El generador y los filtros usarán esta lista.</p>{equipment.map((x,i)=><div className="item" key={x}>{x}<button className="remove" onClick={()=>setEquipment(a=>a.filter((_,j)=>j!==i))}>Quitar</button></div>)}<div className="line"><input placeholder="Añadir material (p. ej. bandas)" value={newItem} onChange={e=>setNewItem(e.target.value)}/><button onClick={()=>{if(newItem.trim()&&!equipment.includes(newItem.trim())){setEquipment(a=>[...a,newItem.trim()]);setNewItem('')}}}>Añadir</button></div><h2>Material habitual</h2><div className="suggestions">{['Esterilla','Elíptica','Banco','Mancuernas','Barra y discos','Power Rack 900','Kettlebell','Bandas elásticas','Fitball','Cuerda de saltar'].filter(x=>!equipment.includes(x)).map(x=><button className="chip" key={x} onClick={()=>setEquipment(a=>[...a,x])}>+ {x}</button>)}</div><p className="tiny muted">Algunos ejercicios necesitan material específico. Si lo quitas, dejarán de aparecer como compatibles.</p></section>}
 {tab==='Progreso'&&<section><h1>Progreso</h1><p className="muted">Consulta las sesiones realizadas, las cargas utilizadas y tu constancia.</p>
  <div className="stats"><div><b>{history.length}</b><span>sesiones</span></div><div><b>{history.reduce((a,x)=>a+(x.sets||0),0)}</b><span>series hechas</span></div><div><b>{history.reduce((a,x)=>a+(x.duration||0),0)}′</b><span>minutos</span></div></div>
  <h2>Historial de entrenamientos</h2>{history.length?history.map(h=><article className="history-card" key={h.id}><div className="history-head"><b>{h.date}</b><span>{h.duration} min · {h.kind==='Circuito'?`${h.rounds} rondas`:`${h.sets} series`}</span></div>{h.exercises.map((e,i)=><div className="history-line" key={i}><span>{e.name}</span><small>{h.kind==='Circuito'?`${e.workSeconds} s trabajo · ${e.restSeconds} s descanso`:`${e.sets}/${e.total} series${e.load?` · ${e.load} kg`:''}`}</small></div>)}</article>):<p className="muted">Aún no hay sesiones guardadas. Cuando termines un entrenamiento desde Inicio, aparecerá aquí.</p>}
  <h2>Registro de peso corporal (opcional)</h2><p className="muted tiny">Puedes registrarlo cuando te resulte útil; no es necesario hacerlo cada semana.</p><div className="line"><input type="number" inputMode="decimal" placeholder="Peso en kg" value={bodyWeight} onChange={e=>setBodyWeight(e.target.value)}/><button onClick={saveWeight}>Guardar</button></div>{weights.length?weights.map((w,i)=><div className="item" key={i}><span>{w.date}</span><b>{w.value} kg</b></div>):<p className="muted">Todavía no hay registros de peso corporal.</p>}
  <div className="local-note">Los datos se guardan en este dispositivo. Si borras los datos del navegador o cambias de dispositivo, el historial no se trasladará automáticamente.</div>
 </section>}
 {detail&&<div className="overlay" onClick={()=>setDetail(null)}><div className="modal guide-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setDetail(null)}>×</button><span className="eyebrow">{detail.type} · GUÍA DEL EJERCICIO</span><h2 className="guide-title">{detail.name}</h2><div className="muscle-panel"><div className="muscle-icon">✦</div><div><b>Grupos musculares</b><p>{exerciseGuide(detail).muscles}</p></div></div><div className="positions-title">Posición inicial y final</div><div className="demo big"><ExerciseVisual exercise={detail}/></div><div className="guide-panel good"><h3>✓ Recomendaciones clave</h3><ul>{exerciseGuide(detail).tips.map((x,i)=><li key={i}>{x}</li>)}</ul></div><div className="guide-panel warning"><h3>! Errores frecuentes</h3><ul>{exerciseGuide(detail).mistakes.map((x,i)=><li key={i}>{x}</li>)}</ul></div><div className="guide-panel extra"><h3>💡 Trucos extra</h3><ul>{exerciseGuide(detail).extras.map((x,i)=><li key={i}>{x}</li>)}</ul></div><div className="guide-meta"><p><b>Material:</b> {detail.equipment.join(', ')}</p><p><b>Orientación inicial:</b> {detail.sets} series · {detail.reps}</p></div><p className="tiny muted">Guía orientativa. Ajusta el recorrido a tu movilidad y utiliza una carga que puedas controlar. Si no tienes clara la técnica, practica primero sin carga y pide supervisión presencial.</p><button className="wide primary" onClick={()=>addToPlan(detail)}>Añadir a mi sesión</button></div></div>}
 {chooser&&<div className="overlay" onClick={()=>setChooser(null)}><div className="modal picker" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setChooser(null)}>×</button><h2>{chooser.mode==='replace'?'Sustituir ejercicio':chooser.mode==='circuit-replace'?'Cambiar ejercicio del circuito':chooser.mode==='circuit-add'?'Añadir al circuito':'Añadir ejercicio'}</h2><p className="muted">Elige una alternativa disponible en el catálogo.</p><input className="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar ejercicio…"/><div className="picker-list">{allExercises.filter(e=>e.name.toLowerCase().includes(search.toLowerCase())&&e.equipment.every(m=>m==='Peso corporal'||m==='Sin material'||m==='Banco'||equipment.includes(m))).map(e=><div className="pick" key={e.id}><div><b>{e.name}</b><small>{e.muscle} · {e.equipment.join(', ')}</small></div><button className="mini add" onClick={()=>chooser.mode==='replace'?replaceExercise(chooser.oldId,e):chooser.mode==='circuit-add'?addExerciseToCircuit(e):chooser.mode==='circuit-replace'?(updateCircuitItem(chooser.itemId,{exerciseId:e.id,name:e.name,muscle:e.muscle,equipment:e.equipment,tip:e.tip}),setChooser(null)):addToPlan(e)}>{chooser.mode==='replace'||chooser.mode==='circuit-replace'?'Elegir':'Añadir'}</button></div>)}</div></div></div>}
 <footer>Empieza ligero · Aprende la técnica · Descansa · Progresa poco a poco<br/>Guías visuales integradas en la aplicación.</footer>
 </main>
}

function ExerciseWorkCard({exercise,index,sessionStarted,completed,load,onLoadChange,onSetComplete,onReplace,onRemove,onDetail}){
 const total=Math.max(1,Number(exercise.sets)||2);
 const [phase,setPhase]=useState('ready'); const [elapsed,setElapsed]=useState(0);
 const [rest,setRest]=useState(90); const [restLeft,setRestLeft]=useState(90);
 useEffect(()=>{if(sessionStarted){setPhase('ready');setElapsed(0);setRestLeft(rest)}},[sessionStarted]);
 useEffect(()=>{if(phase!=='work'&&phase!=='rest')return;const id=setInterval(()=>{if(phase==='work')setElapsed(v=>v+1);else setRestLeft(v=>{if(v<=1){setPhase('ready');return 0}return v-1})},1000);return()=>clearInterval(id)},[phase]);
 const clock=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
 function finishSet(){onSetComplete();setElapsed(0);if(completed+1>=total){setPhase('done');setRestLeft(0)}else{setRestLeft(rest);setPhase('rest')}}
 function reset(){setPhase('ready');setElapsed(0);setRestLeft(rest)}
 return <article className="work-card">
  <div className="work-card-head"><span className="number">{index+1}</span><div className="exercise-main"><b>{exercise.name}</b><small>{exercise.muscle} · {total} series · {exercise.reps}</small></div><button className="mini" onClick={onDetail}>Ficha</button><button className="icon-button" onClick={onRemove} aria-label="Quitar">×</button></div>
  <label className="load-field">Peso utilizado (kg)<input type="number" inputMode="decimal" min="0" step="0.5" placeholder="Ej. 10" value={load} onChange={e=>onLoadChange(e.target.value)}/></label>
  <div className="set-progress"><b>Series completadas</b><strong>{completed}/{total}</strong></div><div className="set-dots">{Array.from({length:total},(_,i)=><span key={i} className={i<completed?'done':''}/>)}</div>
  <div className="set-timer"><div><small>{!sessionStarted?'SESIÓN SIN INICIAR':phase==='work'?'TIEMPO DE SERIE':phase==='rest'?'DESCANSO':phase==='done'?'EJERCICIO COMPLETADO':'LISTO PARA EMPEZAR'}</small><strong>{phase==='rest'?clock(restLeft):clock(elapsed)}</strong></div><div className="timer-actions">
   {!sessionStarted&&<span className="muted tiny">Pulsa «Empezar entrenamiento» arriba.</span>}
   {sessionStarted&&phase==='ready'&&completed<total&&<button className="primary" onClick={()=>{setElapsed(0);setPhase('work')}}>Iniciar serie {completed+1}</button>}
   {sessionStarted&&phase==='work'&&<><button onClick={()=>setPhase('ready')}>Pausar</button><button className="primary" onClick={finishSet}>Terminar serie</button></>}
   {sessionStarted&&phase==='rest'&&<button onClick={()=>{setPhase('ready');setRestLeft(0)}}>Saltar descanso</button>}
   {sessionStarted&&phase==='done'&&<span className="completed-label">✓ Completado</span>}
   {sessionStarted&&phase==='ready'&&completed>0&&<button onClick={reset}>Reiniciar contador</button>}
  </div></div>
  <div className="rest-setting"><label>Descanso entre series<select value={rest} onChange={e=>{const v=Number(e.target.value);setRest(v);setRestLeft(v)}}><option value={45}>45 segundos</option><option value={60}>60 segundos</option><option value={90}>90 segundos</option><option value={120}>120 segundos</option></select></label><button className="mini" onClick={onReplace}>Cambiar ejercicio</button></div>
 </article>
}
function PhaseTimer({title,icon,description,defaultMinutes,options}){
 const [minutes,setMinutes]=useState(defaultMinutes);
 const [left,setLeft]=useState(defaultMinutes*60);
 const [active,setActive]=useState(false);
 useEffect(()=>{if(!active)return;const id=setInterval(()=>setLeft(v=>{if(v<=1){setActive(false);return 0}return v-1}),1000);return()=>clearInterval(id)},[active]);
 const display=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
 function choose(v){setMinutes(v);setLeft(v*60);setActive(false)}
 return <div className="phase-card"><div className="phase-heading"><span>{icon}</span><div><h3>{title}</h3><p>{description}</p></div></div><div className="phase-controls"><strong>{display}</strong><div className="phase-buttons"><button className="primary" onClick={()=>{if(left===0)setLeft(minutes*60);setActive(v=>!v)}}>{active?'Pausar':'Iniciar'}</button><button onClick={()=>{setActive(false);setLeft(minutes*60)}}>Reiniciar</button></div></div><div className="phase-options"><span>Duración</span>{options.map(v=><button key={v} className={minutes===v?'selected':''} onClick={()=>choose(v)}>{v} min</button>)}</div></div>
}
function exerciseGuide(e){
 const n=(e?.name||'').toLowerCase();
 const base={muscles:e?.muscle==='Pecho'?'Pectoral mayor · tríceps · deltoides anterior':e?.muscle==='Espalda'?'Dorsal ancho · romboides · trapecio · bíceps':e?.muscle==='Piernas'?'Cuádriceps · glúteos · isquiotibiales':e?.muscle==='Glúteos'?'Glúteo mayor y medio · musculatura estabilizadora de cadera':e?.muscle==='Hombros'?'Deltoides · manguito rotador como estabilizador':e?.muscle==='Bíceps'?'Bíceps braquial · braquial anterior · braquiorradial':e?.muscle==='Tríceps'?'Tríceps braquial · estabilizadores del hombro':e?.muscle==='Core'?'Abdominales · oblicuos · musculatura profunda del tronco':e?.muscle==='Cardio'?'Sistema cardiovascular · musculatura de piernas':e?.muscle==='Movilidad'?'Articulaciones y musculatura implicada en el movimiento':e?.muscle,
 tips:[e?.tip||'Realiza el movimiento de forma controlada.','Mantén una respiración fluida; evita contener el aire.','Empieza con un recorrido cómodo y aumenta solo si mantienes el control.'],
 mistakes:['Hacer el movimiento con impulso o demasiado rápido.','Perder la postura para intentar completar más repeticiones.','Utilizar una carga o un recorrido que no puedes controlar.'],
 extras:['Practica primero sin carga para familiarizarte con el recorrido.','Deja un margen: termina la serie antes de que la técnica se deteriore.']};
 const guides=[
 [/sentadilla goblet|sentadilla a banco|sentadilla con barra|sentarse y levantarse/,{muscles:'Cuádriceps · glúteo mayor · isquiotibiales (estabilización)',tips:['Coloca los pies aproximadamente a la anchura de los hombros.','Lleva la cadera atrás y flexiona las rodillas siguiendo la dirección de los pies.','Mantén el apoyo de todo el pie y el tronco firme.'],mistakes:['Levantar los talones del suelo.','Dejar que las rodillas se hundan hacia dentro.','Redondear la espalda o rebotar al fondo.'],extras:['Usa un banco como referencia de profundidad si estás empezando.','La versión goblet permite aprender el patrón con una mancuerna ligera.']}],
 [/flexiones inclinadas/,{muscles:'Pectoral mayor · tríceps · deltoides anterior · abdomen',tips:['Apoya las manos en una superficie estable, algo más abiertas que los hombros.','Mantén cabeza, tronco y piernas alineados.','Acerca el pecho a la superficie y empuja hasta extender los brazos sin bloquearlos bruscamente.'],mistakes:['Dejar caer la cadera o elevar demasiado el trasero.','Separar los codos excesivamente del tronco.','Acortar el recorrido por bajar con demasiada rapidez.'],extras:['Cuanto más alta sea la superficie, más fácil será.','Cuando controles el movimiento, baja progresivamente la altura del apoyo.']}],
 [/press de pecho|press de banca|press de suelo/,{muscles:'Pectoral mayor · tríceps · deltoides anterior',tips:['Mantén los pies firmes y los omóplatos apoyados y estables.','Baja las mancuernas o la barra hacia la zona media del pecho con control.','Empuja hacia arriba manteniendo las muñecas alineadas con los antebrazos.'],mistakes:['Abrir los codos en línea recta con los hombros.','Doblar las muñecas hacia atrás.','Rebotar la carga o perder el control al bajar.'],extras:['Empieza con mancuernas ligeras para aprender el recorrido.','En press con barra utiliza los seguros del rack y supervisión.']}],
 [/remo/, {muscles:'Dorsal ancho · romboides · trapecio medio · bíceps',tips:['Inclina el tronco desde la cadera y mantén la espalda neutra.','Lleva el codo hacia atrás, cerca del cuerpo.','Baja el peso lentamente hasta estirar los brazos sin perder la postura.'],mistakes:['Redondear la espalda.','Girar el tronco para levantar más peso.','Encoger los hombros hacia las orejas.'],extras:['Apoya una mano en el banco para ganar estabilidad en el remo unilateral.','Reduce el peso si necesitas balancearte.']}],
 [/peso muerto rumano|buenos días/,{muscles:'Isquiotibiales · glúteo mayor · erectores espinales',tips:['Mantén las rodillas ligeramente flexionadas.','Lleva la cadera hacia atrás mientras el peso se desliza cerca de las piernas.','Detén el descenso cuando notes tensión cómoda detrás de los muslos, sin redondear la espalda.'],mistakes:['Convertirlo en una sentadilla flexionando demasiado las rodillas.','Alejar la carga del cuerpo.','Forzar el descenso perdiendo la posición de la espalda.'],extras:['Ensaya primero el gesto llevando la cadera hacia una pared situada detrás.','No necesitas bajar hasta el suelo para que el ejercicio sea útil.']}],
 [/plancha/,{muscles:'Transverso abdominal · recto abdominal · oblicuos · glúteos',tips:['Apoya antebrazos y rodillas o pies según la variante.','Mantén el tronco alineado y contrae suavemente abdomen y glúteos.','Respira con normalidad y mantén solo el tiempo que controles.'],mistakes:['Dejar caer la zona lumbar.','Elevar demasiado la cadera.','Aguantar la respiración.'],extras:['Empieza apoyando las rodillas.','Es mejor mantener una postura sólida durante poco tiempo que prolongarla perdiendo la alineación.']}],
 [/puente de glúteos/,{muscles:'Glúteo mayor · isquiotibiales · musculatura abdominal',tips:['Túmbate boca arriba con rodillas flexionadas y pies apoyados.','Eleva la pelvis apretando los glúteos.','Detente cuando hombros, cadera y rodillas formen una línea cómoda.'],mistakes:['Arquear la zona lumbar al subir demasiado.','Empujar principalmente con la punta de los pies.','Dejar que las rodillas se abran o se junten sin control.'],extras:['Acerca o aleja ligeramente los pies para encontrar una posición cómoda.','Empieza con el peso corporal antes de añadir carga.']}],
 [/curl de bíceps|curl martillo/,{muscles:'Bíceps braquial · braquial anterior · braquiorradial',tips:['Mantén los codos cerca del tronco.','Flexiona los codos sin balancear el cuerpo.','Baja las mancuernas lentamente.'],mistakes:['Impulsar la carga con la espalda.','Mover los codos hacia delante para terminar la repetición.','Dejar caer las mancuernas en la bajada.'],extras:['Prueba sentado si tiendes a balancearte.','Usa menos peso si no puedes controlar la fase de bajada.']}],
 [/elevaciones laterales|press de hombros|pájaros/,{muscles:'Deltoides (porción lateral, anterior o posterior según variante) · estabilizadores escapulares',tips:['Mantén el cuello relajado y los hombros alejados de las orejas.','Mueve los brazos de forma controlada y sin impulso.','Utiliza un recorrido cómodo para tus hombros.'],mistakes:['Balancear el tronco para mover más peso.','Encoger los hombros.','Elevar más allá del rango que puedes controlar.'],extras:['En elevaciones laterales, empieza con mancuernas muy ligeras.','Haz una pausa breve en el punto de mayor control.']}],
 [/dead bug|bird-dog/,{muscles:'Abdominales profundos · oblicuos · estabilizadores de columna y pelvis',tips:['Activa suavemente el abdomen antes de mover brazos o piernas.','Mueve despacio el brazo y la pierna contrarios.','Evita que la pelvis rote o que la zona lumbar pierda estabilidad.'],mistakes:['Mover las extremidades demasiado lejos y arquear la espalda.','Hacer las repeticiones deprisa.','Girar la pelvis.'],extras:['Reduce el recorrido si cuesta mantener la postura.','Haz una pausa breve en cada extensión.']}],
 [/elíptica|caminata|marcha|step touch/,{muscles:'Cuádriceps · glúteos · pantorrillas · sistema cardiovascular',tips:['Empieza a ritmo suave y aumenta progresivamente.','Mantén una postura erguida y hombros relajados.','Elige una intensidad que te permita hablar con cierta comodidad.'],mistakes:['Empezar demasiado rápido.','Agarrarte con tensión excesiva.','Aumentar tiempo e intensidad de golpe.'],extras:['Puedes dividir el tiempo en bloques cortos.','Aumenta primero la duración y después la intensidad.']}]
 ];
 for(const [re,g] of guides){if(re.test(n))return {...base,...g}}
 return base;
}

function movementKind(exercise){
 const n=(exercise?.name||'').toLowerCase();
 if(/zancada/.test(n))return 'lunge';
 if(/sentadilla|sentarse y levantarse/.test(n))return 'squat';
 if(/extensión de rodilla|curl femoral/.test(n))return 'knee';
 if(/elevación de gemelos/.test(n))return 'calf';
 if(/peso muerto|buenos días|remo inclinado|remo con barra/.test(n))return 'hinge';
 if(/puente de glúteos/.test(n))return 'bridge';
 if(/press de pecho|press de banca|press de suelo|flexiones|aperturas/.test(n))return 'push';
 if(/remo|pájaros|pullover/.test(n))return 'pull';
 if(/curl|tríceps|hombros|elevaciones laterales|elevación de brazos/.test(n))return 'arms';
 if(/plancha|bird-dog|dead bug|crunch|superman|abducción|clamshell/.test(n))return 'floor';
 if(/elíptica|marcha|caminata|paseo|shadow boxing|elevación de rodillas|step touch/.test(n))return 'cardio';
 if(/movilidad|gato-vaca|rotación|estiramiento|respiración|equilibrio/.test(n))return 'mobility';
 return 'general';
}
function PoseFigure({kind,phase}){
 const bent=phase==='end';
 let head=[60,24],shoulder=[60,43],hip=[60,70],elbowL=[43,53],handL=[34,62],elbowR=[77,53],handR=[86,62],kneeL=[48,91],footL=[43,112],kneeR=[72,91],footR=[78,112];
 if((kind==='squat'||kind==='lunge')&&bent){head=[60,39];shoulder=[60,56];hip=[60,77];elbowL=[44,62];handL=[43,78];elbowR=[76,62];handR=[77,78];kneeL=kind==='lunge'?[35,91]:[43,91];footL=kind==='lunge'?[20,112]:[37,112];kneeR=kind==='lunge'?[83,86]:[78,91];footR=kind==='lunge'?[99,112]:[84,112]}
 if(kind==='hinge'&&bent){head=[83,38];shoulder=[72,51];hip=[50,68];elbowL=[66,67];handL=[67,85];elbowR=[78,66];handR=[80,84];kneeL=[46,91];footL=[41,112];kneeR=[60,92];footR=[62,112]}
 if(kind==='knee'){head=[36,25];shoulder=[48,45];hip=[54,70];elbowL=[35,52];handL=[28,64];elbowR=[61,52];handR=[69,64];kneeL=bent?[83,82]:[75,82];footL=bent?[96,65]:[105,82];kneeR=[83,82];footR=[105,82]}
 if(kind==='calf'&&bent){kneeL=[48,91];footL=[43,104];kneeR=[72,91];footR=[78,104]}
 if(kind==='bridge'){head=[27,86];shoulder=[42,86];hip=bent?[76,67]:[65,91];elbowL=[37,96];handL=[30,100];elbowR=[49,96];handR=[54,100];kneeL=bent?[91,58]:[82,61];footL=[103,87];kneeR=bent?[98,58]:[89,62];footR=[112,87]}
 if(kind==='push'){elbowL=bent?[43,46]:[42,55];handL=bent?[51,45]:[27,55];elbowR=bent?[77,46]:[78,55];handR=bent?[69,45]:[93,55]}
 if(kind==='pull'){head=[83,39];shoulder=[72,51];hip=[50,68];elbowL=bent?[61,54]:[62,68];handL=bent?[58,40]:[66,85];elbowR=bent?[81,55]:[83,68];handR=bent?[87,41]:[88,85];kneeL=[46,91];footL=[41,112];kneeR=[60,92];footR=[62,112]}
 if(kind==='arms'){elbowL=[43,51];handL=bent?[52,35]:[35,65];elbowR=[77,51];handR=bent?[68,35]:[85,65]}
 if(kind==='floor'){
  head=[28,79];shoulder=[43,83];hip=[75,84];elbowL=[40,96];handL=[34,108];elbowR=[54,96];handR=bent?[73,65]:[56,108];kneeL=[88,94];footL=bent?[111,74]:[103,108];kneeR=[75,96];footR=[89,108];
 }
 if(kind==='cardio'&&bent){head=[60,24];shoulder=[60,43];hip=[60,70];elbowL=[42,47];handL=[35,34];elbowR=[78,54];handR=[88,65];kneeL=[48,86];footL=[40,104];kneeR=[75,80];footR=[84,99]}
 if(kind==='general'&&bent){elbowL=[43,35];handL=[34,21];elbowR=[77,35];handR=[87,21]}
 if(kind==='lunge'&&bent){head=[60,39];shoulder=[60,56];hip=[60,77];kneeL=[35,91];footL=[20,112];kneeR=[83,86];footR=[99,112]}
 if(kind==='mobility'){elbowL=bent?[43,35]:[43,53];handL=bent?[34,21]:[34,64];elbowR=bent?[77,35]:[77,53];handR=bent?[87,21]:[87,64];}
 const line=(a,b)=><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#28694b" strokeWidth="6" strokeLinecap="round"/>;
 return <svg viewBox="0 0 120 124" aria-hidden="true"><path d="M8 115H112" stroke="#cbd8cc" strokeWidth="2"/><circle cx={head[0]} cy={head[1]} r="8" fill="#d5a77c"/><path d={`M${shoulder[0]} ${shoulder[1]} L${hip[0]} ${hip[1]}`} stroke="#28694b" strokeWidth="8" strokeLinecap="round"/>{line(shoulder,elbowL)}{line(elbowL,handL)}{line(shoulder,elbowR)}{line(elbowR,handR)}{line(hip,kneeL)}{line(kneeL,footL)}{line(hip,kneeR)}{line(kneeR,footR)}{(kind==='squat'||kind==='lunge'||kind==='hinge'||kind==='pull')&&<g stroke="#6e7780" strokeWidth="3" strokeLinecap="round"><path d={bent?'M35 83H85':'M31 57H89'}/><path d={bent?'M39 78V88M81 78V88':'M35 52V62M85 52V62'}/></g>}{kind==='push'&&<g stroke="#6e7780" strokeWidth="3"><path d="M24 75H96"/><path d="M28 70V80M92 70V80"/></g>}</svg>
}
const EXERCISE_IMAGES={
 1:'/ejercicios/ex-1.webp',2:'/ejercicios/ex-2.webp',3:'/ejercicios/ex-3.webp',4:'/ejercicios/ex-4.webp',
 5:'/ejercicios/ex-5.webp',6:'/ejercicios/ex-6.webp',7:'/ejercicios/ex-7.webp',8:'/ejercicios/ex-8.webp',
 9:'/ejercicios/ex-9.webp',10:'/ejercicios/ex-10.webp',11:'/ejercicios/ex-11.webp',12:'/ejercicios/ex-12.webp',
 13:'/ejercicios/ex-13.webp',14:'/ejercicios/ex-14.webp',15:'/ejercicios/ex-15.webp',16:'/ejercicios/ex-16.webp',
 17:'/ejercicios/ex-17.webp',18:'/ejercicios/ex-18.webp',19:'/ejercicios/ex-19.webp',20:'/ejercicios/ex-20.webp',
 21:'/ejercicios/ex-21.webp',22:'/ejercicios/ex-22.webp',23:'/ejercicios/ex-23.webp',24:'/ejercicios/ex-24.webp',
 25:'/ejercicios/ex-25.webp',26:'/ejercicios/ex-26.webp',27:'/ejercicios/ex-27.webp',28:'/ejercicios/ex-28.webp',
 29:'/ejercicios/ex-29.webp',
 30:'/ejercicios/ex-30.webp',31:'/ejercicios/ex-31.webp',32:'/ejercicios/ex-32.webp',33:'/ejercicios/ex-33.webp',
 34:'/ejercicios/ex-34.webp',35:'/ejercicios/ex-35.webp',36:'/ejercicios/ex-36.webp',37:'/ejercicios/ex-37.webp',
 38:'/ejercicios/ex-38.webp',39:'/ejercicios/ex-39.webp',40:'/ejercicios/ex-40.webp',41:'/ejercicios/ex-41.webp',
 42:'/ejercicios/ex-42.webp',43:'/ejercicios/ex-43.webp',44:'/ejercicios/ex-44.webp',45:'/ejercicios/ex-45.webp',
 46:'/ejercicios/ex-47.webp',47:'/ejercicios/ex-48.webp',48:'/ejercicios/ex-49.webp',49:'/ejercicios/ex-50.webp',50:'/ejercicios/ex-51.webp',
};
function ExerciseVisual({exercise,compact=false}){
 const image=EXERCISE_IMAGES[exercise?.id];
 if(image)return <div className={compact?'exercise-image compact-exercise-image':'exercise-image'}><img src={image} alt={`Posición inicial y final: ${exercise.name}`} loading="lazy"/><span>Inicio → Final</span></div>;
 const kind=movementKind(exercise);
 return <div className={compact?'visual-pair compact-visual':'visual-pair'}><div className="visual-step"><PoseFigure kind={kind} phase="start"/><b>Inicio</b></div><div className="visual-arrow">→</div><div className="visual-step"><PoseFigure kind={kind} phase="end"/><b>Final</b></div></div>
}

createRoot(document.getElementById('root')).render(<App/>);
