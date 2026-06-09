import { useState, useRef, useEffect } from "react";

const C = {
  primary: "#FF4B00", primaryDark: "#CC3B00",
  bg: "#F7F5F2", card: "#FFFFFF", text: "#0A0A0A",
  muted: "#8A8A8A", border: "#E8E4DF",
  success: "#00B96B", warning: "#FFB800", accent: "#1A1A2E",
};

const techs = [
  { id:1, name:"Carlos Quispe", specialty:"Enchapado & Cerámica", rating:4.9, reviews:127, priceDay:120, priceContract:850, available:true, distance:"80m", time:"5 min", jobs:312, avatar:"CQ", color:"#FF4B00", verified:true, tags:["Rápido","Puntual","Garantía"], mapX:44, mapY:48 },
  { id:2, name:"Roberto Huanca", specialty:"Soldadura Industrial", rating:4.8, reviews:89, priceDay:180, priceContract:1200, available:true, distance:"340m", time:"10 min", jobs:198, avatar:"RH", color:"#1A1A2E", verified:true, tags:["Especialista","Industrial"], mapX:62, mapY:38 },
  { id:3, name:"Miguel Condori", specialty:"Electricidad Residencial", rating:4.7, reviews:203, priceDay:100, priceContract:600, available:false, distance:"0.8km", time:"Ocupado", jobs:445, avatar:"MC", color:"#00B96B", verified:true, tags:["Económico","Certificado"], mapX:35, mapY:65 },
  { id:4, name:"Juan Torres", specialty:"Construcción & Albañilería", rating:4.9, reviews:156, priceDay:150, priceContract:2200, available:true, distance:"620m", time:"18 min", jobs:267, avatar:"JT", color:"#7C3AED", verified:true, tags:["Obras grandes","Equipo propio"], mapX:58, mapY:62 },
];

const jobs = [
  { id:1, title:"Enchapado urgente — 3 baños", client:"Inmobiliaria Lima SAC", budget:"S/1,200", deadline:"Esta semana", location:"Chilca", category:"Enchapado" },
  { id:2, title:"Instalación eléctrica — local comercial", client:"Constructora Andes", budget:"S/800", deadline:"2 días", location:"El Tambo", category:"Electricidad" },
  { id:3, title:"Soldadura estructura metálica", client:"Proyecto Residencial JB", budget:"S/2,500", deadline:"Esta semana", location:"Chilca", category:"Soldadura" },
];

const cats = [
  {id:"construccion",icon:"🧱",label:"Construcción"},{id:"electricidad",icon:"⚡",label:"Electricidad"},
  {id:"gasfiteria",icon:"🔧",label:"Gasfitería"},{id:"soldadura",icon:"🔥",label:"Soldadura"},
  {id:"ceramica",icon:"🏠",label:"Enchapado"},{id:"pintura",icon:"🎨",label:"Pintura"},
  {id:"carpinteria",icon:"🪚",label:"Carpintería"},{id:"hornos",icon:"♨️",label:"Hornos"},
];

const notifs = [
  {id:1,icon:"🔥",title:"Trabajo urgente cerca de ti",body:"Enchapado 3 baños — Chilca, 80m. S/1,200.",time:"2 min",unread:true,color:"#FF4B00"},
  {id:2,icon:"💬",title:"Carlos Quispe te escribió",body:"Hola, puedo estar en 15 min. ¿Es para hoy?",time:"8 min",unread:true,color:"#2196F3"},
  {id:3,icon:"💼",title:"Nueva solicitud en tu zona",body:"Soldadura estructura — El Tambo. S/2,500.",time:"25 min",unread:true,color:"#7C3AED"},
  {id:4,icon:"⭐",title:"Nueva calificación",body:"Inmobiliaria Lima SAC te dio 5 estrellas.",time:"1h",unread:false,color:C.warning},
  {id:5,icon:"✅",title:"Pago liberado",body:"S/850 depositado en tu cuenta.",time:"2h",unread:false,color:C.success},
];

const chats = [
  {id:1,name:"Inmobiliaria Lima SAC",avatar:"IL",color:"#1A1A2E",lastMsg:"¿Pueden empezar el lunes?",time:"10:42",unread:2,online:true},
  {id:2,name:"Carlos Quispe",avatar:"CQ",color:"#FF4B00",lastMsg:"Ya terminé el primer baño 🔥",time:"09:15",unread:0,online:true},
  {id:3,name:"Constructora Andes",avatar:"CA",color:"#2D6A4F",lastMsg:"Envíanos el presupuesto",time:"Ayer",unread:1,online:false},
];

const initMsgs = [
  {from:"them",text:"Buenos días, vimos su perfil en Forjanova Servicios Ya.",time:"09:00"},
  {from:"them",text:"Necesitamos enchapar 3 baños en Chilca. ¿Disponibilidad esta semana?",time:"09:01"},
  {from:"me",text:"Sí tenemos disponibilidad. ¿Cuántos m2 aproximadamente?",time:"09:15"},
  {from:"them",text:"Son 3 baños de 4m2 cada uno. Total 12m2.",time:"09:20"},
  {from:"me",text:"Presupuesto: S/1,200 incluye materiales y mano de obra. 2 días.",time:"09:35"},
  {from:"them",text:"¿Pueden empezar el lunes?",time:"10:42"},
];

const specialties = [
  {id:"enchapado",label:"Enchapado & Cerámica",icon:"🏺"},{id:"soldadura",label:"Soldadura",icon:"🔥"},
  {id:"electricidad",label:"Electricidad",icon:"⚡"},{id:"gasfiteria",label:"Gasfitería",icon:"🔧"},
  {id:"construccion",label:"Construcción",icon:"🧱"},{id:"pintura",label:"Pintura",icon:"🎨"},
  {id:"carpinteria",label:"Carpintería",icon:"🪚"},{id:"hornos",label:"Hornos & Fogones",icon:"♨️"},
  {id:"plomeria",label:"Plomería",icon:"🚿"},{id:"drywall",label:"Drywall",icon:"🏗️"},
];

// ─── shared UI ───────────────────────────────────────────────
function Av({i,c,s=44}){return <div style={{width:s,height:s,borderRadius:"50%",background:c,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:s*.3,flexShrink:0}}>{i}</div>;}
function Badge({text,color=C.primary}){return <span style={{background:color+"18",color,fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:20,border:`1px solid ${color}30`}}>{text}</span>;}

function TechCard({t,onClick}){
  return(
    <div onClick={onClick} style={{background:C.card,borderRadius:16,padding:14,border:`1px solid ${C.border}`,cursor:"pointer",marginBottom:10,boxShadow:"0 2px 8px rgba(0,0,0,0.05)"}}>
      <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
        <div style={{position:"relative"}}>
          <Av i={t.avatar} c={t.color} s={50}/>
          {t.available&&<div style={{position:"absolute",bottom:1,right:1,width:11,height:11,borderRadius:"50%",background:C.success,border:"2px solid white"}}/>}
        </div>
        <div style={{flex:1}}>
          <div style={{fontWeight:800,fontSize:14,marginBottom:2}}>{t.name} {t.verified&&"✓"}</div>
          <div style={{fontSize:12,color:C.muted,marginBottom:5}}>{t.specialty}</div>
          <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
            {t.tags.map(tag=><Badge key={tag} text={tag} color={t.color}/>)}
          </div>
        </div>
        <div style={{textAlign:"right",flexShrink:0}}>
          <div style={{fontSize:16,fontWeight:900,color:C.primary}}>S/{t.priceDay}</div>
          <div style={{fontSize:9,color:C.muted}}>por día</div>
          <div style={{fontSize:13,fontWeight:700,color:C.accent}}>S/{t.priceContract}</div>
          <div style={{fontSize:9,color:C.muted}}>contrato</div>
          <div style={{fontSize:10,fontWeight:700,color:t.available?C.success:C.muted,marginTop:4}}>
            {t.available?`⏱ ${t.time}`:"Ocupado"}
          </div>
          <div style={{fontSize:9,color:C.muted}}>📍 {t.distance}</div>
        </div>
      </div>
    </div>
  );
}

// ─── SCREENS ─────────────────────────────────────────────────

