import { useState, useRef, useEffect } from "react";

const C = { bg:"#0A0C10",surface:"#111318",card:"#16191F",border:"#1E2330",accent:"#00D4FF",accentS:"#00D4FF22",gold:"#FFB800",goldS:"#FFB80022",green:"#00E676",greenS:"#00E67622",red:"#FF4757",redS:"#FF475722",amber:"#FFD700",text:"#E8EAF0",muted:"#6B7280",dim:"#3A4055" };
const PARAMS = ["Greeting Used Properly","Professional Communication","Active Listening","Correct Information Provided","Process Adherence","Documentation Accuracy","Compliance Followed","Proper Resolution Provided","Closing Statement Used","Ticket Updated Correctly"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const getBand = s => s>=90?{l:"Excellent",c:C.green}:s>=80?{l:"Good",c:C.accent}:s>=70?{l:"Needs Improvement",c:C.amber}:{l:"Critical",c:C.red};
const fmtDate = iso => { if(!iso) return "--"; const [y,m,d]=iso.split("-"); return `${d} ${MONTHS[+m-1].slice(0,3)} ${y}`; };
const SI = { background:C.surface,border:`1px solid ${C.border}`,borderRadius:8,color:C.text,padding:"10px 14px",width:"100%",fontSize:13,outline:"none",boxSizing:"border-box",fontFamily:"inherit" };
const LB = { fontSize:11,color:C.muted,display:"block",marginBottom:5,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.04em" };
const PB = { background:C.accent,color:C.bg,border:"none",borderRadius:8,padding:"9px 18px",fontWeight:700,fontSize:13,cursor:"pointer" };
const OV = {position:"fixed",inset:0,background:"#000a",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center"};
const MD = {background:C.card,borderRadius:16,border:`1px solid ${C.border}`,padding:28};

const mkp = (...v) => Object.fromEntries(PARAMS.map((p,i)=>[p,v[i]]));
const AUDITS = [
  {id:"AUD-2841",agent:"Priya Sharma",type:"Call",dept:"Customer Support",score:94,date:"2026-03-04",auditTime:"10:15 AM",convDate:"2026-03-04",convTime:"09:30 AM",auditor:"Mohan K",ref:"CALL-10241",ticketId:"TKT-4821",callLink:"https://recordings.company.com/call/10241",comments:"Excellent escalation handling. Agent remained calm.",feedback:"Continue high standards.",params:mkp(10,9,9,10,9,10,10,9,9,9)},
  {id:"AUD-2840",agent:"Kavya Nair",type:"Mail",dept:"Collections",score:65,date:"2026-03-04",auditTime:"11:40 AM",convDate:"2026-03-03",convTime:"02:15 PM",auditor:"Rekha S",ref:"MAIL-20140",ticketId:"TKT-4820",comments:"Response lacked empathy. Compliance steps missed.",feedback:"Review compliance checklist.",params:mkp(7,6,5,7,6,6,5,7,6,8)},
  {id:"AUD-2839",agent:"Sneha Patel",type:"Call",dept:"Customer Verification",score:91,date:"2026-03-03",auditTime:"02:05 PM",convDate:"2026-03-03",convTime:"11:00 AM",auditor:"Mohan K",ref:"CALL-10239",ticketId:"TKT-4818",callLink:"https://recordings.company.com/call/10239",comments:"Verification followed meticulously.",feedback:"Minor gap in closing. Otherwise outstanding.",params:mkp(10,9,9,9,10,9,10,9,8,9)},
  {id:"AUD-2838",agent:"Rahul Gupta",type:"Call",dept:"Customer Support",score:76,date:"2026-03-03",auditTime:"03:30 PM",convDate:"2026-03-02",convTime:"04:45 PM",auditor:"Rekha S",ref:"CALL-10238",ticketId:"TKT-4817",comments:"Partial info given. Documentation incomplete.",feedback:"Review refund policy.",params:mkp(8,7,8,6,7,6,8,8,9,7)},
  {id:"AUD-2837",agent:"Arjun Mehta",type:"Mail",dept:"Collections",score:87,date:"2026-03-02",auditTime:"09:55 AM",convDate:"2026-03-01",convTime:"10:30 AM",auditor:"Tarun V",ref:"MAIL-20137",ticketId:"TKT-4815",comments:"Good negotiation tone. Script followed.",feedback:"Improve response time.",params:mkp(9,9,8,9,8,8,9,9,9,9)},
  {id:"AUD-2831",agent:"Vikram Singh",type:"Call",dept:"Customer Verification",score:89,date:"2026-02-28",auditTime:"01:20 PM",convDate:"2026-02-27",convTime:"03:10 PM",auditor:"Mohan K",ref:"CALL-10231",ticketId:"TKT-4810",comments:"Strong process adherence.",feedback:"Work on active listening.",params:mkp(9,9,8,9,9,8,9,9,9,9)},
];
const AGENTS = [
  {name:"Priya Sharma",dept:"Customer Support",score:94,audits:48},{name:"Arjun Mehta",dept:"Collections",score:87,audits:52},
  {name:"Sneha Patel",dept:"Customer Verification",score:91,audits:45},{name:"Rahul Gupta",dept:"Customer Support",score:76,audits:39},
  {name:"Kavya Nair",dept:"Collections",score:65,audits:41},{name:"Vikram Singh",dept:"Customer Verification",score:89,audits:47},
  {name:"Ananya Roy",dept:"Customer Support",score:82,audits:50},{name:"Deepak Joshi",dept:"Collections",score:73,audits:36},
];
const PHEAT = [
  {name:"Greeting",cs:92,col:88,cv:95},{name:"Communication",cs:85,col:79,cv:90},
  {name:"Listening",cs:78,col:72,cv:84},{name:"Correct Info",cs:88,col:81,cv:91},
  {name:"Process",cs:76,col:74,cv:87},{name:"Documentation",cs:82,col:77,cv:89},
  {name:"Compliance",cs:90,col:84,cv:93},{name:"Resolution",cs:80,col:75,cv:86},
  {name:"Closing",cs:88,col:83,cv:92},{name:"Ticket Update",cs:73,col:69,cv:80},
];
const TREND_DATA = {
  "Customer Support":[79,81,83,82,85,87],"Collections":[72,74,76,75,78,80],"Customer Verification":[84,86,87,88,89,91],
};
const AGENT_SCORES = {
  "Priya Sharma":[10,9,9,10,9,10,10,9,9,9],"Arjun Mehta":[9,9,8,9,8,8,9,9,9,9],
  "Sneha Patel":[10,9,9,9,10,9,10,9,8,9],"Rahul Gupta":[8,7,8,6,7,6,8,8,9,7],
  "Kavya Nair":[7,6,5,7,6,6,5,7,6,8],"Vikram Singh":[9,9,8,9,9,8,9,9,9,9],
  "Ananya Roy":[8,8,7,9,8,8,9,8,9,8],"Deepak Joshi":[7,7,6,7,7,6,7,7,8,7],
};
const DEPT_PARAM_SCORES = {
  "Customer Support":[92,85,78,88,76,82,90,80,88,73],
  "Collections":[88,79,72,81,74,77,84,75,83,69],
  "Customer Verification":[95,90,84,91,87,89,93,86,92,80],
};
const DEPT_AGENTS = {
  "Customer Support":["Priya Sharma","Rahul Gupta","Ananya Roy"],
  "Collections":["Arjun Mehta","Kavya Nair","Deepak Joshi"],
  "Customer Verification":["Sneha Patel","Vikram Singh"],
};
const _cd=[4,7,5,9,3,0,0,6,8,4,11,7,5,3,0,0,9,6,8,10,5,0,0,7,4,6,9,5,3,0,0];
const CAL_DATA=Object.fromEntries(_cd.map((v,i)=>[`2026-03-${String(i+1).padStart(2,"0")}`,v]));

const Bar = ({v,max=100,color}) => <div style={{background:C.border,borderRadius:3,height:6,overflow:"hidden"}}><div style={{width:`${(v/max)*100}%`,height:"100%",background:color||C.accent,borderRadius:3,transition:"width .4s"}}/></div>;
const Badge = ({label,color}) => <span style={{background:color+"22",color,padding:"2px 10px",borderRadius:20,fontSize:11,fontWeight:700}}>{label}</span>;
const TBadge = ({type}) => <span style={{background:type==="Call"?C.accentS:C.goldS,color:type==="Call"?C.accent:C.gold,padding:"2px 8px",borderRadius:20,fontSize:10,fontWeight:700}}>{type}</span>;
const Ring = ({score,size=72}) => {
  const b=getBand(score),r=(size-10)/2,ci=2*Math.PI*r,da=(score/100)*ci,h=size/2;
  return <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}><circle cx={h} cy={h} r={r} fill="none" stroke={C.border} strokeWidth={6}/><circle cx={h} cy={h} r={r} fill="none" stroke={b.c} strokeWidth={6} strokeDasharray={`${da} ${ci}`} strokeLinecap="round"/><text x={h} y={h+1} textAnchor="middle" dominantBaseline="middle" fill={b.c} fontSize={size/4.5} fontWeight="800" style={{transform:`rotate(90deg)`,transformOrigin:`${h}px ${h}px`,fontFamily:"monospace"}}>{score}</text></svg>;
};

const AuditViewModal = ({audit,onClose}) => {
  const b=getBand(audit.score);
  return <div onClick={onClose} style={{position:"fixed",inset:0,background:"#000000aa",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div onClick={e=>e.stopPropagation()} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:20,width:"100%",maxWidth:780,maxHeight:"92vh",overflowY:"auto"}}>
      <div style={{padding:"20px 26px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"flex-start",gap:14,position:"sticky",top:0,background:C.card,zIndex:10,borderRadius:"20px 20px 0 0"}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:5}}><span style={{fontFamily:"monospace",fontSize:13,color:C.accent,fontWeight:700}}>{audit.id}</span><TBadge type={audit.type}/><Badge label={b.l} color={b.c}/></div>
          <div style={{fontSize:19,fontWeight:800,color:C.text,marginBottom:2}}>{audit.agent}</div>
          <div style={{fontSize:12,color:C.muted}}>{audit.dept} - Audited by {audit.auditor}</div>
        </div>
        <div style={{textAlign:"center",background:b.c+"11",border:`1px solid ${b.c}33`,borderRadius:12,padding:"12px 20px"}}>
          <div style={{fontSize:38,fontWeight:900,color:b.c,fontFamily:"monospace",lineHeight:1}}>{audit.score}</div>
          <div style={{fontSize:10,color:b.c,fontWeight:700,marginTop:3}}>{b.l}</div>
        </div>
        <button onClick={onClose} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.muted,borderRadius:8,width:32,height:32,cursor:"pointer",fontSize:18,flexShrink:0}}>×</button>
      </div>
      <div style={{padding:"12px 26px",background:C.surface,borderBottom:`1px solid ${C.border}`,display:"flex",flexWrap:"wrap",gap:18}}>
        {[["Audit Date",audit.date],["Audit Time",audit.auditTime||"--"],["Conv. Date",audit.convDate||audit.date],["Conv. Time",audit.convTime||"--"],["Reference",audit.ref||"--"],["Ticket",audit.ticketId||"--"],["Auditor",audit.auditor]].map(([k,v])=>
          <div key={k}><div style={{fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase",marginBottom:2}}>{k}</div><div style={{fontSize:12,color:C.text,fontWeight:500}}>{v}</div></div>)}
        {audit.type==="Call"&&<div><div style={{fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase",marginBottom:2}}>Recording</div>
          {audit.callLink?<a href={audit.callLink} target="_blank" rel="noreferrer" style={{fontSize:12,color:C.accent,fontWeight:500,textDecoration:"none"}}>Open ↗</a>:<span style={{fontSize:12,color:C.muted}}>--</span>}
        </div>}
      </div>
      <div style={{padding:"18px 26px"}}>
        <div style={{fontSize:12,fontWeight:700,color:C.muted,textTransform:"uppercase",marginBottom:10}}>Audit Parameters</div>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {PARAMS.map(p=>{const val=Math.min(10,Math.max(0,Number(audit.params?.[p])||Math.round(audit.score/10)));const pb=getBand(val*10);
            return <div key={p} style={{display:"grid",gridTemplateColumns:"1fr 80px 36px",alignItems:"center",gap:12,padding:"9px 13px",background:C.surface,borderRadius:9,border:`1px solid ${C.border}`}}>
              <div><div style={{fontSize:11,color:C.text,fontWeight:500,marginBottom:3}}>{p}</div><Bar v={val} max={10} color={pb.c}/></div>
              <div style={{background:C.border,borderRadius:3,height:6,overflow:"hidden"}}><div style={{height:"100%",background:pb.c,width:`${val*10}%`}}/></div>
              <div style={{textAlign:"center",fontSize:14,fontWeight:800,color:pb.c,fontFamily:"monospace"}}>{val}</div>
            </div>;})}
        </div>
        <div style={{marginTop:12,padding:"10px 16px",background:b.c+"11",border:`1px solid ${b.c}33`,borderRadius:9,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontSize:12,fontWeight:600,color:C.text}}>Overall Quality Score</span>
          <span style={{fontSize:18,fontWeight:900,color:b.c,fontFamily:"monospace"}}>{audit.score}<span style={{fontSize:10,color:C.muted}}>/100</span></span>
        </div>
        {(audit.comments||audit.feedback)&&<div style={{marginTop:14,display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {[["Comments",audit.comments],["Feedback",audit.feedback]].map(([t,v])=>v?<div key={t}><div style={{fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase",marginBottom:5}}>{t}</div><div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:9,padding:"10px 13px",fontSize:11,color:C.text,lineHeight:1.6}}>{v}</div></div>:null)}
        </div>}
      </div>
      <div style={{padding:"14px 26px",borderTop:`1px solid ${C.border}`,display:"flex",gap:8,justifyContent:"flex-end",borderRadius:"0 0 20px 20px"}}>
        <button onClick={onClose} style={{...PB}}>Close</button>
      </div>
    </div>
  </div>;
};

const ScoringModal = ({row,allRows,idx,onNavigate,onClose,onSave,aiMode}) => {
  const [scores,setScores]=useState({...row.params});
  const [comments,setComments]=useState(row.comments||"");
  const [feedback,setFeedback]=useState(row.feedback||"");
  const qs=Math.round((Object.values(scores).reduce((a,v)=>a+(+v||0),0)/(PARAMS.length*10))*100);
  const b=getBand(qs);
  return <div style={{position:"fixed",inset:0,background:"#000000aa",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:20,width:"100%",maxWidth:780,maxHeight:"92vh",overflowY:"auto"}}>
      <div style={{padding:"16px 22px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:12,position:"sticky",top:0,background:C.card,zIndex:10,borderRadius:"20px 20px 0 0"}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",gap:8,marginBottom:3}}><TBadge type={row.type}/><span style={{fontFamily:"monospace",fontSize:12,color:C.accent}}>{row.ref}</span>{aiMode&&<span style={{background:C.goldS,color:C.gold,padding:"2px 8px",borderRadius:20,fontSize:10,fontWeight:700}}>AI</span>}</div>
          <div style={{fontSize:15,fontWeight:700,color:C.text}}>{row.agent} - {row.dept}</div>
        </div>
        <div style={{textAlign:"center",background:b.c+"11",border:`1px solid ${b.c}33`,borderRadius:10,padding:"8px 14px"}}>
          <div style={{fontSize:26,fontWeight:900,color:b.c,fontFamily:"monospace",lineHeight:1}}>{qs}</div>
          <div style={{fontSize:10,color:b.c,fontWeight:700}}>{b.l}</div>
        </div>
        <div style={{display:"flex",gap:4,alignItems:"center"}}>
          <button onClick={()=>onNavigate(idx-1)} disabled={idx===0} style={{background:C.surface,border:`1px solid ${C.border}`,color:idx===0?C.dim:C.text,borderRadius:7,width:28,height:28,cursor:idx===0?"default":"pointer",fontSize:13}}>‹</button>
          <span style={{fontSize:11,color:C.muted,padding:"0 5px"}}>{idx+1}/{allRows.length}</span>
          <button onClick={()=>onNavigate(idx+1)} disabled={idx===allRows.length-1} style={{background:C.surface,border:`1px solid ${C.border}`,color:idx===allRows.length-1?C.dim:C.text,borderRadius:7,width:28,height:28,cursor:idx===allRows.length-1?"default":"pointer",fontSize:13}}>›</button>
        </div>
        <button onClick={onClose} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.muted,borderRadius:7,width:28,height:28,cursor:"pointer",fontSize:17}}>×</button>
      </div>
      <div style={{padding:"18px 22px"}}>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {PARAMS.map(p=>{const val=+(scores[p]||0),pb=getBand(val*10);return(
            <div key={p} style={{display:"grid",gridTemplateColumns:"1fr 170px 58px",alignItems:"center",gap:10,padding:"9px 13px",background:C.surface,borderRadius:9,border:`1px solid ${C.border}`}}>
              <div><div style={{fontSize:12,color:C.text,fontWeight:500,marginBottom:3}}>{p}</div><Bar v={val} max={10} color={pb.c}/></div>
              <input type="range" min={0} max={10} step={1} value={val} onChange={e=>setScores(s=>({...s,[p]:e.target.value}))} style={{accentColor:pb.c,cursor:"pointer",width:"100%"}}/>
              <select value={scores[p]} onChange={e=>setScores(s=>({...s,[p]:e.target.value}))} style={{background:pb.c+"22",border:`1px solid ${pb.c}44`,borderRadius:7,color:pb.c,padding:"6px 4px",fontSize:14,fontWeight:700,outline:"none",textAlign:"center"}}>
                <option value="">-</option>{[0,1,2,3,4,5,6,7,8,9,10].map(n=><option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          );})}
        </div>
        <div style={{marginTop:14,display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
          {[["Audit Comments",comments,setComments],["Improvement Feedback",feedback,setFeedback]].map(([t,v,sv])=><div key={t}><label style={LB}>{t}</label><textarea value={v} onChange={e=>sv(e.target.value)} style={{...SI,minHeight:68,resize:"vertical"}} placeholder={`Enter ${t.toLowerCase()}...`}/></div>)}
        </div>
      </div>
      <div style={{padding:"13px 22px",borderTop:`1px solid ${C.border}`,display:"flex",gap:9,alignItems:"center",borderRadius:"0 0 20px 20px"}}>
        <span style={{flex:1,fontSize:12,color:C.muted}}>Score: <span style={{color:b.c,fontWeight:700,fontFamily:"monospace"}}>{qs}/100</span> - {b.l}</span>
        <button onClick={onClose} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.muted,borderRadius:9,padding:"9px 16px",cursor:"pointer",fontSize:12}}>Cancel</button>
        {idx<allRows.length-1&&<button onClick={()=>{onSave(row.id,scores,comments,feedback);onNavigate(idx+1);}} style={{background:C.surface,border:`1px solid ${C.accent}44`,color:C.accent,borderRadius:9,padding:"9px 16px",cursor:"pointer",fontWeight:600,fontSize:12}}>Save & Next</button>}
        <button onClick={()=>{onSave(row.id,scores,comments,feedback);onClose();}} style={{background:C.green,color:C.bg,border:"none",borderRadius:9,padding:"9px 22px",fontWeight:700,fontSize:13,cursor:"pointer"}}>Save</button>
      </div>
    </div>
  </div>;
};

const NewAuditForm = ({onBack}) => {
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({type:"Call",agent:"",dept:"",template:"",convDate:"",convTime:"",ref:"",ticketId:"",callLink:"",params:Object.fromEntries(PARAMS.map(p=>[p,""])),comments:"",feedback:""});
  const [mode,setMode]=useState(null);
  const [file,setFile]=useState(null);
  const [rows,setRows]=useState(null);
  const [saved,setSaved]=useState({});
  const [scoring,setScoring]=useState(null);
  const [drag,setDrag]=useState(false);
  const ac=C.accent;
  const sf=v=>setForm(f=>({...f,...v}));
  const qs=Math.round((Object.values(form.params).reduce((a,v)=>a+(+v||0),0)/(PARAMS.length*10))*100);
  const b=getBand(qs);

  const handleFile=f=>{
    if(!f)return;
    setFile(f);
    const mockRows=AGENTS.slice(0,5).map((a,i)=>({id:`R${i+1}`,agent:a.name,dept:a.dept,type:i%2===0?"Call":"Mail",ref:`REF-${1000+i}`,date:"2026-03-04",status:"Pending",params:Object.fromEntries(PARAMS.map(p=>[p,""])),comments:"",feedback:"",score:null}));
    if(mode==="ai"){
      setTimeout(()=>{
        const aiRows=mockRows.map(r=>({...r,params:Object.fromEntries(PARAMS.map(p=>[p,String(Math.floor(Math.random()*4)+7)])),status:"AI Scored",score:Math.floor(Math.random()*20)+75}));
        setRows(aiRows);
      },1500);
    } else {
      setRows(mockRows);
    }
  };

  const saveRow=(id,scores,comments,feedback)=>{
    const qs=Math.round((Object.values(scores).reduce((a,v)=>a+(+v||0),0)/(PARAMS.length*10))*100);
    setSaved(s=>({...s,[id]:{scores,comments,feedback,qs}}));
    setRows(rs=>rs.map(r=>r.id===id?{...r,params:scores,comments,feedback,score:qs,status:"Scored"}:r));
  };

  const display=rows||[];
  const scCnt=display.filter(r=>saved[r.id]||r.status==="Scored").length;
  const scoringRow=scoring!==null?display[scoring]:null;

  if(!mode) return <div style={{maxWidth:860,margin:"0 auto"}}>
    <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:26}}>
      <button onClick={onBack} style={{background:C.border,border:"none",color:C.text,borderRadius:8,padding:"8px 16px",cursor:"pointer",fontSize:13}}>‹ Back</button>
      <div><div style={{fontSize:21,fontWeight:800,color:C.text}}>Bulk Audit Upload</div><div style={{fontSize:12,color:C.muted}}>Upload file to generate audit forms</div></div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
      {[{m:"manual",icon:"⊞",title:"Manual Audit",color:C.accent,steps:["Upload CSV / Excel / PDF","Auto-populate fields","Score manually","Submit in bulk"]},{m:"ai",icon:"✦",title:"AI Audit",color:C.gold,steps:["Upload CSV / Excel / PDF","AI analyses content","Auto-scores parameters","Review & approve"]}].map(x=>(
        <div key={x.m} onClick={()=>setMode(x.m)} onMouseEnter={e=>e.currentTarget.style.borderColor=x.color} onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}
          style={{background:C.card,border:`2px solid ${C.border}`,borderRadius:16,padding:26,cursor:"pointer",transition:"border-color .2s"}}>
          <div style={{fontSize:34,marginBottom:10}}>{x.icon}</div>
          <div style={{fontSize:17,fontWeight:800,color:x.color,marginBottom:8}}>{x.title}</div>
          {x.steps.map(s=><div key={s} style={{display:"flex",gap:7,fontSize:12,color:C.muted,marginBottom:4}}><span style={{color:x.color}}>✓</span>{s}</div>)}
          <div style={{marginTop:16,background:x.color+"22",border:`1px solid ${x.color}44`,borderRadius:8,padding:"9px 0",textAlign:"center",color:x.color,fontWeight:700}}>Select {x.title}</div>
        </div>
      ))}
    </div>
  </div>;

  return <div style={{width:"100%"}}>
    {scoringRow&&<ScoringModal key={scoring} row={scoringRow} allRows={display} idx={scoring} onNavigate={i=>setScoring(i)} onClose={()=>setScoring(null)} onSave={saveRow} aiMode={mode==="ai"}/>}
    <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:22}}>
      <button onClick={()=>{setMode(null);setFile(null);setRows(null);setSaved({});}} style={{background:C.border,border:"none",color:C.text,borderRadius:8,padding:"8px 16px",cursor:"pointer",fontSize:13}}>‹ Back</button>
      <div style={{flex:1}}><div style={{fontSize:19,fontWeight:800,color:C.text}}>{mode==="ai"?"AI Bulk Audit":"Manual Bulk Audit"}</div></div>
    </div>
    {!file&&<div onDragOver={e=>{e.preventDefault();setDrag(true);}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);handleFile(e.dataTransfer.files[0]);}}
      onClick={()=>document.getElementById("bfi").click()}
      style={{border:`2px dashed ${drag?ac:C.border}`,borderRadius:16,padding:"52px 40px",textAlign:"center",background:drag?ac+"11":C.card,cursor:"pointer",marginBottom:14}}>
      <input id="bfi" type="file" accept=".csv,.xlsx,.xls,.pdf" style={{display:"none"}} onChange={e=>handleFile(e.target.files[0])}/>
      <div style={{fontSize:42,marginBottom:10}}>⊡</div>
      <div style={{fontSize:16,fontWeight:700,color:C.text,marginBottom:5}}>Drop file here or click to browse</div>
      <div style={{fontSize:12,color:C.muted}}>CSV, Excel, PDF - Max 10MB</div>
    </div>}
    {file&&!rows&&<div style={{textAlign:"center",padding:40,color:C.muted}}>Processing {file.name}...</div>}
    {rows&&<div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <div style={{fontSize:13,color:C.muted}}>{file.name} - {display.length} records - {scCnt} scored</div>
        {scCnt===0&&<button onClick={()=>setScoring(0)} style={{...PB}}>Start Audit</button>}
        {scCnt>0&&scCnt<display.length&&<button onClick={()=>setScoring(display.findIndex(r=>!saved[r.id]&&r.status!=="Scored"))} style={{...PB}}>Continue</button>}
        {scCnt===display.length&&<button style={{background:C.green,color:C.bg,border:"none",borderRadius:8,padding:"9px 18px",fontWeight:700,fontSize:13,cursor:"pointer"}}>Submit All</button>}
      </div>
      <div style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr style={{background:C.surface,borderBottom:`1px solid ${C.border}`}}>
            {[["#","40px"],["Agent",""],["Dept",""],["Type","90px"],["Ref","130px"],["Status","120px"],["Score","100px"],["","120px"]].map(([h,w])=><th key={h} style={{textAlign:"left",padding:"11px 18px",fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase",width:w||undefined}}>{h}</th>)}
          </tr></thead>
          <tbody>{display.map((r,i)=>{const sc=saved[r.id];const bnd=sc?getBand(sc.qs):null;return(
            <tr key={r.id} style={{borderBottom:`1px solid ${C.border}22`}}>
              <td style={{padding:"12px 18px",fontSize:12,color:C.muted}}>{i+1}</td>
              <td style={{padding:"12px 18px",fontSize:13,color:C.text,fontWeight:600}}>{r.agent}</td>
              <td style={{padding:"12px 18px",fontSize:12,color:C.muted}}>{r.dept}</td>
              <td style={{padding:"12px 18px"}}><TBadge type={r.type}/></td>
              <td style={{padding:"12px 18px",fontSize:12,color:C.muted,fontFamily:"monospace"}}>{r.ref}</td>
              <td style={{padding:"12px 18px"}}><Badge label={sc?"Scored":r.status} color={sc?C.green:r.status==="AI Scored"?C.gold:C.muted}/></td>
              <td style={{padding:"12px 18px",fontSize:14,fontWeight:800,color:bnd?bnd.c:C.dim,fontFamily:"monospace"}}>{sc?`${sc.qs}%`:"--"}</td>
              <td style={{padding:"12px 18px"}}>
                {sc&&<button onClick={()=>setScoring(i)} style={{background:"none",border:`1px solid ${C.accent}44`,color:C.accent,borderRadius:6,padding:"5px 14px",cursor:"pointer",fontSize:12}}>Edit</button>}
                {!sc&&<button onClick={()=>setScoring(i)} style={{background:C.accentS,border:`1px solid ${C.accent}44`,color:C.accent,borderRadius:6,padding:"5px 14px",cursor:"pointer",fontSize:12}}>Score</button>}
              </td>
            </tr>);
          })}</tbody>
        </table>
      </div>
    </div>}
  </div>;
};

const ParameterAnalysis = () => {
  const [dept,setDept]=useState("");
  const [agent,setAgent]=useState("All");
  const [template,setTemplate]=useState("");
  const [calYear,setCalYear]=useState(2026);
  const [calMonth,setCalMonth]=useState(2);
  const [selDates,setSelDates]=useState([]);
  const [preset,setPreset]=useState("");
  const [presetGroup,setPresetGroup]=useState("Day");
  const [submitted,setSubmitted]=useState(false);
  const [loading,setLoading]=useState(false);
  const [activeTab,setActiveTab]=useState("table");

  const NOW=new Date(2026,2,4);
  const iso=d=>new Date(d).toISOString().slice(0,10);
  const daysBack=n=>[...Array(n)].map((_,i)=>{const d=new Date(NOW);d.setDate(NOW.getDate()-(n-1-i));return iso(d);});
  const weekDates=w=>{const sun=new Date(NOW);sun.setDate(NOW.getDate()-NOW.getDay()-w*7);return[...Array(7)].map((_,i)=>{const d=new Date(sun);d.setDate(sun.getDate()+i);return iso(d);});};
  const monthDates=(y,m)=>{const days=new Date(y,m+1,0).getDate();return[...Array(days)].map((_,i)=>iso(new Date(y,m,i+1)));};

  const GROUPS={
    Day:[
      {id:"today",label:"Today",dates:[iso(NOW)]},
      {id:"yesterday",label:"Yesterday",dates:daysBack(2).slice(0,1)},
      {id:"last7",label:"Last 7 Days",dates:daysBack(7)},
      {id:"last14",label:"Last 14 Days",dates:daysBack(14)},
      {id:"last30",label:"Last 30 Days",dates:daysBack(30)},
    ],
    Week:[
      {id:"this_week",label:"This Week",dates:weekDates(0)},
      {id:"last_week",label:"Last Week",dates:weekDates(1)},
    ],
    Month:[
      {id:"this_month",label:"This Month",dates:monthDates(2026,2)},
      {id:"last_month",label:"Last Month",dates:monthDates(2026,1)},
      ...["January","February","March","April","May","June","July","August","September","October","November","December"].map((m,i)=>({id:`m${i}`,label:m+" 2026",dates:monthDates(2026,i)})),
    ],
    Quarter:[
      {id:"q1",label:"Q1 - Jan to Mar",dates:[...monthDates(2026,0),...monthDates(2026,1),...monthDates(2026,2)]},
      {id:"q2",label:"Q2 - Apr to Jun",dates:[...monthDates(2026,3),...monthDates(2026,4),...monthDates(2026,5)]},
    ],
  };

  const handleDept=d=>{setDept(d);setAgent("All");const tMap={"Customer Support":"CS QC Template","Collections":"Collections Template","Customer Verification":"Verification Template"};setTemplate(d?tMap[d]||"":"");setSubmitted(false);};
  const handleAgent=a=>{setAgent(a);setSubmitted(false);};
  const toggleDate=iso_d=>{setSelDates(ds=>ds.includes(iso_d)?ds.filter(x=>x!==iso_d):[...ds,iso_d]);};

  const first=new Date(calYear,calMonth,1).getDay(),total=new Date(calYear,calMonth+1,0).getDate();
  const cells=[...Array(first).fill(null),...Array(total).fill(0).map((_,i)=>i+1)];

  const getScore=pi=>{
    if(agent!=="All"&&AGENT_SCORES[agent]) return Math.round(AGENT_SCORES[agent][pi]*10);
    if(dept) return DEPT_PARAM_SCORES[dept]?.[pi]||80;
    return Math.round(Object.values(DEPT_PARAM_SCORES).reduce((a,v)=>a+v[pi],0)/3);
  };
  const reportRows=PARAMS.map((p,i)=>{
    const score=getScore(i),prev=Math.max(50,score-Math.floor(Math.random()*8)+2),trend=score-prev;
    return {name:p,score,prev,trend,band:getBand(score),audits:selDates.reduce((a,d)=>(CAL_DATA[d]||0)+a,0)};
  });
  const overallAvg=Math.round(reportRows.reduce((a,r)=>a+r.score,0)/reportRows.length);
  const overallBand=getBand(overallAvg);
  const trendVals=dept?TREND_DATA[dept]:[81,83,84,84,86,88];
  const trendWeeks=["W1","W2","W3","W4","W5","W6"];

  const canSubmit=dept&&selDates.length>0;

  const dl=(content,name,type)=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();};
  const fname=`QC_${dept.replace(/ /g,"_")}_${new Date().toISOString().slice(0,10)}`;
  const expHdr=["Parameter","Score (%)","Band","vs Prev","Trend","Audits"];
  const expRows=sep=>reportRows.map(r=>[r.name,r.score,r.band.l,`${r.trend>=0?"+":""}${r.trend}%`,r.trend>=0?"Up":"Down",r.audits].join(sep));
  const doExportCSV=()=>dl([`"QC Analysis"`,`"Dept:","${dept}"`,`"Agent:","${agent}"`,``,expHdr.join(","),...expRows(","),`"","","","","Overall",${overallAvg}%`].join("\n"),fname+".csv","text/csv");
  const doExportExcel=()=>dl([`QC Analysis`,`Dept:\t${dept}`,`Agent:\t${agent}`,``,expHdr.join("\t"),...expRows("\t"),`\t\t\t\tOverall\t${overallAvg}%`].join("\n"),fname+".xls","application/vnd.ms-excel");
  const doExportPDF=()=>{
    const win=window.open("","_blank");if(!win)return;
    const trs=reportRows.map(r=>`<tr><td>${r.name}</td><td style="color:${r.band.c}">${r.score}%</td><td>${r.band.l}</td><td style="color:${r.trend>=0?"green":"red"}">${r.trend>=0?"↑":"↓"}${Math.abs(r.trend)}%</td><td>${r.audits}</td></tr>`).join("");
    win.document.write(`<html><head><title>QC</title><style>body{font:13px sans-serif;padding:20px}table{width:100%;border-collapse:collapse}th,td{padding:7px;border-bottom:1px solid #ddd;text-align:left}th{background:#eee;font-size:11px;text-transform:uppercase}tfoot td{font-weight:700}@media print{button{display:none}}</style></head><body><h2>${dept} - Parameter Analysis</h2><p>${agent} | ${selDates.length} dates | ${new Date().toLocaleDateString()}</p><table><thead><tr><th>Parameter</th><th>Score</th><th>Band</th><th>Trend</th><th>Audits</th></tr></thead><tbody>${trs}</tbody><tfoot><tr><td colspan="4">Overall</td><td style="color:${overallBand.c}">${overallAvg}%</td></tr></tfoot></table><br><button onclick="window.print()">Print / PDF</button></body></html>`);
    win.document.close();setTimeout(()=>win.print(),400);
  };

  return <div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
      <div><h1 style={{color:C.text,fontSize:24,fontWeight:800,margin:0}}>Parameter Analysis</h1><p style={{color:C.muted,fontSize:12,margin:"4px 0 0"}}>Select filters, pick dates, generate report</p></div>
      <div style={{display:"flex",gap:6}}>
        {[["1","Filters",!!dept],["2","Dates",selDates.length>0],["3","Report",submitted]].map(([n,l,done],i)=>(
          <div key={n} style={{display:"flex",alignItems:"center",gap:5}}>
            <div style={{width:24,height:24,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,background:done?C.green:i===0&&dept?C.accent:C.border,color:done||i===0&&dept?C.bg:C.muted}}>{done?"✓":n}</div>
            <span style={{fontSize:11,color:done?C.green:C.muted}}>{l}</span>
            {i<2&&<span style={{color:C.dim}}>›</span>}
          </div>
        ))}
      </div>
    </div>

    <div style={{background:C.card,borderRadius:12,border:`1px solid ${dept?C.accent:C.border}`,padding:20,marginBottom:16}}>
      <div style={{fontSize:12,fontWeight:700,color:C.accent,marginBottom:14}}>Step 1 - Select Filters</div>
      <div style={{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-end"}}>
        <div style={{minWidth:200}}>
          <div style={LB}>Department *</div>
          <select value={dept} onChange={e=>handleDept(e.target.value)} style={{background:C.surface,border:`2px solid ${dept?C.accent:C.border}`,borderRadius:8,color:dept?C.accent:C.muted,padding:"9px 14px",fontSize:13,outline:"none",cursor:"pointer",width:"100%"}}>
            <option value="">-- Select Department --</option>
            {["Customer Support","Collections","Customer Verification"].map(d=><option key={d}>{d}</option>)}
          </select>
        </div>
        <div style={{minWidth:200,opacity:dept?1:0.4}}>
          <div style={LB}>Agent</div>
          <select value={agent} onChange={e=>handleAgent(e.target.value)} style={{background:C.surface,border:`1px solid ${agent!=="All"?C.gold:C.border}`,borderRadius:8,color:agent!=="All"?C.gold:C.muted,padding:"9px 14px",fontSize:13,outline:"none",cursor:"pointer",width:"100%"}}>
            <option value="All">All Agents</option>
            {(dept?DEPT_AGENTS[dept]||[]:Object.keys(AGENT_SCORES)).map(a=><option key={a}>{a}</option>)}
          </select>
        </div>
        <div style={{minWidth:200,opacity:dept?1:0.4}}>
          <div style={LB}>Template {dept&&<span style={{color:C.green,fontWeight:700,marginLeft:4}}>Auto-mapped</span>}</div>
          <select value={template} onChange={e=>setTemplate(e.target.value)} style={{background:C.surface,border:`1px solid ${dept?C.green+"88":C.border}`,borderRadius:8,color:dept?C.green:C.muted,padding:"9px 14px",fontSize:13,outline:"none",cursor:"pointer",width:"100%"}}>
            <option value="">-- Template --</option>
            {["CS QC Template","Collections Template","Verification Template"].map(t=><option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
    </div>

    <div style={{background:C.card,borderRadius:12,border:`1px solid ${selDates.length>0?C.accent:C.border}`,padding:20,marginBottom:16,opacity:dept?1:0.5}}>
      <div style={{fontSize:12,fontWeight:700,color:C.accent,marginBottom:14}}>Step 2 - Select Dates {selDates.length>0&&<span style={{color:C.green,marginLeft:8}}>({selDates.length} selected)</span>}</div>
      <div style={{display:"flex",gap:0,borderRadius:10,border:`1px solid ${C.border}`,overflow:"hidden",maxHeight:380}}>
        <div style={{width:200,borderRight:`1px solid ${C.border}`,overflowY:"auto",flexShrink:0}}>
          <div style={{display:"flex",borderBottom:`1px solid ${C.border}`}}>
            {["Day","Week","Month","Quarter"].map(g=><button key={g} onClick={()=>setPresetGroup(g)} style={{flex:1,padding:"8px 4px",border:"none",cursor:"pointer",fontSize:10,fontWeight:presetGroup===g?700:400,background:presetGroup===g?C.accent:"transparent",color:presetGroup===g?C.bg:C.muted}}>{g}</button>)}
          </div>
          {(GROUPS[presetGroup]||[]).map(opt=>{const active=preset===opt.id;return(
            <div key={opt.id} onClick={()=>{setPreset(opt.id);setSubmitted(false);setSelDates(opt.dates);if(opt.dates[0]){const p=opt.dates[0].split("-");setCalYear(+p[0]);setCalMonth(+p[1]-1);}}}
              style={{padding:"8px 14px",fontSize:12,color:active?C.accent:C.text,background:active?C.accentS:"transparent",fontWeight:active?600:400,cursor:"pointer",borderLeft:`3px solid ${active?C.accent:"transparent"}`}}>
              {opt.label}
            </div>
          );})}
          <div style={{borderTop:`1px solid ${C.border}`}}>
            <div onClick={()=>setPreset("custom")} style={{padding:"9px 14px",fontSize:12,color:preset==="custom"?C.accent:C.muted,cursor:"pointer",borderLeft:`3px solid ${preset==="custom"?C.accent:"transparent"}`}}>Custom Range</div>
          </div>
        </div>
        <div style={{flex:1,padding:16}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <button onClick={()=>{let m=calMonth-1,y=calYear;if(m<0){m=11;y--;}setCalMonth(m);setCalYear(y);}} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.text,cursor:"pointer",fontSize:13,width:28,height:28,borderRadius:6}}>‹</button>
            <span style={{fontSize:14,fontWeight:700,color:C.text}}>{MONTHS[calMonth]} {calYear}</span>
            <button onClick={()=>{let m=calMonth+1,y=calYear;if(m>11){m=0;y++;}setCalMonth(m);setCalYear(y);}} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.text,cursor:"pointer",fontSize:13,width:28,height:28,borderRadius:6}}>›</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:4}}>
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=><div key={d} style={{textAlign:"center",fontSize:11,color:C.muted,fontWeight:600,padding:"4px 0"}}>{d}</div>)}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>
            {cells.map((d,i)=>{
              const isoD=d?`${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`:null;
              const isSel=isoD&&selDates.includes(isoD);
              const isToday=d&&new Date(calYear,calMonth,d).toDateString()===new Date(2026,2,4).toDateString();
              const isWknd=d&&[0,6].includes(new Date(calYear,calMonth,d).getDay());
              return <div key={i} onClick={()=>{if(isoD){setPreset("custom");setSubmitted(false);toggleDate(isoD);}}}
                style={{height:36,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:isSel||isToday?700:400,cursor:d?"pointer":"default",background:isSel?C.accent:isToday?C.accentS:"transparent",color:isSel?C.bg:isToday?C.accent:isWknd?C.muted:C.text,border:`1px solid ${isSel?C.accent:isToday?C.accent+"66":"transparent"}`,userSelect:"none"}}>
                {d||""}
              </div>;
            })}
          </div>
          {selDates.length>0&&<div style={{marginTop:12,padding:"8px 12px",background:C.surface,borderRadius:8,border:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <span style={{fontSize:11,color:C.green,fontWeight:600}}>✓ {selDates.length} date{selDates.length!==1?"s":""} selected</span>
            <button onClick={()=>{setSelDates([]);setPreset("");}} style={{background:"none",border:`1px solid ${C.border}`,color:C.muted,borderRadius:5,padding:"2px 9px",cursor:"pointer",fontSize:11}}>Clear all</button>
          </div>}
        </div>
      </div>
    </div>

    <div style={{display:"flex",justifyContent:"flex-end",marginBottom:22}}>
      <button onClick={()=>{if(!canSubmit)return;setLoading(true);setTimeout(()=>{setLoading(false);setSubmitted(true);setActiveTab("table");},1200);}} style={{...PB,opacity:canSubmit?1:0.4,cursor:canSubmit?"pointer":"not-allowed"}}>
        {loading?"Generating...":"Generate Report"}
      </button>
    </div>

    {submitted&&<div>
      <div style={{display:"flex",gap:6,marginBottom:14,background:C.card,borderRadius:10,padding:6,border:`1px solid ${C.border}`}}>
        {[["table","Analysis Table"],["trend","Trend Graph"],["heatmap","Heatmap"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>setActiveTab(id)} style={{padding:"8px 18px",border:"none",cursor:"pointer",fontSize:12,fontWeight:activeTab===id?700:400,background:activeTab===id?C.accent:"transparent",color:activeTab===id?C.bg:C.muted,borderRadius:7}}>{lbl}</button>
        ))}
      </div>

      {activeTab==="table"&&<div style={{background:C.card,borderRadius:12,border:`1px solid ${C.border}`,overflow:"hidden",marginBottom:14}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr style={{background:C.surface}}>
            {["Parameter","Score","Band","vs Prev","Audits"].map(h=><th key={h} style={{textAlign:"left",padding:"12px 16px",fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase"}}>{h}</th>)}
          </tr></thead>
          <tbody>{reportRows.map((r,i)=>(
            <tr key={r.name} style={{borderTop:`1px solid ${C.border}`,background:i%2===0?"transparent":C.surface+"44"}}>
              <td style={{padding:"11px 16px",fontSize:12,color:C.text,fontWeight:500}}>{r.name}</td>
              <td style={{padding:"11px 16px"}}><div style={{display:"flex",alignItems:"center",gap:10}}><Bar v={r.score} color={r.band.c}/><span style={{fontSize:13,fontWeight:800,color:r.band.c,fontFamily:"monospace",minWidth:36}}>{r.score}%</span></div></td>
              <td style={{padding:"11px 16px"}}><Badge label={r.band.l} color={r.band.c}/></td>
              <td style={{padding:"11px 16px",fontSize:12,color:r.trend>=0?C.green:C.red,fontWeight:700}}>{r.trend>=0?"↑":"↓"}{Math.abs(r.trend)}%</td>
              <td style={{padding:"11px 16px",fontSize:12,color:C.muted}}>{r.audits}</td>
            </tr>
          ))}</tbody>
        </table>
        <div style={{padding:"10px 16px",borderTop:`1px solid ${C.border}`,background:C.surface,display:"flex",justifyContent:"space-between"}}>
          <span style={{fontSize:12,color:C.muted}}>Overall Average</span>
          <span style={{fontSize:16,fontWeight:900,color:overallBand.c,fontFamily:"monospace"}}>{overallAvg}% - {overallBand.l}</span>
        </div>
      </div>}

      {activeTab==="trend"&&<div style={{background:C.card,borderRadius:12,border:`1px solid ${C.border}`,padding:22,marginBottom:14}}>
        <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:16}}>6-Week Quality Trend - {dept||"All Departments"}</div>
        <div style={{display:"flex",alignItems:"flex-end",gap:10,height:140,marginBottom:8}}>
          {trendVals.map((v,i)=>{const bc=getBand(v).c;return(
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <span style={{fontSize:10,color:bc,fontWeight:700,fontFamily:"monospace"}}>{v}%</span>
              <div style={{width:"100%",borderRadius:"4px 4px 0 0",background:`linear-gradient(to top,${bc},${bc}66)`,height:`${Math.round(((v-55)/50)*120)}px`}}/>
              <span style={{fontSize:10,color:C.muted}}>{trendWeeks[i]}</span>
            </div>
          );})}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:6,marginTop:14}}>
          {reportRows.map(r=>(
            <div key={r.name} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 12px",background:C.surface,borderRadius:8,border:`1px solid ${C.border}`}}>
              <div style={{flex:1,fontSize:11,color:C.text}}>{r.name}</div>
              <span style={{fontSize:13,fontWeight:800,color:r.band.c,fontFamily:"monospace"}}>{r.score}%</span>
              <span style={{color:r.trend>=0?C.green:C.red,fontSize:11,fontWeight:700}}>{r.trend>=0?"↑":"↓"}{Math.abs(r.trend)}%</span>
            </div>
          ))}
        </div>
      </div>}

      {activeTab==="heatmap"&&<div style={{background:C.card,borderRadius:12,border:`1px solid ${C.border}`,overflow:"hidden",marginBottom:14}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead><tr style={{background:C.surface}}>
            <th style={{textAlign:"left",padding:"12px 16px",fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase",minWidth:200}}>Parameter</th>
            {agent!=="All"
              ?<th style={{padding:"12px 10px",fontSize:10,color:C.gold,fontWeight:700,textTransform:"uppercase",textAlign:"center"}}>{agent}</th>
              :["Customer Support","Collections","Customer Verification"].filter(d=>!dept||d===dept).map(d=><th key={d} style={{padding:"12px 10px",fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase",textAlign:"center"}}>{d.replace("Customer ","")}</th>)
            }
            <th style={{padding:"12px 10px",fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase",textAlign:"center",minWidth:80}}>Avg</th>
          </tr></thead>
          <tbody>{reportRows.map((r,pi)=>{
            const deptList=dept?[dept]:["Customer Support","Collections","Customer Verification"];
            const vals=agent!=="All"?[Math.round((AGENT_SCORES[agent]?.[pi]||7)*10)]:deptList.map(d=>DEPT_PARAM_SCORES[d]?.[pi]||80);
            const avg=Math.round(vals.reduce((a,v)=>a+v,0)/vals.length);
            const ab=getBand(avg);
            return <tr key={r.name} style={{borderTop:`1px solid ${C.border}`,background:pi%2===0?"transparent":C.surface+"44"}}>
              <td style={{padding:"10px 16px"}}>
                <div style={{fontSize:12,color:C.text,fontWeight:500,marginBottom:3}}>{r.name}</div>
                <Bar v={avg} color={ab.c}/>
              </td>
              {vals.map((v,vi)=>{const vc=v>=90?C.green:v>=80?C.accent:v>=70?C.amber:C.red;return(
                <td key={vi} style={{padding:"8px 10px",textAlign:"center"}}>
                  <span style={{background:vc+"22",color:vc,padding:"4px 12px",borderRadius:20,fontSize:12,fontWeight:700,fontFamily:"monospace"}}>{v}%</span>
                </td>);})}
              <td style={{padding:"8px 10px",textAlign:"center"}}>
                <span style={{background:ab.c+"33",color:ab.c,padding:"4px 12px",borderRadius:20,fontSize:13,fontWeight:900,fontFamily:"monospace",border:`1px solid ${ab.c}44`}}>{avg}%</span>
              </td>
            </tr>;
          })}</tbody>
        </table>
      </div>}

      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:"16px 20px",display:"flex",alignItems:"center",gap:12}}>
        <div style={{flex:1}}>
          <div style={{fontSize:13,fontWeight:700,color:C.text}}>Export Report</div>
          <div style={{fontSize:11,color:C.muted,marginTop:2}}>{dept} - {agent!=="All"?agent:"All Agents"} - {selDates.length} dates</div>
        </div>
        {[{f:"CSV",color:C.accent,fn:doExportCSV},{f:"Excel",color:C.green,fn:doExportExcel},{f:"PDF",color:C.red,fn:doExportPDF}].map(({f,color,fn})=>(
          <button key={f} onClick={fn} style={{background:color+"22",border:`1px solid ${color}55`,color,borderRadius:9,padding:"10px 20px",cursor:"pointer",fontWeight:700,fontSize:13}}>
            {f}
          </button>
        ))}
      </div>
    </div>}
  </div>;
};

const INIT_USERS=AGENTS.map((a,i)=>({id:i+1,name:a.name,empId:`EMP-${1000+i}`,email:`${a.name.split(" ")[0].toLowerCase()}@co.com`,dept:a.dept,role:"Agent",active:a.score>=70,score:a.score,joined:`2024-0${(i%9)+1}-${String((i*7+10)%28+1).padStart(2,"0")}`,phone:`+91 98${String(8000000+i*111111).slice(0,8)}`}));

const ModalForm=({title,form,setForm,onSave,onClose,btnLabel,depts,roles})=>(
  <div style={OV}><div style={{...MD,width:460}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
      <div style={{fontSize:15,fontWeight:800,color:C.text}}>{title}</div>
      <button onClick={onClose} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:18}}>×</button>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      {[["Full Name","name","text"],["Email","email","email"],["Phone","phone","text"]].map(([l,k,t])=>(
        <div key={k} style={{gridColumn:k==="name"?"1/-1":"auto"}}><label style={LB}>{l}</label>
          <input type={t} value={form[k]||""} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} style={SI}/>
        </div>
      ))}
      <div><label style={LB}>Department</label>
        <select value={form.dept||""} onChange={e=>setForm(f=>({...f,dept:e.target.value}))} style={{...SI,cursor:"pointer"}}>
          {depts.map(d=><option key={d}>{d}</option>)}
        </select>
      </div>
      <div><label style={LB}>Role</label>
        <select value={form.role||""} onChange={e=>setForm(f=>({...f,role:e.target.value}))} style={{...SI,cursor:"pointer"}}>
          {roles.map(r=><option key={r}>{r}</option>)}
        </select>
      </div>
    </div>
    <div style={{display:"flex",gap:10,marginTop:20,justifyContent:"flex-end"}}>
      <button onClick={onClose} style={{padding:"9px 20px",borderRadius:8,border:`1px solid ${C.border}`,background:"none",color:C.muted,cursor:"pointer",fontWeight:600}}>Cancel</button>
      <button onClick={onSave} style={{...PB}}>{btnLabel}</button>
    </div>
  </div></div>
)

const UserMgmt = () => {
  const [users,setUsers]=useState(INIT_USERS);
  const [editUser,setEditUser]=useState(null);
  const [editForm,setEditForm]=useState({});
  const [addOpen,setAddOpen]=useState(false);
  const [addForm,setAddForm]=useState({name:"",email:"",phone:"",dept:"Customer Support",role:"Agent"});
  const [search,setSearch]=useState("");
  const [filterRole,setFilterRole]=useState("All");
  const [filterStatus,setFilterStatus]=useState("All");
  const [toast,setToast]=useState(null);
  const [confirmDisable,setConfirmDisable]=useState(null);
  const roles=["Agent","Auditor (QA)","Manager","Admin"];
  const depts=["Customer Support","Collections","Customer Verification"];
  const showToast=(msg,color=C.green)=>{setToast({msg,color});setTimeout(()=>setToast(null),2500);};
  const toggleActive=(id)=>{const u=users.find(x=>x.id===id);setUsers(us=>us.map(x=>x.id===id?{...x,active:!x.active}:x));showToast(`${u.name} ${u.active?"disabled":"enabled"}`,u.active?C.amber:C.green);setConfirmDisable(null);};
  const openEdit=(u)=>{setEditUser(u);setEditForm({name:u.name,email:u.email,dept:u.dept,role:u.role,phone:u.phone});};
  const saveEdit=()=>{setUsers(us=>us.map(x=>x.id===editUser.id?{...x,...editForm}:x));showToast(`${editForm.name} updated`);setEditUser(null);};
  const saveAdd=()=>{
    if(!addForm.name.trim()||!addForm.email.trim()){showToast("Name & email required",C.amber);return;}
    const nid=Math.max(...users.map(u=>u.id))+1;
    setUsers(us=>[...us,{id:nid,name:addForm.name,empId:`EMP-${1000+nid}`,email:addForm.email,dept:addForm.dept,role:addForm.role,phone:addForm.phone||"--",active:true,score:80,joined:new Date().toISOString().slice(0,10)}]);
    showToast(`${addForm.name} added`);setAddOpen(false);setAddForm({name:"",email:"",phone:"",dept:"Customer Support",role:"Agent"});
  };
  const active=users.filter(u=>u.active).length;
  const filtered=users.filter(u=>{
    const s=search.toLowerCase();
    return(!s||u.name.toLowerCase().includes(s)||u.email.includes(s)||u.empId.toLowerCase().includes(s))&&(filterRole==="All"||u.role===filterRole)&&(filterStatus==="All"||(filterStatus==="Active"?u.active:!u.active));
  });

  return <div>
    {toast&&<div style={{position:"fixed",top:18,right:22,zIndex:999,background:toast.color,color:C.bg,padding:"11px 20px",borderRadius:10,fontWeight:700,fontSize:13,boxShadow:"0 4px 24px #0008"}}>{toast.msg}</div>}
    {confirmDisable&&<div style={OV}><div style={{...MD,width:360,textAlign:"center"}}>
      <div style={{fontSize:28,marginBottom:10}}>⚠</div>
      <div style={{fontSize:15,fontWeight:700,color:C.text,marginBottom:8}}>{confirmDisable.active?"Disable":"Enable"} User?</div>
      <div style={{fontSize:12,color:C.muted,marginBottom:20}}>{confirmDisable.name} will {confirmDisable.active?"lose access immediately":"regain access"}.</div>
      <div style={{display:"flex",gap:10,justifyContent:"center"}}>
        <button onClick={()=>setConfirmDisable(null)} style={{padding:"9px 20px",borderRadius:8,border:`1px solid ${C.border}`,background:"none",color:C.muted,cursor:"pointer",fontWeight:600}}>Cancel</button>
        <button onClick={()=>toggleActive(confirmDisable.id)} style={{padding:"9px 22px",borderRadius:8,border:"none",background:confirmDisable.active?C.red:C.green,color:C.bg,cursor:"pointer",fontWeight:700}}>{confirmDisable.active?"Yes, Disable":"Yes, Enable"}</button>
      </div>
    </div></div>}
    {editUser&&<ModalForm title={`Edit - ${editUser.name}`} form={editForm} setForm={setEditForm} onSave={saveEdit} onClose={()=>setEditUser(null)} btnLabel="Save Changes" depts={depts} roles={roles}/>}
    {addOpen&&<ModalForm title="Add New User" form={addForm} setForm={setAddForm} onSave={saveAdd} onClose={()=>setAddOpen(false)} btnLabel="Add User" depts={depts} roles={roles}/>}

    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
      <div><h1 style={{color:C.text,fontSize:24,fontWeight:800,margin:0}}>User Management</h1><p style={{color:C.muted,fontSize:12,margin:"4px 0 0"}}>Manage users and roles</p></div>
      <button onClick={()=>setAddOpen(true)} style={{...PB}}>+ Add User</button>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:13,marginBottom:18}}>
      {[["Total",users.length,C.accent],["Active",active,C.green],["Disabled",users.length-active,C.red],["Roles",roles.length,C.gold]].map(([l,v,color])=>(
        <div key={l} style={{background:C.card,borderRadius:10,border:`1px solid ${C.border}`,padding:"14px 16px"}}>
          <div style={{fontSize:10,color:C.muted,marginBottom:4,textTransform:"uppercase",fontWeight:600}}>{l}</div>
          <div style={{fontSize:26,fontWeight:900,color,fontFamily:"monospace"}}>{v}</div>
        </div>
      ))}
    </div>
    <div style={{display:"flex",gap:10,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
      <input placeholder="Search name, email, ID..." value={search} onChange={e=>setSearch(e.target.value)} style={{...SI,width:220,padding:"8px 12px"}}/>
      <select value={filterRole} onChange={e=>setFilterRole(e.target.value)} style={{...SI,width:"auto",padding:"8px 12px",cursor:"pointer"}}>
        <option value="All">All Roles</option>{roles.map(r=><option key={r}>{r}</option>)}
      </select>
      <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} style={{...SI,width:"auto",padding:"8px 12px",cursor:"pointer"}}>
        {["All","Active","Disabled"].map(s=><option key={s}>{s}</option>)}
      </select>
      {(search||filterRole!=="All"||filterStatus!=="All")&&<button onClick={()=>{setSearch("");setFilterRole("All");setFilterStatus("All");}} style={{background:C.redS,border:`1px solid ${C.red}33`,color:C.red,borderRadius:7,padding:"8px 12px",cursor:"pointer",fontSize:12,fontWeight:600}}>× Clear</button>}
      <span style={{marginLeft:"auto",fontSize:11,color:C.muted}}>{filtered.length} of {users.length} users</span>
    </div>
    <div style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{borderBottom:`1px solid ${C.border}`,background:C.surface}}>
          {["Name","Emp ID","Email","Dept","Role","Status","Toggle","Actions"].map(h=><th key={h} style={{textAlign:"left",padding:"10px 12px",fontSize:10,color:C.muted,fontWeight:700,textTransform:"uppercase"}}>{h}</th>)}
        </tr></thead>
        <tbody>{filtered.map(u=>{
          const bc=getBand(u.score).c;
          return <tr key={u.id} style={{borderBottom:`1px solid ${C.border}22`,background:u.active?"transparent":C.redS+"22"}}>
            <td style={{padding:"10px 12px"}}>
              <div style={{display:"flex",alignItems:"center",gap:9}}>
                <div style={{width:30,height:30,borderRadius:"50%",background:u.active?bc+"33":C.border,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:u.active?bc:C.muted,flexShrink:0}}>{u.name.split(" ").map(n=>n[0]).join("")}</div>
                <div><div style={{fontSize:12,color:u.active?C.text:C.muted,fontWeight:600}}>{u.name}</div><div style={{fontSize:10,color:C.dim}}>Joined {u.joined}</div></div>
              </div>
            </td>
            <td style={{padding:"10px 12px",fontSize:11,color:C.muted,fontFamily:"monospace"}}>{u.empId}</td>
            <td style={{padding:"10px 12px",fontSize:11,color:C.muted}}>{u.email}</td>
            <td style={{padding:"10px 12px",fontSize:11,color:C.muted}}>{u.dept.replace("Customer ","")}</td>
            <td style={{padding:"10px 12px"}}><Badge label={u.role} color={u.role==="Admin"?C.red:u.role==="Manager"?C.gold:u.role==="Auditor (QA)"?C.accent:C.green}/></td>
            <td style={{padding:"10px 12px"}}><span style={{background:u.active?C.greenS:C.redS,color:u.active?C.green:C.red,padding:"3px 9px",borderRadius:20,fontSize:10,fontWeight:700,border:`1px solid ${u.active?C.green:C.red}44`}}>{u.active?"Active":"Disabled"}</span></td>
            <td style={{padding:"10px 12px"}}>
              <div onClick={()=>setConfirmDisable(u)} style={{width:38,height:21,borderRadius:11,background:u.active?C.green:C.border,display:"flex",alignItems:"center",padding:"2px 3px",cursor:"pointer",transition:"background .25s"}}>
                <div style={{width:15,height:15,borderRadius:"50%",background:"white",transform:u.active?"translateX(17px)":"translateX(0)",transition:"transform .25s",boxShadow:"0 1px 4px #0006"}}/>
              </div>
            </td>
            <td style={{padding:"10px 12px"}}>
              <div style={{display:"flex",gap:6}}>
                <button onClick={()=>openEdit(u)} style={{background:"none",border:`1px solid ${C.accent}55`,color:C.accent,borderRadius:7,padding:"4px 10px",cursor:"pointer",fontSize:11,fontWeight:600}}>Edit</button>
                <button onClick={()=>setConfirmDisable(u)} style={{background:"none",border:`1px solid ${u.active?C.red:C.green}55`,color:u.active?C.red:C.green,borderRadius:7,padding:"4px 10px",cursor:"pointer",fontSize:11,fontWeight:600}}>{u.active?"Disable":"Enable"}</button>
              </div>
            </td>
          </tr>;
        })}</tbody>
      </table>
      {filtered.length===0&&<div style={{padding:40,textAlign:"center",color:C.muted,fontSize:13}}>No users match your filters.</div>}
    </div>
  </div>;
};

const INIT_TEMPLATES = ["Customer Support","Collections","Customer Verification"].map(dept=>({
  dept,
  active:true,
  params: PARAMS.map((name)=>({name, min:0, max:10, weight:10, enabled:true})),
}));

const TemplatesPage = () => {
  const [templates,setTemplates]=useState(INIT_TEMPLATES);
  const [viewModal,setViewModal]=useState(null);
  const [editModal,setEditModal]=useState(null);
  const [editData,setEditData]=useState(null);
  const [toast,setToast]=useState(null);
  const [newModal,setNewModal]=useState(false);
  const [newForm,setNewForm]=useState({dept:"",params:PARAMS.map(n=>({name:n,min:0,max:10,weight:10,enabled:true}))});
  const showToast=(msg,color=C.green)=>{setToast({msg,color});setTimeout(()=>setToast(null),2500);};

  const openEdit=t=>{setEditData(JSON.parse(JSON.stringify(t)));setEditModal(t.dept);};
  const saveEdit=()=>{
    setTemplates(ts=>ts.map(t=>t.dept===editModal?{...editData}:t));
    showToast(`${editModal} template saved`);setEditModal(null);setEditData(null);
  };
  const toggleTemplate=dept=>{setTemplates(ts=>ts.map(t=>t.dept===dept?{...t,active:!t.active}:t));};
  const saveNew=()=>{
    if(!newForm.dept.trim()){showToast("Department name required",C.amber);return;}
    setTemplates(ts=>[...ts,{...newForm,active:true}]);
    showToast(`${newForm.dept} template created`);setNewModal(false);
    setNewForm({dept:"",params:PARAMS.map(n=>({name:n,min:0,max:10,weight:10,enabled:true}))});
  };

  return <div>
    {toast&&<div style={{position:"fixed",top:18,right:22,zIndex:999,background:toast.color,color:C.bg,padding:"11px 20px",borderRadius:10,fontWeight:700,fontSize:13,boxShadow:"0 4px 24px #0008"}}>{toast.msg}</div>}

    {viewModal&&<div style={OV} onClick={()=>setViewModal(null)}>
      <div onClick={e=>e.stopPropagation()} style={{...MD,width:560,maxHeight:"88vh",overflowY:"auto",padding:0}}>
        <div style={{padding:"18px 22px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,background:C.card,borderRadius:"16px 16px 0 0",zIndex:10}}>
          <div><div style={{fontSize:16,fontWeight:800,color:C.text}}>{viewModal.dept}</div><div style={{fontSize:11,color:C.muted}}>{viewModal.params.filter(p=>p.enabled).length} active parameters</div></div>
          <button onClick={()=>setViewModal(null)} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:18}}>×</button>
        </div>
        <div style={{padding:"14px 22px"}}>
          <div style={{display:"grid",gridTemplateColumns:"auto 1fr auto auto auto",gap:"0 10px",alignItems:"center",marginBottom:8,padding:"0 8px"}}>
            {["#","Parameter","Min","Max","Weight"].map(h=><div key={h} style={{fontSize:10,color:C.muted,fontWeight:700,textTransform:"uppercase"}}>{h}</div>)}
          </div>
          {viewModal.params.map((p,i)=>(
            <div key={p.name} style={{display:"grid",gridTemplateColumns:"auto 1fr auto auto auto",gap:"0 10px",alignItems:"center",padding:"9px 8px",borderRadius:8,background:i%2===0?"transparent":C.surface,marginBottom:2,opacity:p.enabled?1:0.4}}>
              <span style={{fontSize:11,color:C.dim,fontFamily:"monospace",width:20,textAlign:"center"}}>{i+1}</span>
              <div style={{display:"flex",alignItems:"center",gap:7}}>
                <div style={{width:6,height:6,borderRadius:"50%",background:p.enabled?C.green:C.border,flexShrink:0}}/>
                <span style={{fontSize:12,color:p.enabled?C.text:C.muted,fontWeight:500}}>{p.name}</span>
              </div>
              <span style={{fontSize:12,color:C.accent,fontFamily:"monospace",textAlign:"center",minWidth:28}}>{p.min}</span>
              <span style={{fontSize:12,color:C.accent,fontFamily:"monospace",textAlign:"center",minWidth:28}}>{p.max}</span>
              <span style={{fontSize:12,color:C.gold,fontFamily:"monospace",textAlign:"center",minWidth:36}}>{p.weight}%</span>
            </div>
          ))}
          <div style={{marginTop:12,padding:"10px 14px",background:C.surface,borderRadius:8,border:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between"}}>
            <span style={{fontSize:12,color:C.muted}}>Total Weight</span>
            <span style={{fontSize:13,fontWeight:700,color:C.gold,fontFamily:"monospace"}}>{viewModal.params.filter(p=>p.enabled).reduce((a,p)=>a+p.weight,0)}%</span>
          </div>
        </div>
        <div style={{padding:"12px 22px",borderTop:`1px solid ${C.border}`,display:"flex",gap:8,justifyContent:"flex-end",borderRadius:"0 0 16px 16px"}}>
          <button onClick={()=>{setViewModal(null);openEdit(viewModal);}} style={{...PB}}>Edit Template</button>
          <button onClick={()=>setViewModal(null)} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.muted,borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13}}>Close</button>
        </div>
      </div>
    </div>}

    {editModal&&editData&&<div style={OV} onClick={()=>{setEditModal(null);setEditData(null);}}>
      <div onClick={e=>e.stopPropagation()} style={{...MD,width:680,maxHeight:"90vh",overflowY:"auto",padding:0}}>
        <div style={{padding:"18px 22px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,background:C.card,borderRadius:"16px 16px 0 0",zIndex:10}}>
          <div><div style={{fontSize:16,fontWeight:800,color:C.text}}>Edit - {editData.dept}</div><div style={{fontSize:11,color:C.muted}}>Modify parameters, weights and limits</div></div>
          <button onClick={()=>{setEditModal(null);setEditData(null);}} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:18}}>×</button>
        </div>
        <div style={{padding:"14px 22px"}}>
          <div style={{display:"grid",gridTemplateColumns:"auto 1fr 70px 70px 80px 50px",gap:"0 8px",alignItems:"center",marginBottom:8,padding:"0 4px"}}>
            {["On","Parameter","Min","Max","Weight",""].map(h=><div key={h} style={{fontSize:10,color:C.muted,fontWeight:700,textTransform:"uppercase"}}>{h}</div>)}
          </div>
          {editData.params.map((p,i)=>(
            <div key={p.name} style={{display:"grid",gridTemplateColumns:"auto 1fr 70px 70px 80px 50px",gap:"0 8px",alignItems:"center",padding:"7px 4px",borderRadius:8,background:i%2===0?"transparent":C.surface,marginBottom:2}}>
              <div onClick={()=>setEditData(ed=>{const ps=[...ed.params];ps[i]={...ps[i],enabled:!ps[i].enabled};return{...ed,params:ps};})}
                style={{width:32,height:18,borderRadius:9,background:p.enabled?C.green:C.border,display:"flex",alignItems:"center",padding:"2px 3px",cursor:"pointer",transition:"background .2s",flexShrink:0}}>
                <div style={{width:12,height:12,borderRadius:"50%",background:"white",transform:p.enabled?"translateX(14px)":"translateX(0)",transition:"transform .2s"}}/>
              </div>
              <span style={{fontSize:12,color:p.enabled?C.text:C.muted,fontWeight:500}}>{p.name}</span>
              {["min","max"].map(k=>(
                <input key={k} type="number" min={0} max={10} value={p[k]} onChange={e=>setEditData(ed=>{const ps=[...ed.params];ps[i]={...ps[i],[k]:+e.target.value};return{...ed,params:ps};})}
                  style={{...SI,padding:"5px 8px",fontSize:12,textAlign:"center",width:"100%"}}/>
              ))}
              <div style={{display:"flex",alignItems:"center",gap:4}}>
                <input type="number" min={0} max={100} value={p.weight} onChange={e=>setEditData(ed=>{const ps=[...ed.params];ps[i]={...ps[i],weight:+e.target.value};return{...ed,params:ps};})}
                  style={{...SI,padding:"5px 6px",fontSize:12,textAlign:"center",width:"100%"}}/>
                <span style={{fontSize:11,color:C.muted}}>%</span>
              </div>
              <div style={{textAlign:"center"}}>
                <span style={{fontSize:10,color:p.enabled?C.green:C.red,fontWeight:700}}>{p.enabled?"ON":"OFF"}</span>
              </div>
            </div>
          ))}
          <div style={{marginTop:10,padding:"9px 12px",background:C.surface,borderRadius:8,border:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontSize:12,color:C.muted}}>Total weight: <span style={{color:editData.params.filter(p=>p.enabled).reduce((a,p)=>a+p.weight,0)===100?C.green:C.amber,fontWeight:700,fontFamily:"monospace"}}>{editData.params.filter(p=>p.enabled).reduce((a,p)=>a+p.weight,0)}%</span></span>
            <span style={{fontSize:11,color:C.muted}}>{editData.params.filter(p=>p.enabled).length} active</span>
          </div>
        </div>
        <div style={{padding:"12px 22px",borderTop:`1px solid ${C.border}`,display:"flex",gap:8,justifyContent:"flex-end",borderRadius:"0 0 16px 16px"}}>
          <button onClick={()=>{setEditModal(null);setEditData(null);}} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.muted,borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13}}>Cancel</button>
          <button onClick={saveEdit} style={{...PB}}>Save Changes</button>
        </div>
      </div>
    </div>}

    {newModal&&<div style={OV} onClick={()=>setNewModal(false)}>
      <div onClick={e=>e.stopPropagation()} style={{...MD,width:500,maxHeight:"85vh",overflowY:"auto",padding:0}}>
        <div style={{padding:"18px 22px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,background:C.card,borderRadius:"16px 16px 0 0",zIndex:10}}>
          <div style={{fontSize:16,fontWeight:800,color:C.text}}>New Template</div>
          <button onClick={()=>setNewModal(false)} style={{background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:18}}>×</button>
        </div>
        <div style={{padding:"16px 22px"}}>
          <label style={LB}>Department Name</label>
          <input value={newForm.dept} onChange={e=>setNewForm(f=>({...f,dept:e.target.value}))} style={{...SI,marginBottom:14}} placeholder="e.g. Sales Support"/>
          <div style={{fontSize:11,color:C.muted,marginBottom:8,fontWeight:600,textTransform:"uppercase"}}>Parameters (all enabled by default)</div>
          {newForm.params.map((p,i)=>(
            <div key={p.name} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${C.border}22`}}>
              <div onClick={()=>setNewForm(f=>{const ps=[...f.params];ps[i]={...ps[i],enabled:!ps[i].enabled};return{...f,params:ps};})}
                style={{width:30,height:16,borderRadius:8,background:p.enabled?C.green:C.border,display:"flex",alignItems:"center",padding:"2px",cursor:"pointer",flexShrink:0}}>
                <div style={{width:12,height:12,borderRadius:"50%",background:"white",transform:p.enabled?"translateX(14px)":"translateX(0)",transition:"transform .2s"}}/>
              </div>
              <span style={{flex:1,fontSize:12,color:p.enabled?C.text:C.muted}}>{p.name}</span>
            </div>
          ))}
        </div>
        <div style={{padding:"12px 22px",borderTop:`1px solid ${C.border}`,display:"flex",gap:8,justifyContent:"flex-end",borderRadius:"0 0 16px 16px"}}>
          <button onClick={()=>setNewModal(false)} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.muted,borderRadius:8,padding:"9px 18px",cursor:"pointer",fontSize:13}}>Cancel</button>
          <button onClick={saveNew} style={{...PB}}>Create Template</button>
        </div>
      </div>
    </div>}

    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
      <div><h1 style={{color:C.text,fontSize:24,fontWeight:800,margin:0}}>Audit Templates</h1><p style={{color:C.muted,fontSize:12,margin:"4px 0 0"}}>Department parameter templates</p></div>
      <button onClick={()=>setNewModal(true)} style={{...PB}}>+ New Template</button>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13}}>
      {templates.map(t=>{
        const active=t.params.filter(p=>p.enabled).length;
        return <div key={t.dept} style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,overflow:"hidden"}}>
          <div style={{padding:"13px 17px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:C.text}}>{t.dept}</div>
              <div style={{fontSize:10,color:C.muted}}>{active} parameters - {t.active?"Active":"Inactive"}</div>
            </div>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <div onClick={()=>toggleTemplate(t.dept)} style={{width:36,height:20,borderRadius:10,background:t.active?C.green:C.border,display:"flex",alignItems:"center",padding:"2px 3px",cursor:"pointer",transition:"background .25s"}}>
                <div style={{width:14,height:14,borderRadius:"50%",background:"white",transform:t.active?"translateX(16px)":"translateX(0)",transition:"transform .25s"}}/>
              </div>
              <Badge label={t.active?"Active":"Inactive"} color={t.active?C.green:C.muted}/>
            </div>
          </div>
          <div style={{padding:"11px 17px"}}>
            {t.params.slice(0,5).map((p,i)=>(
              <div key={p.name} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:i<4?`1px solid ${C.border}22`:"none",opacity:p.enabled?1:0.4}}>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:p.enabled?C.green:C.border}}/>
                  <span style={{fontSize:11,color:C.muted}}>{p.name}</span>
                </div>
                <div style={{display:"flex",gap:8}}>
                  <span style={{fontSize:11,color:C.dim,fontFamily:"monospace"}}>{p.min}-{p.max}</span>
                  <span style={{fontSize:11,color:C.gold,fontFamily:"monospace"}}>{p.weight}%</span>
                </div>
              </div>
            ))}
            {t.params.length>5&&<div style={{fontSize:10,color:C.dim,padding:"5px 0",textAlign:"center"}}>+{t.params.length-5} more parameters</div>}
            <div style={{paddingTop:9,display:"flex",gap:7}}>
              <button onClick={()=>openEdit(t)} style={{flex:1,background:C.surface,border:`1px solid ${C.border}`,color:C.text,borderRadius:7,padding:"7px",cursor:"pointer",fontSize:11,fontWeight:600}}>Edit</button>
              <button onClick={()=>setViewModal(t)} style={{flex:1,background:C.accentS,border:`1px solid ${C.accent}44`,color:C.accent,borderRadius:7,padding:"7px",cursor:"pointer",fontSize:11,fontWeight:600}}>View All</button>
            </div>
          </div>
        </div>;
      })}
    </div>
  </div>;
};

export default function App() {
  const [authed,setAuthed]=useState(false);
  const [role,setRole]=useState("Admin");
  const [loginRole,setLoginRole]=useState("Admin");
  const [page,setPage]=useState("dashboard");
  const [sideOpen,setSideOpen]=useState(true);
  const [viewAudit,setViewAudit]=useState(null);

  if(!authed) return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"system-ui,sans-serif"}}>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:20,padding:40,width:380}}>
        <div style={{fontSize:26,fontWeight:900,color:C.accent,marginBottom:4}}>QC Audit</div>
        <div style={{fontSize:13,color:C.muted,marginBottom:28}}>Quality Control Management System</div>
        <label style={LB}>Sign in as</label>
        <select value={loginRole} onChange={e=>setLoginRole(e.target.value)} style={{...SI,marginBottom:20,cursor:"pointer"}}>
          {["Admin","Audit Manager","Auditor","Agent","Manager"].map(r=><option key={r}>{r}</option>)}
        </select>
        <button onClick={()=>{setRole(loginRole);setAuthed(true);}} style={{...PB,width:"100%",padding:"12px"}}>Sign In</button>
      </div>
    </div>
  );

  const nav=[
    {id:"dashboard",icon:"▦",label:"Dashboard"},{id:"audits",icon:"✓",label:"Audits"},
    {id:"new-audit",icon:"+",label:"New Audit"},{id:"agents",icon:"◉",label:"Agents"},
    {id:"parameters",icon:"≡",label:"Parameters"},{id:"reports",icon:"⊘",label:"Reports"},
    ...(role==="Admin"?[{id:"users",icon:"✦",label:"User Mgmt"},{id:"templates",icon:"⊞",label:"Templates"}]:[])
  ];
  const sw=sideOpen?180:52;

  return (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"system-ui,sans-serif",display:"flex"}}>
      {viewAudit&&<AuditViewModal audit={viewAudit} onClose={()=>setViewAudit(null)}/>}
      <div style={{width:sw,background:C.surface,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",position:"fixed",top:0,bottom:0,transition:"width .25s",zIndex:100,overflow:"hidden"}}>
        <div style={{padding:"16px 12px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:8,cursor:"pointer"}} onClick={()=>setSideOpen(x=>!x)}>
          <div style={{width:28,height:28,borderRadius:8,background:C.accent,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:C.bg,flexShrink:0}}>Q</div>
          {sideOpen&&<span style={{fontSize:14,fontWeight:800,color:C.text,whiteSpace:"nowrap"}}>QC Audit</span>}
        </div>
        <div style={{flex:1,padding:"8px 6px",overflowY:"auto"}}>
          {nav.map(n=><button key={n.id} onClick={()=>setPage(n.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:9,padding:"8px 9px",borderRadius:8,border:"none",cursor:"pointer",marginBottom:2,background:page===n.id?C.accentS:"transparent",color:page===n.id?C.accent:C.muted,borderLeft:page===n.id?`2px solid ${C.accent}`:"2px solid transparent"}}>
            <span style={{fontSize:14,flexShrink:0}}>{n.icon}</span>{sideOpen&&<span style={{fontSize:12,fontWeight:page===n.id?600:400,whiteSpace:"nowrap"}}>{n.label}</span>}
          </button>)}
        </div>
        <div style={{padding:"12px 8px",borderTop:`1px solid ${C.border}`}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:C.accent+"33",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:C.accent,flexShrink:0}}>A</div>
            {sideOpen&&<div><div style={{fontSize:11,fontWeight:600,color:C.text,whiteSpace:"nowrap"}}>{role}</div><div style={{fontSize:10,color:C.muted}}>admin@co.com</div></div>}
          </div>
          <button onClick={()=>setAuthed(false)} style={{width:"100%",background:"none",border:`1px solid ${C.border}`,color:C.muted,borderRadius:7,padding:"6px",cursor:"pointer",fontSize:11}}>Logout</button>
        </div>
      </div>

      <div style={{marginLeft:sw,flex:1,padding:24,transition:"margin-left .25s"}}>
        {page==="dashboard"&&<div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
            <div><h1 style={{color:C.text,fontSize:24,fontWeight:800,margin:0}}>Quality Dashboard</h1><p style={{color:C.muted,fontSize:12,margin:"4px 0 0"}}>March 2026 - All Departments</p></div>
            <button onClick={()=>setPage("new-audit")} style={{...PB}}>+ New Audit</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:13,marginBottom:18}}>
            {[["Total Audits","1,248","+48 this week",C.accent],["Avg Score","83.2","Good band",C.green],["Coverage","87.4%","Of total",C.gold],["Zero-Score","12","Coaching needed",C.red]].map(([l,v,s,color])=>(
              <div key={l} style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,padding:"16px 18px"}}>
                <div style={{fontSize:10,color:C.muted,marginBottom:4}}>{l}</div>
                <div style={{fontSize:26,fontWeight:900,color,fontFamily:"monospace",lineHeight:1}}>{v}</div>
                <div style={{fontSize:10,color:C.muted,marginTop:4}}>{s}</div>
              </div>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:13,marginBottom:18}}>
            <div style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,padding:20}}>
              <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:16}}>Department Performance</div>
              {[["Customer Support",86.4,512],["Collections",79.2,384],["Customer Verification",88.1,352]].map(([d,s,n])=>{const bnd=getBand(s);return(
                <div key={d} style={{marginBottom:13}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:12,color:C.text}}>{d}</span><span style={{fontSize:12,color:bnd.c,fontWeight:700,fontFamily:"monospace"}}>{s}%</span></div><Bar v={s} color={bnd.c}/><div style={{fontSize:10,color:C.muted,marginTop:2}}>{n} audits</div></div>
              );})}
            </div>
            <div style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,padding:20}}>
              <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:13}}>Weekly Quality Trend</div>
              <div style={{display:"flex",alignItems:"flex-end",gap:5,height:100,marginBottom:8}}>
                {[72,78,81,79,85,88,83].map((v,i)=>{const bnd=getBand(v);return(
                  <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                    <div style={{fontSize:9,color:bnd.c,fontFamily:"monospace",fontWeight:700}}>{v}</div>
                    <div style={{width:"100%",borderRadius:"3px 3px 0 0",background:`linear-gradient(to top,${bnd.c}99,${bnd.c}22)`,height:`${(v-60)*3}px`}}/>
                    <div style={{fontSize:9,color:C.muted}}>{"MTWTFSS"[i]}</div>
                  </div>
                );})}
              </div>
            </div>
          </div>
          <div style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,padding:20}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={{fontSize:13,fontWeight:700,color:C.text}}>Recent Audits</div>
              <button onClick={()=>setPage("audits")} style={{background:"none",border:`1px solid ${C.border}`,color:C.muted,borderRadius:6,padding:"5px 13px",cursor:"pointer",fontSize:11}}>View All</button>
            </div>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead><tr>{["Audit ID","Agent","Type","Dept","Score","Audited On","Auditor",""].map(h=><th key={h} style={{textAlign:"left",padding:"6px 10px",fontSize:10,color:C.muted,fontWeight:600,borderBottom:`1px solid ${C.border}`,textTransform:"uppercase"}}>{h}</th>)}</tr></thead>
              <tbody>{AUDITS.slice(0,5).map(a=>{const bnd=getBand(a.score),td={padding:"9px 10px"};return(
                <tr key={a.id} style={{borderBottom:`1px solid ${C.border}11`}}>
                  <td style={{...td,fontSize:12,color:C.accent,fontFamily:"monospace",fontWeight:700}}>{a.id}</td>
                  <td style={{...td,fontSize:12,color:C.text,fontWeight:500}}>{a.agent}</td>
                  <td style={td}><TBadge type={a.type}/></td>
                  <td style={{...td,fontSize:11,color:C.muted}}>{a.dept.split(" ")[0]}</td>
                  <td style={td}><Badge label={a.score} color={bnd.c}/></td>
                  <td style={td}><div style={{fontSize:11,color:C.text}}>{a.date}</div><div style={{fontSize:10,color:C.muted}}>{a.auditTime}</div></td>
                  <td style={{...td,fontSize:11,color:C.muted}}>{a.auditor}</td>
                  <td style={td}><button onClick={()=>setViewAudit(a)} style={{background:C.accentS,border:`1px solid ${C.accent}44`,color:C.accent,borderRadius:6,padding:"4px 11px",cursor:"pointer",fontSize:11,fontWeight:600}}>View</button></td>
                </tr>
              );})}
              </tbody>
            </table>
          </div>
        </div>}

        {page==="new-audit"&&<NewAuditForm onBack={()=>setPage("audits")}/>}

        {page==="audits"&&<div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
            <div><h1 style={{color:C.text,fontSize:24,fontWeight:800,margin:0}}>Audits</h1><p style={{color:C.muted,fontSize:12,margin:"4px 0 0"}}>All audit records</p></div>
            <button onClick={()=>setPage("new-audit")} style={{...PB}}>+ New Audit</button>
          </div>
          <div style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,overflow:"hidden"}}>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead><tr style={{borderBottom:`1px solid ${C.border}`,background:C.surface}}>
                {["Audit ID","Agent","Dept","Type","Score","Band","Audited On","Auditor","View"].map(h=><th key={h} style={{textAlign:"left",padding:"10px 12px",fontSize:10,color:C.muted,fontWeight:600,textTransform:"uppercase"}}>{h}</th>)}
              </tr></thead>
              <tbody>
                {[...AUDITS,...AUDITS.map((a,i)=>({...a,id:`AUD-${parseInt(a.id.split("-")[1])-10}`,date:`2026-02-2${i+2}`,auditTime:["08:45 AM","01:20 PM","03:10 PM","11:55 AM","04:30 PM","09:15 AM"][i]}))].map((a,i)=>{
                  const bnd=getBand(a.score),td={padding:"10px 12px"};
                  return <tr key={i} style={{borderBottom:`1px solid ${C.border}22`,cursor:"pointer"}} onClick={()=>setViewAudit(a)}>
                    <td style={{...td,fontSize:12,color:C.accent,fontFamily:"monospace",fontWeight:700}}>{a.id}</td>
                    <td style={{...td,fontSize:12,color:C.text,fontWeight:500}}>{a.agent}</td>
                    <td style={{...td,fontSize:11,color:C.muted}}>{a.dept.split(" ")[0]}</td>
                    <td style={td}><TBadge type={a.type}/></td>
                    <td style={{...td,fontSize:13,color:bnd.c,fontFamily:"monospace",fontWeight:800}}>{a.score}</td>
                    <td style={td}><Badge label={bnd.l} color={bnd.c}/></td>
                    <td style={td}><div style={{fontSize:11,color:C.text}}>{a.date}</div><div style={{fontSize:10,color:C.muted}}>{a.auditTime||"--"}</div></td>
                    <td style={{...td,fontSize:11,color:C.muted}}>{a.auditor}</td>
                    <td style={td} onClick={e=>e.stopPropagation()}><button onClick={()=>setViewAudit(a)} style={{background:C.accentS,border:`1px solid ${C.accent}44`,color:C.accent,borderRadius:6,padding:"4px 10px",cursor:"pointer",fontSize:11,fontWeight:600}}>View</button></td>
                  </tr>;
                })}
              </tbody>
            </table>
          </div>
        </div>}

        {page==="agents"&&<div>
          <div style={{marginBottom:22}}><h1 style={{color:C.text,fontSize:24,fontWeight:800,margin:0}}>Agent Performance</h1><p style={{color:C.muted,fontSize:12,margin:"4px 0 0"}}>Quality scores by agent</p></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(255px,1fr))",gap:13}}>
            {AGENTS.map(a=>{const bnd=getBand(a.score);return(
              <div key={a.name} style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,padding:18,display:"flex",gap:13,alignItems:"flex-start"}}>
                <Ring score={a.score}/>
                <div style={{flex:1}}><div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:2}}>{a.name}</div><div style={{fontSize:11,color:C.muted,marginBottom:9}}>{a.dept}</div><div style={{display:"flex",gap:6}}><Badge label={bnd.l} color={bnd.c}/><span style={{background:C.surface,color:C.muted,padding:"2px 9px",borderRadius:20,fontSize:10}}>{a.audits} audits</span></div></div>
              </div>
            );})}
          </div>
        </div>}

        {page==="parameters"&&<ParameterAnalysis/>}

        {page==="reports"&&<div>
          <div style={{marginBottom:22}}><h1 style={{color:C.text,fontSize:24,fontWeight:800,margin:0}}>Reports</h1><p style={{color:C.muted,fontSize:12,margin:"4px 0 0"}}>Export quality reports</p></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13}}>
            {[["Agent Quality Summary","Individual scores & trends","◉"],["Department Report","Performance & gap analysis","▦"],["Monthly QC Report","Full monthly summary","⊡"],["Parameter Analysis","Occurrence % by dept","≡"],["Auditor Productivity","Targets & calendar view","✓"],["Zero Score Report","Critical interactions","⚠"]].map(([l,d,icon])=>(
              <div key={l} style={{background:C.card,borderRadius:11,border:`1px solid ${C.border}`,padding:18}}>
                <div style={{fontSize:22,marginBottom:9}}>{icon}</div><div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:4}}>{l}</div><div style={{fontSize:11,color:C.muted,marginBottom:13,lineHeight:1.6}}>{d}</div>
                <div style={{display:"flex",gap:6}}>{["Excel","CSV","PDF"].map(f=><button key={f} style={{background:C.surface,border:`1px solid ${C.border}`,color:C.muted,borderRadius:6,padding:"5px 9px",cursor:"pointer",fontSize:11,fontWeight:600}}>{f}</button>)}</div>
              </div>
            ))}
          </div>
        </div>}

        {page==="users"&&role==="Admin"&&<UserMgmt/>}
        {page==="templates"&&role==="Admin"&&<TemplatesPage/>}
      </div>
    </div>
  );
}