function Splash({onRole}){
  return(
    <div style={{minHeight:"100vh",background:`linear-gradient(160deg,${C.accent} 0%,#0D0D1A 100%)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32,fontFamily:"inherit"}}>
      <style>{`@keyframes fu{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div style={{animation:"fu 0.6s ease forwards",textAlign:"center",width:"100%"}}>
        <div style={{fontSize:60,marginBottom:12}}>🔥</div>
        <div style={{fontSize:28,fontWeight:900,color:"#fff",marginBottom:4}}>Forjanova</div>
        <div style={{fontSize:17,fontWeight:700,color:C.primary,marginBottom:6}}>Servicios Ya</div>
        <div style={{fontSize:12,color:"rgba(255,255,255,0.45)",marginBottom:44,lineHeight:1.7}}>Transparencia · Confianza · Rapidez</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,0.55)",marginBottom:16,fontWeight:600}}>¿Cómo quieres entrar?</div>
        <button onClick={()=>onRole("client")} style={{width:"100%",padding:"18px 20px",borderRadius:18,background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",color:"#fff",cursor:"pointer",marginBottom:12,fontFamily:"inherit",boxShadow:`0 8px 24px ${C.primary}44`,display:"flex",alignItems:"center",gap:14,textAlign:"left"}}>
          <span style={{fontSize:34}}>🏠</span>
          <div><div style={{fontSize:15,fontWeight:900}}>Necesito un servicio</div><div style={{fontSize:11,color:"rgba(255,255,255,0.7)",marginTop:2}}>Busca técnicos verificados cerca de ti</div></div>
        </button>
        <button onClick={()=>onRole("tech")} style={{width:"100%",padding:"18px 20px",borderRadius:18,background:"rgba(255,255,255,0.08)",border:"2px solid rgba(255,255,255,0.18)",color:"#fff",cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:14,textAlign:"left"}}>
          <span style={{fontSize:34}}>🔨</span>
          <div><div style={{fontSize:15,fontWeight:900}}>Ofrezco un servicio</div><div style={{fontSize:11,color:"rgba(255,255,255,0.55)",marginTop:2}}>Regístrate, verifica y consigue trabajo</div></div>
        </button>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.2)",marginTop:28}}>Al continuar aceptas los Términos y Condiciones</div>
      </div>
    </div>
  );
}

function TechRegister({onDone,onBack}){
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({name:"",phone:"",city:"Huancayo",specs:[],priceDay:"",priceContract:"",bio:""});
  const [verified,setVerified]=useState(false);
  const [verifying,setVerifying]=useState(false);
  const steps=["Datos","Servicios","Tarifas","Verificación"];
  const upd=(k,v)=>setForm(f=>({...f,[k]:v}));
  const toggleSpec=id=>upd("specs",form.specs.includes(id)?form.specs.filter(s=>s!==id):[...form.specs,id]);
  const handleVerify=()=>{setVerifying(true);setTimeout(()=>{setVerifying(false);setVerified(true);},2000);};
  return(
    <div style={{background:C.bg,minHeight:"100vh",paddingBottom:90,fontFamily:"inherit"}}>
      <style>{`@keyframes sp{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
      <div style={{background:`linear-gradient(135deg,${C.accent},#2D2D4E)`,padding:"48px 20px 20px",color:"#fff"}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:10,color:"#fff",padding:"8px 14px",cursor:"pointer",fontSize:13,fontWeight:700,marginBottom:14,fontFamily:"inherit"}}>← Volver</button>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.55)",letterSpacing:1,textTransform:"uppercase",marginBottom:3}}>Registro Técnico</div>
        <div style={{fontSize:19,fontWeight:900,marginBottom:14}}>Crea tu perfil profesional</div>
        <div style={{display:"flex",gap:5}}>
          {steps.map((s,i)=>(
            <div key={i} style={{flex:1,textAlign:"center"}}>
              <div style={{height:3,borderRadius:2,marginBottom:3,background:i<step?C.primary:i===step-1?"#fff":"rgba(255,255,255,0.25)",transition:"all 0.3s"}}/>
              <div style={{fontSize:8,color:i<step?C.primary:"rgba(255,255,255,0.45)",fontWeight:700}}>{s}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{padding:18}}>
        {step===1&&(
          <div>
            <div style={{fontWeight:800,fontSize:16,marginBottom:3}}>Tus datos</div>
            <div style={{fontSize:12,color:C.muted,marginBottom:16}}>Tu número no será visible para los clientes</div>
            {[{k:"name",l:"Nombre completo",p:"Ej: Carlos Quispe Huanca"},{k:"phone",l:"Celular",p:"+51 9XX XXX XXX"}].map(f=>(
              <div key={f.k} style={{marginBottom:12}}>
                <div style={{fontSize:11,fontWeight:700,marginBottom:5}}>{f.l}</div>
                <input value={form[f.k]} onChange={e=>upd(f.k,e.target.value)} placeholder={f.p} style={{width:"100%",padding:"11px 13px",borderRadius:11,border:`1px solid ${C.border}`,background:C.card,fontSize:13,fontFamily:"inherit",outline:"none",boxSizing:"border-box"}}/>
              </div>
            ))}
            <div style={{marginBottom:12}}>
              <div style={{fontSize:11,fontWeight:700,marginBottom:8}}>Ciudad donde trabajas</div>
              <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                {["Huancayo","Lima","Ayacucho","Cerro de Pasco"].map(c=>(
                  <button key={c} onClick={()=>upd("city",c)} style={{padding:"7px 13px",borderRadius:18,border:`2px solid ${form.city===c?C.primary:C.border}`,background:form.city===c?C.primary+"12":C.card,color:form.city===c?C.primary:C.text,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{c}</button>
                ))}
              </div>
            </div>
          </div>
        )}
        {step===2&&(
          <div>
            <div style={{fontWeight:800,fontSize:16,marginBottom:3}}>¿Qué sabes hacer?</div>
            <div style={{fontSize:12,color:C.muted,marginBottom:14}}>Selecciona todas tus especialidades</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
              {specialties.map(s=>{
                const sel=form.specs.includes(s.id);
                return(
                  <button key={s.id} onClick={()=>toggleSpec(s.id)} style={{padding:"12px 10px",borderRadius:13,cursor:"pointer",border:`2px solid ${sel?C.primary:C.border}`,background:sel?C.primary+"10":C.card,display:"flex",alignItems:"center",gap:9,fontFamily:"inherit",transition:"all 0.15s"}}>
                    <span style={{fontSize:20}}>{s.icon}</span>
                    <span style={{fontSize:11,fontWeight:700,color:sel?C.primary:C.text,textAlign:"left",lineHeight:1.3}}>{s.label}</span>
                    {sel&&<span style={{marginLeft:"auto",color:C.primary,fontSize:13}}>✓</span>}
                  </button>
                );
              })}
            </div>
            <div style={{marginTop:14}}>
              <div style={{fontSize:11,fontWeight:700,marginBottom:5}}>Cuéntanos tu experiencia</div>
              <textarea value={form.bio} onChange={e=>upd("bio",e.target.value)} placeholder="Ej: 8 años enchapando baños y cocinas. Trabajo en Huancayo y alrededores. Garantía en todos mis trabajos." rows={3} style={{width:"100%",padding:11,borderRadius:11,border:`1px solid ${C.border}`,fontFamily:"inherit",fontSize:12,resize:"none",outline:"none",boxSizing:"border-box"}}/>
            </div>
          </div>
        )}
        {step===3&&(
          <div>
            <div style={{fontWeight:800,fontSize:16,marginBottom:3}}>Tus tarifas</div>
            <div style={{fontSize:12,color:C.muted,marginBottom:16}}>El cliente verá estos precios en tu perfil</div>
            {[{k:"priceDay",l:"Tarifa por día (S/)",p:"Ej: 120"},{k:"priceContract",l:"Desde por contrato (S/)",p:"Ej: 800"}].map(f=>(
              <div key={f.k} style={{marginBottom:14}}>
                <div style={{fontSize:11,fontWeight:700,marginBottom:5}}>{f.l}</div>
                <input type="number" value={form[f.k]} onChange={e=>upd(f.k,e.target.value)} placeholder={f.p} style={{width:"100%",padding:"12px 13px",borderRadius:11,border:`1px solid ${C.border}`,background:C.card,fontSize:18,fontFamily:"inherit",fontWeight:700,color:C.primary,outline:"none",boxSizing:"border-box"}}/>
              </div>
            ))}
            <div style={{background:C.accent+"10",borderRadius:13,padding:13,border:`1px solid ${C.accent}20`}}>
              <div style={{fontWeight:700,fontSize:12,marginBottom:3}}>💡 Referencias Huancayo</div>
              <div style={{fontSize:11,color:C.muted,lineHeight:1.6}}>Enchapador: S/80–150/día · Electricista: S/80–120/día · Soldador: S/120–200/día · Constructor: S/100–180/día</div>
            </div>
          </div>
        )}
        {step===4&&(
          <div>
            <div style={{fontWeight:800,fontSize:16,marginBottom:3}}>Verificación de identidad</div>
            <div style={{fontSize:12,color:C.muted,marginBottom:16}}>La verificación te da más credibilidad y más trabajo</div>
            {[{icon:"🪪",label:"Foto de DNI",desc:"Ambas caras del documento",done:verified},{icon:"🤳",label:"Selfie con DNI",desc:"Para confirmar que eres tú",done:verified},{icon:"📞",label:"Verificar celular",desc:"SMS al número registrado",done:true}].map((item,i)=>(
              <div key={i} style={{background:C.card,borderRadius:13,padding:13,marginBottom:9,border:`1px solid ${item.done?C.success+"40":C.border}`,display:"flex",alignItems:"center",gap:11}}>
                <div style={{width:42,height:42,borderRadius:11,background:item.done?C.success+"15":C.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>{item.icon}</div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:13}}>{item.label}</div>
                  <div style={{fontSize:11,color:C.muted}}>{item.desc}</div>
                </div>
                <div style={{width:26,height:26,borderRadius:"50%",background:item.done?C.success:C.border,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:13}}>{item.done?"✓":"○"}</div>
              </div>
            ))}
            {!verified?(
              <button onClick={handleVerify} style={{width:"100%",padding:13,borderRadius:13,background:verifying?C.muted:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",color:"#fff",fontSize:13,fontWeight:800,cursor:verifying?"default":"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:9}}>
                {verifying?<><div style={{width:16,height:16,borderRadius:"50%",border:"3px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",animation:"sp 0.8s linear infinite"}}/>Verificando...</>:"📷 Subir documentos y verificar"}
              </button>
            ):(
              <div style={{background:C.success+"15",border:`1px solid ${C.success}30`,borderRadius:13,padding:13,textAlign:"center",color:C.success,fontWeight:700,fontSize:13}}>✅ Identidad verificada — ¡Listo para trabajar!</div>
            )}
          </div>
        )}
      </div>
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:420,background:C.card,padding:"14px 18px 22px",borderTop:`1px solid ${C.border}`,display:"flex",gap:9}}>
        {step>1&&<button onClick={()=>setStep(s=>s-1)} style={{flex:1,padding:13,borderRadius:13,border:`1px solid ${C.border}`,background:C.bg,color:C.text,fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>← Anterior</button>}
        <button onClick={()=>{if(step<4)setStep(s=>s+1);else onDone();}} disabled={step===4&&!verified} style={{flex:2,padding:13,borderRadius:13,border:"none",background:(step===4&&!verified)?C.muted:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,color:"#fff",fontSize:13,fontWeight:800,cursor:(step===4&&!verified)?"default":"pointer",fontFamily:"inherit"}}>
          {step<4?"Continuar →":"🚀 Empezar a trabajar"}
        </button>
      </div>
    </div>
  );
}

function TechHome({onScreen,onChat,unread,onLogout}){
  const t=techs[0];
  return(
    <div style={{paddingBottom:80,background:C.bg,minHeight:"100vh"}}>
      <div style={{background:`linear-gradient(135deg,${C.accent},#2D2D4E)`,padding:"48px 20px 22px",color:"#fff"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
          <div>
            <div style={{fontSize:10,color:"rgba(255,255,255,0.55)",letterSpacing:1,textTransform:"uppercase"}}>Bienvenido técnico</div>
            <div style={{fontSize:21,fontWeight:900}}>{t.name}</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.65)"}}>{t.specialty}</div>
          </div>
          <div style={{position:"relative"}}><Av i={t.avatar} c={t.color} s={50}/><div style={{position:"absolute",bottom:1,right:1,width:11,height:11,borderRadius:"50%",background:C.success,border:"2px solid white"}}/></div>
        </div>
        <div style={{display:"flex",gap:9}}>
          {[{l:"Calificación",v:`⭐ ${t.rating}`},{l:"Trabajos",v:t.jobs},{l:"S/ por día",v:t.priceDay}].map(s=>(
            <div key={s.l} style={{flex:1,background:"rgba(255,255,255,0.1)",borderRadius:11,padding:"9px 6px",textAlign:"center"}}>
              <div style={{fontWeight:800,fontSize:14,color:"#fff"}}>{s.v}</div>
              <div style={{fontSize:9,color:"rgba(255,255,255,0.55)",marginTop:1}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{padding:15}}>
        <div style={{background:C.card,borderRadius:15,padding:13,marginBottom:12,border:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:11}}>
          <div style={{flex:1}}><div style={{fontWeight:800,fontSize:13}}>Estado actual</div><div style={{fontSize:11,color:C.success,fontWeight:700}}>🟢 Disponible para trabajos</div></div>
          <div style={{width:50,height:26,borderRadius:13,background:C.success,display:"flex",alignItems:"center",padding:"0 3px",cursor:"pointer",justifyContent:"flex-end"}}><div style={{width:19,height:19,borderRadius:"50%",background:"#fff"}}/></div>
        </div>
        <div style={{background:C.primary+"12",border:`1px solid ${C.primary}30`,borderRadius:15,padding:13,marginBottom:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:9}}>
            <div style={{fontWeight:800,fontSize:13,color:C.primary}}>🔔 Trabajos cerca de ti</div>
            <button onClick={()=>onScreen("jobs")} style={{background:C.primary,border:"none",borderRadius:9,color:"#fff",fontSize:10,fontWeight:700,padding:"4px 9px",cursor:"pointer",fontFamily:"inherit"}}>Ver todos</button>
          </div>
          {jobs.slice(0,2).map(j=>(
            <div key={j.id} style={{background:C.card,borderRadius:11,padding:11,marginBottom:7,border:`1px solid ${C.border}`}}>
              <div style={{fontWeight:700,fontSize:12,marginBottom:2}}>{j.title}</div>
              <div style={{fontSize:10,color:C.muted,marginBottom:5}}>📍 {j.location} · ⏰ {j.deadline}</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontWeight:900,color:C.primary,fontSize:14}}>{j.budget}</span>
                <button style={{background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",borderRadius:9,padding:"5px 12px",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Aplicar →</button>
              </div>
            </div>
          ))}
        </div>
        <div onClick={()=>onScreen("chat")} style={{background:C.card,borderRadius:15,padding:13,border:`1px solid ${C.border}`,cursor:"pointer",display:"flex",alignItems:"center",gap:11,marginBottom:12}}>
          <span style={{fontSize:26}}>💬</span>
          <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13}}>Mensajes</div><div style={{fontSize:11,color:C.muted}}>{unread} sin leer</div></div>
          {unread>0&&<div style={{background:C.primary,color:"#fff",borderRadius:"50%",width:22,height:22,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800}}>{unread}</div>}
        </div>
        <button onClick={onLogout} style={{width:"100%",padding:11,borderRadius:13,background:"transparent",border:`1px solid ${C.border}`,color:C.muted,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>← Cambiar de rol</button>
      </div>
    </div>
  );
}

const stories = [
  {id:1,techName:"Carlos Quispe",avatar:"CQ",color:"#FF4B00",emoji:"🔥",label:"Avance del día",text:"Proyecto enchapado — baño principal 80% listo. Mañana terminamos.",time:"Hace 2h"},
  {id:2,techName:"Roberto Huanca",avatar:"RH",color:"#1A1A2E",emoji:"⚡",label:"Nuevo servicio",text:"Ahora ofrezco soldadura para estructuras en altura. Certificado SENATI.",time:"Hace 4h"},
  {id:3,techName:"Juan Torres",avatar:"JT",color:"#7C3AED",emoji:"🏗️",label:"Proyecto nuevo",text:"Arrancamos obra en El Tambo — 3 pisos. ¿Necesitas maestro de obra?",time:"Hace 6h"},
];

function StoriesBar({onStory}){
  const withStory=techs.filter(t=>stories.find(s=>s.techName===t.name));
  return(
    <div style={{display:"flex",gap:11,overflowX:"auto",padding:"12px 0 6px"}}>
      {withStory.map(t=>(
        <div key={t.id} onClick={()=>onStory(t)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5,cursor:"pointer",flexShrink:0}}>
          <div style={{width:56,height:56,borderRadius:"50%",background:`linear-gradient(135deg,${t.color},${C.primary})`,padding:3,boxShadow:`0 0 0 2px ${t.color}`}}>
            <div style={{width:"100%",height:"100%",borderRadius:"50%",background:t.color,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:17,border:"2px solid white"}}>{t.avatar}</div>
          </div>
          <div style={{fontSize:9,fontWeight:600,maxWidth:56,textAlign:"center",lineHeight:1.2}}>{t.name.split(" ")[0]}</div>
        </div>
      ))}
    </div>
  );
}

function StoryViewer({tech,onClose}){
  const s=stories.find(st=>st.techName===tech.name)||stories[0];
  return(
    <div style={{position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,0.95)",display:"flex",flexDirection:"column",maxWidth:420,margin:"0 auto",fontFamily:"'Trebuchet MS',sans-serif"}}>
      <div style={{padding:"48px 14px 8px",display:"flex",alignItems:"center",gap:9}}>
        <Av i={tech.avatar} c={tech.color} s={36}/>
        <div style={{flex:1}}><div style={{color:"#fff",fontWeight:700,fontSize:13}}>{tech.name}</div><div style={{color:"rgba(255,255,255,0.5)",fontSize:10}}>{s.time}</div></div>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.15)",border:"none",color:"#fff",width:30,height:30,borderRadius:"50%",cursor:"pointer",fontSize:15,fontFamily:"inherit"}}>✕</button>
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",padding:22}}>
        <div style={{background:tech.color+"22",border:`1px solid ${tech.color}44`,borderRadius:18,padding:"5px 12px",alignSelf:"flex-start",color:tech.color,fontSize:11,fontWeight:700,marginBottom:18}}>{s.emoji} {s.label}</div>
        <div style={{background:`linear-gradient(135deg,${tech.color}33,${C.accent}88)`,borderRadius:18,padding:28,textAlign:"center",border:`1px solid ${tech.color}44`,marginBottom:18}}>
          <div style={{fontSize:56,marginBottom:14}}>{s.emoji}</div>
          <div style={{color:"#fff",fontSize:15,fontWeight:700,lineHeight:1.5}}>{s.text}</div>
        </div>
        <div style={{display:"flex",gap:9,justifyContent:"center"}}>
          {[{l:"Rating",v:`⭐ ${tech.rating}`},{l:"Trabajos",v:tech.jobs},{l:"Por día",v:`S/${tech.priceDay}`}].map(x=>(
            <div key={x.l} style={{textAlign:"center",color:"rgba(255,255,255,0.6)",fontSize:11}}>
              <div style={{fontWeight:800,color:"#fff",fontSize:15}}>{x.v}</div><div>{x.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{padding:"0 14px 36px"}}>
        <button onClick={onClose} style={{width:"100%",background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",borderRadius:13,padding:13,color:"#fff",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>Ver perfil de {tech.name.split(" ")[0]} →</button>
      </div>
    </div>
  );
}

const mockOffers = [
  {id:1,tech:techs[0],price:950,time:"Mañana 8am",msg:"Tengo experiencia en enchapado de edificios. 4 pisos lo hago en 6 días con mi equipo."},
  {id:2,tech:techs[3],price:1100,time:"Lunes",msg:"Trabajo con equipo de 3 personas. Garantía total. Puedo empezar el lunes."},
  {id:3,tech:{id:9,name:"Pedro Mamani",specialty:"Enchapado & Construcción",avatar:"PM",color:"#2D6A4F",priceDay:110,priceContract:700,rating:4.6,reviews:54,jobs:89},price:800,time:"Esta semana",msg:"Precio competitivo, trabajo limpio. Mándame fotos del espacio."},
];

function PublishRequestScreen({onBack,onChatWith}){
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({desc:"",category:"",deadline:"",address:""});
  const [offers,setOffers]=useState([]);
  const [loading,setLoading]=useState(false);
  const upd=(k,v)=>setForm(f=>({...f,[k]:v}));

  const publish=()=>{
    if(!form.desc.trim())return;
    setStep(2); setLoading(true); setOffers([]);
    setTimeout(()=>setOffers(o=>[...o,mockOffers[0]]),2000);
    setTimeout(()=>setOffers(o=>[...o,mockOffers[1]]),3500);
    setTimeout(()=>{setOffers(o=>[...o,mockOffers[2]]);setLoading(false);},5000);
  };

  if(step===2){
    return(
      <div style={{background:C.bg,minHeight:"100vh",fontFamily:"inherit",paddingBottom:80}}>
        <style>{`@keyframes sli{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}} @keyframes pls2{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
        <div style={{background:`linear-gradient(135deg,${C.accent},#2D2D4E)`,padding:"48px 16px 20px",color:"#fff"}}>
          <button onClick={onBack} style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:9,color:"#fff",padding:"7px 13px",cursor:"pointer",fontSize:12,fontWeight:700,marginBottom:12,fontFamily:"inherit"}}>← Nueva solicitud</button>
          <div style={{fontSize:11,color:"rgba(255,255,255,0.55)",letterSpacing:1,textTransform:"uppercase",marginBottom:3}}>Tu solicitud</div>
          <div style={{fontSize:16,fontWeight:800,marginBottom:8}}>"{form.desc.slice(0,50)}{form.desc.length>50?"...":""}"</div>
          <div style={{display:"flex",alignItems:"center",gap:7}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:loading?C.warning:C.success,animation:loading?"pls2 1.2s infinite":"none"}}/>
            <span style={{fontSize:12,color:"rgba(255,255,255,0.7)"}}>{loading?"Notificando técnicos disponibles...":"Recibiste "+offers.length+" cotizaciones"}</span>
          </div>
        </div>
        <div style={{padding:14}}>
          <div style={{background:C.card,borderRadius:14,padding:13,border:`1px solid ${C.border}`,marginBottom:14}}>
            <div style={{fontWeight:800,fontSize:13,marginBottom:9}}>📡 Técnicos notificados en tu zona</div>
            <div style={{display:"flex",marginBottom:7}}>
              {techs.filter(t=>t.available).map((t,i)=>(
                <div key={t.id} style={{width:34,height:34,borderRadius:"50%",background:t.color,border:"2px solid white",marginLeft:i>0?-8:0,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:10}}>{t.avatar}</div>
              ))}
              <div style={{width:34,height:34,borderRadius:"50%",background:C.muted,border:"2px solid white",marginLeft:-8,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:9}}>+8</div>
            </div>
            <div style={{fontSize:11,color:C.muted}}>{techs.filter(t=>t.available).length+8} técnicos de "{form.category||"tu zona"}" vieron tu solicitud</div>
          </div>

          <div style={{fontWeight:800,fontSize:15,marginBottom:10}}>
            {offers.length>0?`💬 ${offers.length} cotizaciones recibidas`:"⏳ Esperando cotizaciones..."}
          </div>

          {loading&&offers.length===0&&(
            <div style={{background:C.card,borderRadius:14,padding:22,textAlign:"center",border:`1px solid ${C.border}`,marginBottom:10}}>
              <div style={{fontSize:30,marginBottom:9}}>⏳</div>
              <div style={{fontWeight:700,fontSize:13,marginBottom:3}}>Los técnicos están revisando tu solicitud</div>
              <div style={{fontSize:11,color:C.muted}}>Normalmente llegan en 2–5 minutos</div>
            </div>
          )}

          {offers.map((offer,i)=>(
            <div key={offer.id} style={{background:C.card,borderRadius:15,padding:14,border:`2px solid ${offer.tech.color}33`,marginBottom:10,animation:"sli 0.4s ease forwards",boxShadow:"0 2px 10px rgba(0,0,0,0.07)"}}>
              <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:9}}>
                <div style={{position:"relative"}}>
                  <Av i={offer.tech.avatar} c={offer.tech.color} s={44}/>
                  <div style={{position:"absolute",bottom:1,right:1,width:10,height:10,borderRadius:"50%",background:C.success,border:"2px solid white"}}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:800,fontSize:13}}>{offer.tech.name}</div>
                  <div style={{fontSize:11,color:C.muted}}>{offer.tech.specialty}</div>
                  <div style={{display:"flex",gap:6,marginTop:2}}>
                    <span style={{fontSize:10,color:C.warning}}>★ {offer.tech.rating}</span>
                    <span style={{fontSize:10,color:C.muted}}>{offer.tech.jobs} trabajos</span>
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:22,fontWeight:900,color:C.primary}}>S/{offer.price}</div>
                  <div style={{fontSize:9,color:C.muted}}>cotización</div>
                  <div style={{fontSize:10,fontWeight:700,color:C.success}}>⏰ {offer.time}</div>
                </div>
              </div>
              <div style={{background:C.bg,borderRadius:10,padding:"9px 11px",marginBottom:10,fontSize:12,lineHeight:1.5,borderLeft:`3px solid ${offer.tech.color}`}}>"{offer.msg}"</div>
              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>onChatWith(offer.tech)} style={{flex:1,background:C.bg,border:`1px solid ${C.border}`,borderRadius:10,padding:"9px 0",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>💬 Chat</button>
                <button onClick={()=>onChatWith(offer.tech)} style={{flex:2,background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",borderRadius:10,padding:"9px 0",color:"#fff",fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 10px ${C.primary}33`}}>✅ Aceptar cotización</button>
              </div>
            </div>
          ))}

          {loading&&offers.length>0&&(
            <div style={{textAlign:"center",padding:"10px 0",fontSize:12,color:C.muted,animation:"pls2 1.2s infinite"}}>⏳ Llegando más cotizaciones...</div>
          )}
        </div>
      </div>
    );
  }

  return(
    <div style={{background:C.bg,minHeight:"100vh",fontFamily:"inherit"}}>
      <div style={{background:C.card,padding:"48px 16px 14px",borderBottom:`1px solid ${C.border}`}}>
        <button onClick={onBack} style={{background:"transparent",border:"none",color:C.primary,fontSize:13,fontWeight:700,cursor:"pointer",padding:0,marginBottom:9,fontFamily:"inherit"}}>← Volver</button>
        <div style={{fontWeight:900,fontSize:19}}>Publicar necesidad</div>
        <div style={{fontSize:12,color:C.muted}}>Todos los técnicos disponibles cerca recibirán notificación y enviarán su cotización</div>
      </div>
      <div style={{padding:16}}>
        <div style={{background:C.primary+"10",border:`1px solid ${C.primary}20`,borderRadius:13,padding:12,marginBottom:16,display:"flex",gap:9,alignItems:"flex-start"}}>
          <span style={{fontSize:20}}>💡</span>
          <div style={{fontSize:11,color:C.text,lineHeight:1.7}}>
            <b>¿Cómo funciona?</b><br/>
            1. Describes lo que necesitas<br/>
            2. Los técnicos cerca reciben notificación<br/>
            3. Cada uno envía su precio y disponibilidad<br/>
            4. Tú eliges al mejor
          </div>
        </div>

        <div style={{fontWeight:800,fontSize:14,marginBottom:8}}>¿Qué necesitas?</div>
        <textarea value={form.desc} onChange={e=>upd("desc",e.target.value)} placeholder="Ej: Necesito enchapar una casa de 4 pisos, 3 baños por piso. Material ya comprado. Necesito terminar antes del 20 de julio." rows={4} style={{width:"100%",padding:12,borderRadius:12,border:`1px solid ${C.border}`,fontFamily:"inherit",fontSize:13,resize:"none",outline:"none",boxSizing:"border-box",marginBottom:14}}/>

        <div style={{fontWeight:800,fontSize:14,marginBottom:8}}>Categoría</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:16}}>
          {cats.map(c=>(
            <div key={c.id} onClick={()=>upd("category",c.label)} style={{background:form.category===c.label?C.primary+"12":C.card,borderRadius:11,padding:"10px 6px",textAlign:"center",cursor:"pointer",border:`2px solid ${form.category===c.label?C.primary:C.border}`}}>
              <div style={{fontSize:20,marginBottom:3}}>{c.icon}</div>
              <div style={{fontSize:9,fontWeight:700,color:form.category===c.label?C.primary:C.text}}>{c.label}</div>
            </div>
          ))}
        </div>

        <div style={{fontWeight:800,fontSize:14,marginBottom:8}}>¿Para cuándo?</div>
        <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
          {["Hoy","Esta semana","En 2 semanas","Este mes"].map(d=>(
            <button key={d} onClick={()=>upd("deadline",d)} style={{padding:"8px 12px",borderRadius:18,border:`2px solid ${form.deadline===d?C.primary:C.border}`,background:form.deadline===d?C.primary+"12":C.card,color:form.deadline===d?C.primary:C.text,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{d}</button>
          ))}
        </div>

        <div style={{fontWeight:800,fontSize:14,marginBottom:8}}>Dirección aproximada</div>
        <input value={form.address} onChange={e=>upd("address",e.target.value)} placeholder="Ej: Chilca, Huancayo" style={{width:"100%",padding:"11px 13px",borderRadius:11,border:`1px solid ${C.border}`,background:C.card,fontSize:13,fontFamily:"inherit",outline:"none",boxSizing:"border-box",marginBottom:20}}/>

        <div style={{background:C.card,borderRadius:15,padding:15,border:`1px solid ${C.border}`,marginBottom:8}}>
          <div style={{fontSize:12,color:C.muted,textAlign:"center",marginBottom:12}}>
            {form.desc.trim()?`📡 Se notificará a técnicos de "${form.category||"tu zona"}" disponibles ahora`:"Describe tu trabajo para continuar"}
          </div>
          <button onClick={publish} style={{width:"100%",background:form.desc.trim()?`linear-gradient(135deg,${C.primary},${C.primaryDark})`:"#ccc",border:"none",borderRadius:13,padding:16,color:"#fff",fontSize:14,fontWeight:900,cursor:form.desc.trim()?"pointer":"default",fontFamily:"inherit",boxShadow:form.desc.trim()?`0 4px 16px ${C.primary}44`:"none"}}>
            {form.desc.trim()?"📡 Publicar y notificar técnicos →":"✍ Describe tu trabajo primero"}
          </button>
        </div>
        <div style={{height:40}}/>
      </div>
    </div>
  );
}


function ClientHome({onScreen,onTech,onNotif,unreadN,onStory}){
  return(
    <div style={{paddingBottom:80}}>
      <div style={{background:`linear-gradient(135deg,${C.primary} 0%,${C.primaryDark} 100%)`,padding:"48px 20px 22px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-40,right:-40,width:150,height:150,borderRadius:"50%",background:"rgba(255,255,255,0.07)"}}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
          <div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.65)",marginBottom:2}}>📍 Huancayo</div>
            <div style={{fontSize:22,fontWeight:900,color:"#fff",letterSpacing:-0.5}}>Forjanova<br/><span style={{color:"rgba(255,255,255,0.8)"}}>Servicios Ya</span></div>
          </div>
          <div onClick={onNotif} style={{width:40,height:40,borderRadius:"50%",background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,cursor:"pointer",position:"relative"}}>
            🔔{unreadN>0&&<div style={{position:"absolute",top:0,right:0,background:"#FF1744",color:"#fff",width:17,height:17,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,border:"2px solid transparent"}}>{unreadN}</div>}
          </div>
        </div>
        <div style={{background:"#fff",borderRadius:13,padding:"11px 14px",display:"flex",alignItems:"center",gap:9,boxShadow:"0 4px 16px rgba(0,0,0,0.12)"}}>
          <span style={{fontSize:15}}>🔍</span>
          <input placeholder="¿Qué servicio necesitas?" style={{border:"none",outline:"none",flex:1,fontSize:13,fontFamily:"inherit"}} onClick={()=>onScreen("search")}/>
          <div onClick={()=>onScreen("nearby")} style={{background:C.primary,borderRadius:9,padding:"5px 11px",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer"}}>Cerca</div>
        </div>
      </div>
      <div style={{padding:"0 14px"}}>
        {/* Stories */}
        <div style={{marginBottom:4}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:12}}>
            <span style={{fontWeight:800,fontSize:14}}>Estados de técnicos</span>
            <span style={{fontSize:10,color:C.primary,fontWeight:700}}>Ver todos</span>
          </div>
          <StoriesBar onStory={onStory}/>
        </div>
        {/* Quick actions */}
        <div style={{display:"flex",gap:9,marginBottom:14}}>
          <div onClick={()=>onScreen("quote")} style={{flex:1,background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,borderRadius:14,padding:"13px 12px",color:"#fff",cursor:"pointer",textAlign:"center",boxShadow:`0 4px 14px ${C.primary}33`}}>
            <div style={{fontSize:24,marginBottom:4}}>📋</div>
            <div style={{fontSize:12,fontWeight:800}}>Pedir cotización</div>
          </div>
          <div onClick={()=>onScreen("nearby")} style={{flex:1,background:"linear-gradient(135deg,#1B4332,#2D6A4F)",borderRadius:14,padding:"13px 12px",color:"#fff",cursor:"pointer",textAlign:"center"}}>
            <div style={{fontSize:24,marginBottom:4}}>📍</div>
            <div style={{fontSize:12,fontWeight:800}}>Cerca de mí</div>
          </div>
          <div onClick={()=>onScreen("chat")} style={{flex:1,background:`linear-gradient(135deg,${C.accent},#2D2D4E)`,borderRadius:14,padding:"13px 12px",color:"#fff",cursor:"pointer",textAlign:"center",position:"relative"}}>
            <div style={{fontSize:24,marginBottom:4}}>💬</div>
            <div style={{fontSize:12,fontWeight:800}}>Mensajes</div>
            {unreadN>0&&<div style={{position:"absolute",top:8,right:8,background:"#FF1744",color:"#fff",width:16,height:16,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800}}>{unreadN}</div>}
          </div>
        </div>
        <div style={{marginBottom:16}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <span style={{fontWeight:800,fontSize:15}}>Categorías</span>
            <span style={{fontSize:11,color:C.primary,fontWeight:700,cursor:"pointer"}}>Ver todas</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:9}}>
            {cats.map(c=>(
              <div key={c.id} onClick={()=>onScreen("search")} style={{background:C.card,borderRadius:13,padding:"11px 7px",textAlign:"center",cursor:"pointer",border:`1px solid ${C.border}`}}>
                <div style={{fontSize:22,marginBottom:3}}>{c.icon}</div>
                <div style={{fontSize:9,fontWeight:700}}>{c.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{marginBottom:16}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <span style={{fontWeight:800,fontSize:15}}>Disponibles ahora</span>
            <span onClick={()=>onScreen("search")} style={{fontSize:11,color:C.primary,fontWeight:700,cursor:"pointer"}}>Ver todos</span>
          </div>
          {techs.filter(t=>t.available).slice(0,2).map(t=><TechCard key={t.id} t={t} onClick={()=>onTech(t)}/>)}
        </div>
      </div>
    </div>
  );
}

function SearchScreen({onTech}){
  const [q,setQ]=useState("");
  const filtered=techs.filter(t=>!q||t.name.toLowerCase().includes(q.toLowerCase())||t.specialty.toLowerCase().includes(q.toLowerCase()));
  return(
    <div style={{paddingBottom:80}}>
      <div style={{background:C.card,padding:"48px 15px 14px",borderBottom:`1px solid ${C.border}`}}>
        <div style={{fontWeight:900,fontSize:19,marginBottom:10}}>Buscar técnicos</div>
        <div style={{background:C.bg,borderRadius:11,padding:"9px 13px",display:"flex",alignItems:"center",gap:8}}>
          <span>🔍</span><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Especialidad, nombre..." style={{border:"none",background:"transparent",outline:"none",flex:1,fontSize:13,fontFamily:"inherit"}}/>
        </div>
      </div>
      <div style={{padding:"14px 14px 0"}}>
        <div style={{fontSize:12,color:C.muted,marginBottom:10}}>{filtered.length} técnicos encontrados</div>
        {filtered.map(t=><TechCard key={t.id} t={t} onClick={()=>onTech(t)}/>)}
      </div>
    </div>
  );
}

function NearbyScreen({onTech}){
  const [located,setLocated]=useState(false);
  const [locating,setLocating]=useState(false);
  const locate=()=>{setLocating(true);setTimeout(()=>{setLocating(false);setLocated(true);},1800);};
  return(
    <div style={{paddingBottom:80,background:C.bg,minHeight:"100vh"}}>
      <style>{`@keyframes ping2{0%{transform:scale(1);opacity:1}100%{transform:scale(2.4);opacity:0}}@keyframes sp2{from{transform:rotate(0)}to{transform:rotate(360deg)}}`}</style>
      <div style={{background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,padding:"48px 18px 18px",color:"#fff"}}>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.65)",letterSpacing:1,textTransform:"uppercase",marginBottom:3}}>Técnicos cerca de ti</div>
        <div style={{fontSize:19,fontWeight:900}}>Mapa en vivo</div>
      </div>
      <div style={{position:"relative",height:290,background:"#E8F0E8",overflow:"hidden"}}>
        <svg width="100%" height="100%" style={{position:"absolute",inset:0}}>
          <line x1="0" y1="40%" x2="100%" y2="40%" stroke="#fff" strokeWidth="10" opacity="0.6"/>
          <line x1="0" y1="70%" x2="100%" y2="70%" stroke="#fff" strokeWidth="6" opacity="0.5"/>
          <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#fff" strokeWidth="8" opacity="0.6"/>
          <line x1="65%" y1="0" x2="65%" y2="100%" stroke="#fff" strokeWidth="10" opacity="0.6"/>
          <rect x="32%" y="0" width="31%" height="38%" fill="#D4E8C2" opacity="0.5" rx="4"/>
          <rect x="0" y="42%" width="28%" height="26%" fill="#C8DDB8" opacity="0.4" rx="4"/>
          <rect x="32%" y="72%" width="31%" height="28%" fill="#BDD4A8" opacity="0.5" rx="4"/>
          <text x="47%" y="20%" textAnchor="middle" fill="#5A7A4A" fontSize="9" fontWeight="600">Jr. Huancavelica</text>
          <text x="18%" y="57%" textAnchor="middle" fill="#5A7A4A" fontSize="8">Av. Giráldez</text>
        </svg>
        {located&&techs.filter(t=>t.available).map((t,i)=>(
          <div key={t.id} onClick={()=>onTech(t)} style={{position:"absolute",left:`${t.mapX}%`,top:`${t.mapY}%`,transform:"translate(-50%,-50%)",cursor:"pointer",zIndex:10}}>
            <div style={{position:"absolute",inset:-5,borderRadius:"50%",border:`2px solid ${t.color}`,animation:"ping2 2s ease-out infinite"}}/>
            <div style={{width:38,height:38,borderRadius:"50%",background:t.color,border:"3px solid #fff",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:12,boxShadow:`0 4px 10px ${t.color}55`}}>{t.avatar}</div>
            <div style={{position:"absolute",top:-20,left:"50%",transform:"translateX(-50%)",background:t.color,color:"#fff",fontSize:8,fontWeight:800,padding:"2px 5px",borderRadius:7,whiteSpace:"nowrap"}}>S/{t.priceDay}/día</div>
          </div>
        ))}
        {located&&<div style={{position:"absolute",left:"50%",top:"55%",transform:"translate(-50%,-50%)",zIndex:20}}><div style={{position:"absolute",inset:-8,borderRadius:"50%",background:"#2196F3",opacity:.2,animation:"ping2 2s ease-out 0.5s infinite"}}/><div style={{width:18,height:18,borderRadius:"50%",background:"#2196F3",border:"3px solid #fff",boxShadow:"0 2px 8px #2196F344"}}/></div>}
        {!located&&(
          <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"rgba(255,255,255,0.75)"}}>
            {locating?(
              <div style={{textAlign:"center"}}><div style={{width:44,height:44,borderRadius:"50%",border:`4px solid ${C.primary}`,borderTopColor:"transparent",animation:"sp2 0.8s linear infinite",margin:"0 auto 10px"}}/><div style={{fontWeight:700}}>Detectando ubicación...</div></div>
            ):(
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:38,marginBottom:10}}>📍</div>
                <div style={{fontWeight:800,fontSize:15,marginBottom:7}}>¿Dónde estás?</div>
                <div style={{fontSize:12,color:C.muted,marginBottom:14,maxWidth:210,textAlign:"center"}}>Activa tu ubicación para ver técnicos disponibles cerca</div>
                <button onClick={locate} style={{background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",borderRadius:13,padding:"11px 22px",color:"#fff",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>📍 Activar ubicación</button>
              </div>
            )}
          </div>
        )}
        {located&&<div style={{position:"absolute",top:10,left:10,right:10,background:"rgba(255,255,255,0.9)",borderRadius:11,padding:"7px 12px",display:"flex",alignItems:"center",gap:7,boxShadow:"0 2px 10px rgba(0,0,0,0.08)"}}><div style={{width:7,height:7,borderRadius:"50%",background:C.success}}/><span style={{fontSize:11,fontWeight:700}}>Chilca, Huancayo</span><span style={{fontSize:10,color:C.muted,marginLeft:"auto"}}>{techs.filter(t=>t.available).length} disponibles</span></div>}
      </div>
      {located&&(
        <div style={{padding:"14px 14px 0"}}>
          <div style={{fontSize:12,color:C.muted,marginBottom:10}}>Ordenado por distancia · Toca para contratar</div>
          {techs.filter(t=>t.available).map(t=><TechCard key={t.id} t={t} onClick={()=>onTech(t)}/>)}
        </div>
      )}
    </div>
  );
}

function TechProfile({t,onBack,onBook}){
  return(
    <div style={{paddingBottom:100}}>
      <div style={{background:`linear-gradient(135deg,${t.color},${t.color}CC)`,padding:"48px 18px 24px",color:"#fff"}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:9,color:"#fff",padding:"7px 13px",cursor:"pointer",marginBottom:16,fontSize:12,fontWeight:700,fontFamily:"inherit"}}>← Volver</button>
        <div style={{display:"flex",gap:14,alignItems:"center"}}>
          <Av i={t.avatar} c="rgba(255,255,255,0.2)" s={68}/>
          <div>
            <div style={{fontSize:20,fontWeight:900}}>{t.name} {t.verified&&"✓"}</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.75)",marginBottom:7}}>{t.specialty}</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{t.tags.map(tg=><Badge key={tg} text={tg} color="#fff"/>)}</div>
          </div>
        </div>
      </div>
      <div style={{padding:16}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:16}}>
          {[{l:"Rating",v:`⭐ ${t.rating}`},{l:"Trabajos",v:t.jobs},{l:"Reseñas",v:t.reviews}].map(s=>(
            <div key={s.l} style={{background:C.card,borderRadius:13,padding:13,textAlign:"center",border:`1px solid ${C.border}`}}>
              <div style={{fontSize:18,fontWeight:900}}>{s.v}</div>
              <div style={{fontSize:9,color:C.muted}}>{s.l}</div>
            </div>
          ))}
        </div>
        <div style={{background:t.available?C.success+"12":C.muted+"12",border:`1px solid ${t.available?C.success:C.muted}30`,borderRadius:13,padding:13,marginBottom:14,display:"flex",alignItems:"center",gap:9}}>
          <div style={{width:9,height:9,borderRadius:"50%",background:t.available?C.success:C.muted}}/>
          <div style={{flex:1}}>
            <div style={{fontWeight:700,fontSize:13,color:t.available?C.success:C.muted}}>{t.available?"Disponible ahora":"No disponible"}</div>
            <div style={{fontSize:11,color:C.muted}}>{t.available?`Puede llegar en ${t.time} · ${t.distance}`:"Prueba más tarde"}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:17,fontWeight:900,color:C.primary}}>S/{t.priceDay}</div>
            <div style={{fontSize:9,color:C.muted}}>por día</div>
            <div style={{fontSize:14,fontWeight:800,color:C.accent}}>S/{t.priceContract}</div>
            <div style={{fontSize:9,color:C.muted}}>contrato</div>
          </div>
        </div>
      </div>
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:420,background:C.card,padding:"14px 18px 22px",borderTop:`1px solid ${C.border}`,display:"flex",gap:10}}>
        <button style={{flex:1,background:C.bg,border:`1px solid ${C.border}`,borderRadius:13,padding:13,fontSize:12,fontWeight:700,color:C.text,cursor:"pointer",fontFamily:"inherit"}}>📋 Cotizar</button>
        <button style={{flex:1,background:C.bg,border:`1px solid ${C.border}`,borderRadius:13,padding:13,fontSize:12,fontWeight:700,color:C.text,cursor:"pointer",fontFamily:"inherit"}}>💬 Chat</button>
        <button onClick={onBook} disabled={!t.available} style={{flex:2,background:t.available?`linear-gradient(135deg,${C.primary},${C.primaryDark})`:C.muted,border:"none",borderRadius:13,padding:13,fontSize:12,fontWeight:800,color:"#fff",cursor:t.available?"pointer":"default",fontFamily:"inherit"}}>
          {t.available?"⚡ Contratar":"No disponible"}
        </button>
      </div>
    </div>
  );
}

function BookingScreen({t,onBack,onTrack}){
  const [step,setStep]=useState(1);
  const [date,setDate]=useState("Hoy");
  const [time,setTime]=useState("10:00 AM");
  const [type,setType]=useState("día");
  if(step===2){
    return(
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"100vh",padding:28,background:C.bg}}>
        <div style={{width:76,height:76,borderRadius:"50%",background:`linear-gradient(135deg,${C.success},#00965A)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,marginBottom:20,boxShadow:`0 8px 28px ${C.success}44`}}>✓</div>
        <div style={{fontSize:22,fontWeight:900,marginBottom:7,textAlign:"center"}}>¡Reserva confirmada!</div>
        <div style={{fontSize:13,color:C.muted,textAlign:"center",marginBottom:28,lineHeight:1.6}}>{t.name} llegará en {t.time}.<br/>Recibirás una notificación.</div>
        <div style={{background:C.card,borderRadius:15,padding:18,border:`1px solid ${C.border}`,width:"100%",marginBottom:20}}>
          {[["Técnico",t.name],["Tipo",type==="día"?"Por día":"Por contrato"],["Fecha",`${date} · ${time}`],["Costo",`S/${type==="día"?t.priceDay:t.priceContract}`]].map(([k,v])=>(
            <div key={k} style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
              <span style={{color:C.muted,fontSize:12}}>{k}</span>
              <span style={{fontWeight:700,fontSize:12}}>{v}</span>
            </div>
          ))}
        </div>
        <button onClick={onTrack} style={{width:"100%",background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",borderRadius:13,padding:14,color:"#fff",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit",marginBottom:9}}>📍 Seguir al técnico en vivo</button>
        <button onClick={onBack} style={{width:"100%",background:"transparent",border:`1px solid ${C.border}`,borderRadius:13,padding:13,color:C.muted,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>Volver al inicio</button>
      </div>
    );
  }
  return(
    <div style={{paddingBottom:100}}>
      <div style={{background:C.card,padding:"48px 18px 16px",borderBottom:`1px solid ${C.border}`}}>
        <button onClick={onBack} style={{background:"transparent",border:"none",color:C.primary,fontSize:13,fontWeight:700,cursor:"pointer",padding:0,marginBottom:10,fontFamily:"inherit"}}>← Volver</button>
        <div style={{fontWeight:900,fontSize:19}}>Confirmar reserva</div>
        <div style={{fontSize:12,color:C.muted}}>{t.name} · {t.specialty}</div>
      </div>
      <div style={{padding:18}}>
        <div style={{fontWeight:800,marginBottom:9}}>Tipo de contratación</div>
        <div style={{display:"flex",gap:9,marginBottom:18}}>
          {[{v:"día",l:`Por día — S/${t.priceDay}`},{v:"contrato",l:`Por contrato — S/${t.priceContract}`}].map(o=>(
            <button key={o.v} onClick={()=>setType(o.v)} style={{flex:1,padding:"11px 8px",borderRadius:11,border:`2px solid ${type===o.v?C.primary:C.border}`,background:type===o.v?C.primary+"12":C.card,color:type===o.v?C.primary:C.text,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{o.l}</button>
          ))}
        </div>
        <div style={{fontWeight:800,marginBottom:9}}>Fecha de inicio</div>
        <div style={{display:"flex",gap:8,marginBottom:18}}>
          {["Hoy","Mañana","Lunes"].map(d=>(
            <button key={d} onClick={()=>setDate(d)} style={{padding:"9px 16px",borderRadius:11,border:`2px solid ${date===d?C.primary:C.border}`,background:date===d?C.primary+"12":C.card,color:date===d?C.primary:C.text,fontWeight:700,cursor:"pointer",fontSize:12,fontFamily:"inherit"}}>{d}</button>
          ))}
        </div>
        <div style={{fontWeight:800,marginBottom:9}}>Hora de llegada</div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:18}}>
          {["8:00 AM","10:00 AM","12:00 PM","2:00 PM"].map(h=>(
            <button key={h} onClick={()=>setTime(h)} style={{padding:"9px 13px",borderRadius:11,border:`2px solid ${time===h?C.primary:C.border}`,background:time===h?C.primary+"12":C.card,color:time===h?C.primary:C.text,fontWeight:700,cursor:"pointer",fontSize:11,fontFamily:"inherit"}}>{h}</button>
          ))}
        </div>
      </div>
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:420,background:C.card,padding:"14px 18px 22px",borderTop:`1px solid ${C.border}`}}>
        <button onClick={()=>setStep(2)} style={{width:"100%",background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",borderRadius:13,padding:15,color:"#fff",fontSize:14,fontWeight:800,cursor:"pointer",fontFamily:"inherit",boxShadow:`0 4px 18px ${C.primary}44`}}>⚡ Confirmar y pagar con Yape</button>
      </div>
    </div>
  );
}

function TrackingScreen({t,onBack}){
  const [step,setStep]=useState(1);
  const steps=[
    {id:0,icon:"✅",label:"Reserva confirmada",desc:"Tu solicitud fue aceptada",time:"10:02 AM"},
    {id:1,icon:"🚶",label:"Técnico en camino",desc:`${t.name} salió hacia ti`,time:step>=1?"10:08 AM":"--"},
    {id:2,icon:"📍",label:"Técnico llegó",desc:"Está en la puerta",time:step>=2?"10:21 AM":"--"},
    {id:3,icon:"🔨",label:"Trabajo en proceso",desc:"El maestro está trabajando",time:step>=3?"10:24 AM":"--"},
    {id:4,icon:"✅",label:"Trabajo finalizado",desc:"Listo para calificar",time:step>=4?"12:30 PM":"--"},
  ];
  const updates=[
    {emoji:"🧹",text:"Iniciando preparación de superficie",time:"10:24 AM",show:step>=3},
    {emoji:"🔥",text:"Primera capa — avance 30%",time:"10:45 AM",show:step>=3},
    {emoji:"⚡",text:"Segunda capa — avance 65%",time:"11:20 AM",show:step>=4},
    {emoji:"✨",text:"¡Trabajo completado!",time:"12:30 PM",show:step>=4},
  ];
  return(
    <div style={{paddingBottom:80,background:C.bg,minHeight:"100vh"}}>
      <style>{`@keyframes pls{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}`}</style>
      <div style={{background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,padding:"48px 18px 22px",color:"#fff"}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:9,color:"#fff",padding:"7px 13px",cursor:"pointer",marginBottom:14,fontSize:12,fontWeight:700,fontFamily:"inherit"}}>← Volver</button>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.65)",letterSpacing:1,textTransform:"uppercase",marginBottom:3}}>Seguimiento en vivo</div>
        <div style={{fontSize:19,fontWeight:900,marginBottom:3}}>{t.name}</div>
        <div style={{fontSize:12,color:"rgba(255,255,255,0.75)",marginBottom:14}}>{t.specialty}</div>
        <div style={{marginBottom:6,display:"flex",justifyContent:"space-between",fontSize:11,color:"rgba(255,255,255,0.65)"}}>
          <span>Progreso</span><span>{Math.min(step*25,100)}%</span>
        </div>
        <div style={{background:"rgba(255,255,255,0.2)",borderRadius:9,height:7,overflow:"hidden"}}>
          <div style={{height:"100%",borderRadius:9,background:"rgba(255,255,255,0.85)",width:`${Math.min(step*25,100)}%`,transition:"width 0.6s ease"}}/>
        </div>
      </div>
      <div style={{padding:14}}>
        <div style={{background:C.card,borderRadius:15,padding:14,marginBottom:13,border:`1px solid ${C.border}`}}>
          <div style={{fontWeight:800,fontSize:14,marginBottom:14}}>📍 Estado del servicio</div>
          {steps.map((s,i)=>(
            <div key={s.id} style={{display:"flex",gap:11,marginBottom:0}}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:34}}>
                <div style={{width:34,height:34,borderRadius:"50%",flexShrink:0,background:s.id<=step?C.success:C.border,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,animation:s.id===step&&step<4?"pls 2s ease-in-out infinite":"none"}}>
                  {s.id<=step?s.icon:<div style={{width:9,height:9,borderRadius:"50%",background:"#ccc"}}/>}
                </div>
                {i<steps.length-1&&<div style={{width:2,flex:1,minHeight:18,margin:"3px 0",background:steps[i+1].id<=step?C.success:C.border,transition:"background 0.4s"}}/>}
              </div>
              <div style={{flex:1,paddingBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{fontWeight:s.id<=step?700:500,fontSize:12,color:s.id<=step?C.text:C.muted}}>{s.label}</div>
                  <div style={{fontSize:10,color:C.muted}}>{s.time}</div>
                </div>
                {s.id<=step&&<div style={{fontSize:11,color:C.muted,marginTop:1}}>{s.desc}</div>}
              </div>
            </div>
          ))}
        </div>
        {step>=3&&(
          <div style={{background:C.card,borderRadius:15,padding:14,marginBottom:13,border:`1px solid ${C.border}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <div style={{fontWeight:800,fontSize:14}}>🎬 Actualizaciones en vivo</div>
              {step<4&&<div style={{display:"flex",alignItems:"center",gap:4}}><div style={{width:6,height:6,borderRadius:"50%",background:C.primary,animation:"pls 1.5s infinite"}}/><span style={{fontSize:10,color:C.primary,fontWeight:700}}>EN VIVO</span></div>}
            </div>
            {updates.filter(u=>u.show).map((u,i)=>(
              <div key={i} style={{display:"flex",gap:9,alignItems:"flex-start",padding:"9px 0",borderBottom:i<updates.filter(x=>x.show).length-1?`1px solid ${C.border}`:"none"}}>
                <div style={{width:34,height:34,borderRadius:9,background:C.primary+"15",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0}}>{u.emoji}</div>
                <div><div style={{fontSize:12,fontWeight:600}}>{u.text}</div><div style={{fontSize:10,color:C.muted,marginTop:1}}>{u.time}</div></div>
              </div>
            ))}
          </div>
        )}
        {step<4?(
          <button onClick={()=>setStep(s=>s+1)} style={{width:"100%",background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",borderRadius:13,padding:14,color:"#fff",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"inherit",marginBottom:7}}>▶ Simular siguiente estado</button>
        ):(
          <div style={{background:C.success+"15",border:`1px solid ${C.success}30`,borderRadius:15,padding:16,textAlign:"center"}}>
            <div style={{fontSize:30,marginBottom:7}}>🎉</div>
            <div style={{fontWeight:800,fontSize:15,marginBottom:4}}>¡Trabajo completado!</div>
            <div style={{display:"flex",justifyContent:"center",gap:6,fontSize:28,cursor:"pointer"}}>{"★★★★★".split("").map((s,i)=><span key={i} style={{color:C.warning}}>{s}</span>)}</div>
          </div>
        )}
        <div style={{fontSize:10,color:C.muted,textAlign:"center",marginTop:6}}>En la app real esto se actualiza automáticamente</div>
      </div>
    </div>
  );
}

function NotifScreen({onBack}){
  const [ns,setNs]=useState(notifs);
  return(
    <div style={{background:C.bg,minHeight:"100vh",paddingBottom:80}}>
      <div style={{background:C.card,padding:"48px 18px 14px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:10}}>
        <button onClick={onBack} style={{background:"transparent",border:"none",color:C.primary,fontSize:19,cursor:"pointer",padding:0,fontFamily:"inherit"}}>←</button>
        <div style={{flex:1}}><div style={{fontWeight:900,fontSize:19}}>Notificaciones</div><div style={{fontSize:11,color:C.primary,fontWeight:700}}>{ns.filter(n=>n.unread).length} nuevas</div></div>
        <button onClick={()=>setNs(n=>n.map(x=>({...x,unread:false})))} style={{background:"transparent",border:"none",color:C.muted,fontSize:11,cursor:"pointer",fontFamily:"inherit",fontWeight:700}}>Leer todas</button>
      </div>
      <div style={{padding:14}}>
        {ns.map(n=>(
          <div key={n.id} onClick={()=>setNs(prev=>prev.map(x=>x.id===n.id?{...x,unread:false}:x))} style={{background:n.unread?n.color+"08":C.card,borderRadius:15,padding:13,marginBottom:9,border:`1px solid ${n.unread?n.color+"30":C.border}`,cursor:"pointer",display:"flex",gap:11,alignItems:"flex-start"}}>
            <div style={{width:42,height:42,borderRadius:"50%",background:n.color+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,flexShrink:0}}>{n.icon}</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:2}}>
                <div style={{fontWeight:n.unread?800:600,fontSize:12}}>{n.title}</div>
                {n.unread&&<div style={{width:7,height:7,borderRadius:"50%",background:n.color,flexShrink:0,marginTop:4}}/>}
              </div>
              <div style={{fontSize:11,color:C.muted,lineHeight:1.4,marginBottom:3}}>{n.body}</div>
              <div style={{fontSize:9,color:C.muted}}>Hace {n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatList({onChat,onBack}){
  const unread=chats.reduce((s,c)=>s+c.unread,0);
  return(
    <div style={{background:C.bg,minHeight:"100vh",paddingBottom:80}}>
      <div style={{background:C.card,padding:"48px 16px 14px",borderBottom:`1px solid ${C.border}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:3}}>
          <button onClick={onBack} style={{background:"transparent",border:"none",color:C.primary,fontSize:19,cursor:"pointer",padding:0,fontFamily:"inherit"}}>←</button>
          <div style={{flex:1,fontWeight:900,fontSize:19}}>Mensajes</div>
          {unread>0&&<div style={{background:C.primary,color:"#fff",borderRadius:18,padding:"3px 10px",fontSize:11,fontWeight:800}}>{unread} nuevos</div>}
        </div>
        <div style={{fontSize:12,color:C.muted,marginLeft:29}}>Chats · Cotizaciones · Llamadas</div>
      </div>
      {chats.map(c=>(
        <div key={c.id} onClick={()=>onChat(c)} style={{background:C.card,padding:"13px 18px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:11,alignItems:"center",cursor:"pointer"}}>
          <div style={{position:"relative"}}><div style={{width:48,height:48,borderRadius:"50%",background:c.color,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:15}}>{c.avatar}</div>{c.online&&<div style={{position:"absolute",bottom:1,right:1,width:11,height:11,borderRadius:"50%",background:C.success,border:"2px solid white"}}/>}</div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:2}}><span style={{fontWeight:c.unread>0?800:600,fontSize:13}}>{c.name}</span><span style={{fontSize:10,color:c.unread>0?C.primary:C.muted,fontWeight:c.unread>0?700:400}}>{c.time}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:11,color:C.muted,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:190}}>{c.lastMsg}</span>{c.unread>0&&<div style={{background:C.primary,color:"#fff",borderRadius:"50%",width:19,height:19,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,flexShrink:0}}>{c.unread}</div>}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ChatWindow({chat,onBack}){
  const [msgs,setMsgs]=useState(chat.id===1?initMsgs:[{from:"them",text:"Hola, ¿en qué te puedo ayudar?",time:"10:00"}]);
  const [input,setInput]=useState("");
  const [calling,setCalling]=useState(false);
  const bot=useRef(null);
  useEffect(()=>{bot.current?.scrollIntoView({behavior:"smooth"});},[msgs]);
  const send=()=>{
    if(!input.trim())return;
    const now=new Date();
    const t=`${now.getHours()}:${String(now.getMinutes()).padStart(2,"0")}`;
    setMsgs(m=>[...m,{from:"me",text:input.trim(),time:t}]);
    setInput("");
    setTimeout(()=>setMsgs(m=>[...m,{from:"them",text:"Entendido, te confirmo en breve 👍",time:t}]),1200);
  };
  if(calling){
    return(
      <div style={{background:C.accent,minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"#fff",padding:28,fontFamily:"inherit"}}>
        <style>{`@keyframes cp{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}`}</style>
        <div style={{width:96,height:96,borderRadius:"50%",background:chat.color,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:30,marginBottom:18,animation:"cp 2s ease-in-out infinite",boxShadow:`0 0 0 18px ${chat.color}22,0 0 0 36px ${chat.color}11`}}>{chat.avatar}</div>
        <div style={{fontSize:21,fontWeight:900,marginBottom:5}}>{chat.name}</div>
        <div style={{fontSize:13,color:"rgba(255,255,255,0.55)",marginBottom:7}}>Llamando...</div>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.35)",marginBottom:44,textAlign:"center"}}>🔒 Llamada cifrada · Número privado protegido</div>
        <div style={{display:"flex",gap:22}}>
          <button style={{width:60,height:60,borderRadius:"50%",background:"rgba(255,255,255,0.15)",border:"none",color:"#fff",fontSize:22,cursor:"pointer"}}>🔇</button>
          <button onClick={()=>setCalling(false)} style={{width:60,height:60,borderRadius:"50%",background:"#E53935",border:"none",color:"#fff",fontSize:22,cursor:"pointer",boxShadow:"0 4px 18px #E5393555"}}>📵</button>
          <button style={{width:60,height:60,borderRadius:"50%",background:"rgba(255,255,255,0.15)",border:"none",color:"#fff",fontSize:22,cursor:"pointer"}}>🔊</button>
        </div>
      </div>
    );
  }
  return(
    <div style={{display:"flex",flexDirection:"column",height:"100vh",background:C.bg,fontFamily:"inherit"}}>
      <div style={{background:C.card,padding:"48px 14px 11px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:11,flexShrink:0}}>
        <button onClick={onBack} style={{background:"transparent",border:"none",color:C.primary,fontSize:19,cursor:"pointer",padding:0,fontFamily:"inherit"}}>←</button>
        <div style={{position:"relative"}}><div style={{width:38,height:38,borderRadius:"50%",background:chat.color,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:13}}>{chat.avatar}</div>{chat.online&&<div style={{position:"absolute",bottom:1,right:1,width:9,height:9,borderRadius:"50%",background:C.success,border:"2px solid white"}}/>}</div>
        <div style={{flex:1}}><div style={{fontWeight:800,fontSize:13}}>{chat.name}</div><div style={{fontSize:10,color:chat.online?C.success:C.muted,fontWeight:600}}>{chat.online?"En línea":"Desconectado"}</div></div>
        <div style={{display:"flex",gap:7}}>
          <button onClick={()=>setCalling(true)} style={{width:36,height:36,borderRadius:"50%",background:C.success+"15",border:`1px solid ${C.success}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,cursor:"pointer"}}>📞</button>
          <button onClick={()=>setCalling(true)} style={{width:36,height:36,borderRadius:"50%",background:C.primary+"15",border:`1px solid ${C.primary}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,cursor:"pointer"}}>📹</button>
        </div>
      </div>
      <div style={{background:C.accent+"10",padding:"5px 14px",display:"flex",alignItems:"center",justifyContent:"center",gap:5,borderBottom:`1px solid ${C.border}`}}>
        <span style={{fontSize:10}}>🔒</span><span style={{fontSize:10,color:C.muted,fontWeight:600}}>Mensajes cifrados · Números privados protegidos</span>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"14px 14px 7px"}}>
        {msgs.map((m,i)=>{
          const me=m.from==="me";
          return(
            <div key={i} style={{display:"flex",justifyContent:me?"flex-end":"flex-start",marginBottom:7}}>
              <div style={{maxWidth:"74%",padding:"9px 13px",borderRadius:me?"17px 17px 4px 17px":"17px 17px 17px 4px",background:me?`linear-gradient(135deg,${C.primary},${C.primaryDark})`:C.card,color:me?"#fff":C.text,fontSize:13,lineHeight:1.5,border:me?"none":`1px solid ${C.border}`,boxShadow:me?`0 2px 7px ${C.primary}33`:"0 1px 3px rgba(0,0,0,0.05)"}}>
                <div>{m.text}</div>
                <div style={{fontSize:9,opacity:.65,marginTop:3,textAlign:"right"}}>{m.time}{me&&" ✓✓"}</div>
              </div>
            </div>
          );
        })}
        <div ref={bot}/>
      </div>
      <div style={{padding:"0 13px 7px",display:"flex",gap:7,overflowX:"auto"}}>
        {["Sí, disponible 👍","¿Cuántos m2?","Envío presupuesto"].map(r=>(
          <button key={r} onClick={()=>setInput(r)} style={{padding:"5px 11px",borderRadius:18,border:`1px solid ${C.border}`,background:C.card,color:C.text,fontSize:11,cursor:"pointer",whiteSpace:"nowrap",fontFamily:"inherit"}}>{r}</button>
        ))}
      </div>
      <div style={{padding:"7px 13px 22px",background:C.card,borderTop:`1px solid ${C.border}`,display:"flex",gap:9,alignItems:"center"}}>
        <div style={{flex:1,background:C.bg,borderRadius:20,padding:"9px 13px",border:`1px solid ${C.border}`,display:"flex",alignItems:"center"}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Escribe un mensaje..." style={{border:"none",background:"transparent",outline:"none",flex:1,fontSize:13,fontFamily:"inherit"}}/>
        </div>
        <button onClick={send} style={{width:42,height:42,borderRadius:"50%",background:input.trim()?`linear-gradient(135deg,${C.primary},${C.primaryDark})`:C.border,border:"none",cursor:input.trim()?"pointer":"default",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,boxShadow:input.trim()?`0 4px 11px ${C.primary}44`:"none"}}>→</button>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────
const clientNav=[{id:"home",icon:"🏠",label:"Inicio"},{id:"nearby",icon:"📍",label:"Cerca"},{id:"chat",icon:"💬",label:"Mensajes"},{id:"profile",icon:"👤",label:"Perfil"}];
const techNav=[{id:"home",icon:"🏠",label:"Inicio"},{id:"jobs",icon:"💼",label:"Trabajos"},{id:"chat",icon:"💬",label:"Mensajes"},{id:"profile",icon:"👤",label:"Perfil"}];

export default function App(){
  const [role,setRole]=useState(null);
  const [registered,setRegistered]=useState(false);
  const [screen,setScreen]=useState("home");
  const [tech,setTech]=useState(null);
  const [booking,setBooking]=useState(false);
  const [tracking,setTracking]=useState(false);
  const [chat,setChat]=useState(null);
  const [notifs,setNotifs]=useState(false);
  const [story,setStory]=useState(null);
  const [nav,setNav]=useState("home");
  const unreadC=chats.reduce((s,c)=>s+c.unread,0);
  const unreadN=3;

  const goNav=(id)=>{
    setNav(id);setScreen(id);
    setTech(null);setBooking(false);setTracking(false);setChat(null);setNotifs(false);
  };

  return(
    <div style={{maxWidth:420,margin:"0 auto",background:C.bg,minHeight:"100vh",fontFamily:"'Trebuchet MS',sans-serif",boxShadow:"0 0 60px rgba(0,0,0,0.15)"}}>
      <style>{`*{box-sizing:border-box;}input::placeholder,textarea::placeholder{color:#aaa;}::-webkit-scrollbar{width:0;}`}</style>

      {!role&&<Splash onRole={r=>{setRole(r);setScreen("home");}}/>}

      {role==="tech"&&!registered&&<TechRegister onDone={()=>setRegistered(true)} onBack={()=>setRole(null)}/>}

      {role==="tech"&&registered&&(
        <>
          {chat?<ChatWindow chat={chat} onBack={()=>setChat(null)}/>
          :screen==="jobs"?<div style={{paddingBottom:80}}><div style={{background:C.card,padding:"48px 16px 14px",borderBottom:`1px solid ${C.border}`}}><div style={{fontWeight:900,fontSize:19,marginBottom:3}}>Trabajos disponibles</div><div style={{fontSize:12,color:C.muted}}>Huancayo y alrededores</div></div><div style={{padding:14}}>{jobs.map(j=><div key={j.id} style={{background:C.card,borderRadius:15,padding:15,marginBottom:10,border:`1px solid ${C.border}`,boxShadow:"0 2px 7px rgba(0,0,0,0.05)"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:7}}><div style={{flex:1}}><div style={{fontWeight:800,fontSize:14,marginBottom:3}}>{j.title}</div><div style={{fontSize:11,color:C.muted}}>{j.client}</div></div><span style={{background:C.primary+"15",color:C.primary,fontSize:9,fontWeight:700,padding:"3px 8px",borderRadius:18}}>{j.category}</span></div><div style={{fontSize:11,color:C.muted,marginBottom:10}}>📍 {j.location} · ⏰ {j.deadline}</div><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:19,fontWeight:900,color:C.primary}}>{j.budget}</span><div style={{display:"flex",gap:7}}><button onClick={()=>setChat(chats[2])} style={{background:C.bg,border:`1px solid ${C.border}`,borderRadius:9,padding:"7px 11px",color:C.text,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>💬 Preguntar</button><button style={{background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,border:"none",borderRadius:9,padding:"7px 13px",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Aplicar →</button></div></div></div>)}</div></div>
          :screen==="chat"?<ChatList onChat={setChat} onBack={()=>setScreen("home")}/>
          :screen==="profile"?<div style={{paddingBottom:80}}><div style={{background:`linear-gradient(135deg,${C.accent},#2D2D4E)`,padding:"48px 18px 22px",color:"#fff"}}><button onClick={()=>setScreen("home")} style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:9,color:"#fff",padding:"7px 13px",cursor:"pointer",fontSize:12,fontWeight:700,marginBottom:14,fontFamily:"inherit"}}>← Volver</button><Av i={techs[0].avatar} c={techs[0].color} s={60}/><div style={{marginTop:12,fontSize:20,fontWeight:900}}>{techs[0].name}</div><div style={{fontSize:12,color:"rgba(255,255,255,0.65)"}}>{techs[0].specialty}</div></div><div style={{padding:16}}><div style={{background:C.card,borderRadius:15,padding:14,border:`1px solid ${C.border}`,marginBottom:12}}><div style={{fontWeight:800,marginBottom:10}}>Mis tarifas</div><div style={{display:"flex",gap:9}}><div style={{flex:1,background:C.primary+"10",borderRadius:11,padding:13,textAlign:"center",border:`1px solid ${C.primary}30`}}><div style={{fontSize:20,fontWeight:900,color:C.primary}}>S/{techs[0].priceDay}</div><div style={{fontSize:10,color:C.muted}}>Por día</div></div><div style={{flex:1,background:C.accent+"10",borderRadius:11,padding:13,textAlign:"center",border:`1px solid ${C.accent}20`}}><div style={{fontSize:20,fontWeight:900,color:C.accent}}>S/{techs[0].priceContract}</div><div style={{fontSize:10,color:C.muted}}>Por contrato</div></div></div></div><button onClick={()=>{setRole(null);setRegistered(false);}} style={{width:"100%",padding:12,borderRadius:13,background:"transparent",border:`1px solid ${C.border}`,color:C.muted,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>← Cambiar de rol</button></div></div>
          :<TechHome onScreen={setScreen} onChat={setChat} unread={unreadC} onLogout={()=>{setRole(null);setRegistered(false);}}/>}
          {!chat&&(
            <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:420,background:C.card,borderTop:`1px solid ${C.border}`,display:"flex",padding:"7px 0 11px"}}>
              {techNav.map(item=>(
                <button key={item.id} onClick={()=>setScreen(item.id)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"transparent",border:"none",cursor:"pointer",padding:"3px 0",fontFamily:"inherit",position:"relative"}}>
                  <span style={{fontSize:19}}>{item.icon}</span>
                  {item.id==="chat"&&unreadC>0&&<div style={{position:"absolute",top:0,right:"21%",background:"#FF1744",color:"#fff",width:15,height:15,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,fontWeight:800}}>{unreadC}</div>}
                  <span style={{fontSize:9,fontWeight:700,color:screen===item.id?C.primary:C.muted}}>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {role==="client"&&(
        <>
          {story&&<StoryViewer tech={story} onClose={()=>setStory(null)}/>}
          {!story&&(notifs?<NotifScreen onBack={()=>setNotifs(false)}/>
          :chat?<ChatWindow chat={chat} onBack={()=>setChat(null)}/>
          :tracking&&tech?<TrackingScreen t={tech} onBack={()=>setTracking(false)}/>
          :booking&&tech?<BookingScreen t={tech} onBack={()=>setBooking(false)} onTrack={()=>{setBooking(false);setTracking(true);}}/>
          :screen==="techProfile"&&tech?<TechProfile t={tech} onBack={()=>setScreen(nav)} onBook={()=>setBooking(true)}/>
          :screen==="nearby"?<NearbyScreen onTech={t=>{setTech(t);setScreen("techProfile");}}/>
          :screen==="search"?<SearchScreen onTech={t=>{setTech(t);setScreen("techProfile");}}/>
          :screen==="chat"?<ChatList onChat={setChat} onBack={()=>goNav("home")}/>
          :screen==="quote"?<PublishRequestScreen onBack={()=>setScreen("home")} onChatWith={(tech)=>{const c={id:99,name:tech.name,avatar:tech.avatar,color:tech.color,lastMsg:"Nueva cotización recibida",time:"Ahora",unread:1,online:true};setChat(c);}}/>
          :<ClientHome onScreen={id=>{setNav(id);setScreen(id);}} onTech={t=>{setTech(t);setScreen("techProfile");}} onNotif={()=>setNotifs(true)} unreadN={unreadN} onStory={setStory}/>)}
          {!story&&!notifs&&!chat&&!tracking&&!booking&&screen!=="techProfile"&&(
            <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:420,background:C.card,borderTop:`1px solid ${C.border}`,display:"flex",padding:"7px 0 11px"}}>
              {clientNav.map(item=>(
                <button key={item.id} onClick={()=>goNav(item.id)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"transparent",border:"none",cursor:"pointer",padding:"3px 0",fontFamily:"inherit",position:"relative"}}>
                  <span style={{fontSize:19}}>{item.icon}</span>
                  {item.id==="chat"&&unreadC>0&&<div style={{position:"absolute",top:0,right:"21%",background:"#FF1744",color:"#fff",width:15,height:15,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,fontWeight:800}}>{unreadC}</div>}
                  <span style={{fontSize:9,fontWeight:700,color:nav===item.id?C.primary:C.muted}}>{item.label}</span>
                  {nav===item.id&&<div style={{width:3,height:3,borderRadius:"50%",background:C.primary}}/>}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
