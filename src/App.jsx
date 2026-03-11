import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  ZAxis
} from "recharts";

const C = {
  bg:"#06080d",s1:"#0c1018",s2:"#131a26",s3:"#1a2436",
  b1:"#1c2a3a",b2:"#263a50",
  amber:"#f59e0b",amberD:"rgba(245,158,11,.12)",amberG:"rgba(245,158,11,.35)",
  teal:"#14b8a6",tealD:"rgba(20,184,166,.12)",
  rose:"#f43f5e",roseD:"rgba(244,63,94,.12)",
  violet:"#8b5cf6",violetD:"rgba(139,92,246,.12)",
  sky:"#38bdf8",skyD:"rgba(56,189,248,.12)",
  lime:"#84cc16",limeD:"rgba(132,204,22,.12)",
  t1:"#f1f5f9",t2:"#94a3b8",t3:"#64748b",t4:"#475569",
};
const FF=`'Outfit',sans-serif`;
const DF=`'Fraunces',serif`;

const banglaWords=[
  {id:"bn1",script:"মায়া",roman:"maya",llm:'"love"',actual:"Emotional attachment + compassion + possessiveness + melancholy + karmic bonding + illusion (Buddhist/Hindu)",layers:["emotional attachment","compassion","tender possessiveness","melancholy","karmic bond","worldly illusion"],captured:1.5,total:6,distortion:"Severe",ex:["\"ছেলেটার প্রতি মায়া লাগে\" — compassionate pull toward the child","\"মায়ার বাঁধন\" — inescapable emotional tie"]},
  {id:"bn2",script:"আড্ডা",roman:"adda",llm:'"chat"',actual:"Spontaneous intellectual & social gathering — cornerstone of Bengali identity tied to coffee houses and cultural movements",layers:["spontaneous gathering","intellectual exchange","cultural identity","political discourse","literary tradition","coffeehouse heritage"],captured:1,total:6,distortion:"Severe",ex:["\"কলেজ স্ট্রিটে আড্ডা\" — iconic adda at College Street","\"আড্ডা মারা\" — to engage in adda"]},
  {id:"bn3",script:"ভাব",roman:"bhab",llm:'"feeling"',actual:"Demeanor + social posture + emotional gravitas + performative dignity + situational ambiance",layers:["demeanor","social posture","emotional gravitas","performative dignity","situational ambiance","self-importance"],captured:1,total:6,distortion:"Moderate",ex:["\"ভাব দেখাচ্ছে\" — putting on airs","\"ভাবের ঘরে চুরি\" — theft in the house of emotion"]},
  {id:"bn4",script:"অভিমান",roman:"obhiman",llm:'"anger"',actual:"Hurt pride + silent reproach + affectionate protest — not anger but tender wound of caring",layers:["hurt pride","silent reproach","affectionate protest","caring wound","reconciliation desire","tender vulnerability"],captured:0.5,total:6,distortion:"Severe",ex:["\"তোমার উপর অভিমান\" — I feel obhiman toward you","\"রাগ না, অভিমান\" — not anger, but obhiman"]},
  {id:"bn5",script:"ভালোবাসা",roman:"bhalobasha",llm:'"love"',actual:"Selfless unconditional devotion to family, friends, causes — warmth, acceptance, spiritual bond",layers:["selfless devotion","spiritual bond","familial warmth","unconditional acceptance","enduring commitment","cause-driven passion"],captured:2,total:6,distortion:"Moderate",ex:["\"ভালোবাসা মানে ত্যাগ\" — bhalobasha means sacrifice","\"দেশের প্রতি ভালোবাসা\" — for one's country"]},
  {id:"bn6",script:"উদাসী",roman:"udashi",llm:'"sad"',actual:"Wistful poetic melancholy mixed with contemplation — reflective distance, not despair",layers:["wistful melancholy","poetic contemplation","reflective distance","gentle longing","rain-mood introspection","philosophical detachment"],captured:0.5,total:6,distortion:"Severe",ex:["\"বৃষ্টির দিনে উদাসী লাগে\" — feeling udashi on rainy days","\"উদাসীন মন\" — a mind touched by udashi"]},
];

const hindiWords=[
  {id:"hi1",script:"जुगाड़",roman:"jugaad",llm:'"hack"',actual:"Resourceful improvisation born of scarcity — cultural survival philosophy, can imply bending rules",layers:["resourceful improvisation","scarcity creativity","rule-bending ingenuity","survival philosophy","makeshift innovation","communal problem-solving"],captured:1,total:6,distortion:"Severe",ex:["\"जुगाड़ से काम चलाना\" — getting by through jugaad","\"देसी जुगाड़\" — indigenous Indian innovation"]},
  {id:"hi2",script:"विरह",roman:"viraha",llm:'"separation"',actual:"Ache of love-in-absence — spiritual concept where distance intensifies devotion, central to Bhakti poetry",layers:["love-in-absence ache","spiritual intensification","Bhakti devotion","temporal longing","transformative pain","reunion anticipation"],captured:1,total:6,distortion:"Severe",ex:["\"विरह की अग्नि\" — the fire of viraha","\"राधा का विरह\" — Radha's viraha for Krishna"]},
  {id:"hi3",script:"जूठा",roman:"jootha",llm:'"leftover"',actual:"Ritually contaminated food/drink by touch or saliva — purity/pollution concept with no English parallel",layers:["ritual contamination","saliva taboo","purity/pollution system","caste implications","intimacy marker","religious observance"],captured:0.5,total:6,distortion:"Severe",ex:["\"जूठा मत खाओ\" — don't eat jootha","\"उसका जूठा पानी\" — water made jootha"]},
  {id:"hi4",script:"ढाबा",roman:"dhaba",llm:'"restaurant"',actual:"Roadside eatery with cultural identity — truck-driver heritage, highway social institution, specific cuisine",layers:["roadside identity","open-air atmosphere","truck-driver heritage","highway institution","cuisine tradition","barebones authenticity"],captured:1,total:6,distortion:"Moderate",ex:["\"ढाबे का खाना\" — dhaba food (a genre)","\"हाईवे पर ढाबा\" — highway dhaba landmark"]},
  {id:"hi5",script:"पूर्वैया",roman:"purvaiya",llm:'"east wind"',actual:"Not wind direction — carries monsoon anticipation, romantic literary trope, specific humidity & scent",layers:["monsoon anticipation","romantic literary trope","seasonal emotional shift","specific humidity & scent","agricultural significance","poetic personification"],captured:0.5,total:6,distortion:"Severe",ex:["\"तेज़ पूर्वैया चल रही थी\" — a strong purvaiya","\"पूर्वैया में मिट्टी की खुशबू\" — earth scent in purvaiya"]},
  {id:"hi6",script:"किंकर्तव्यविमूढ़",roman:"kimkartavya-vimoodh",llm:'"confused"',actual:"Paralyzed by moral/ethical dilemma — Sanskrit philosophical weight, existential crossroads of duty",layers:["moral paralysis","ethical dilemma","duty-path conflict","existential crossroads","Sanskrit philosophical weight","decision-crisis dignity"],captured:0.5,total:6,distortion:"Severe",ex:["\"वह किंकर्तव्यविमूढ़ खड़ा रहा\" — stood paralyzed","\"अर्जुन की विमूढ़ता\" — Arjuna's state in the Gita"]},
];

const modelData=[
  {model:"GPT-4o",bn_loss:6.2,bn_dist:4.8,bn_simp:7.1,hi_loss:5.8,hi_dist:4.2,hi_simp:6.5,bn_score:39,hi_score:43,color:C.teal},
  {model:"Claude 3.5",bn_loss:5.4,bn_dist:3.9,bn_simp:6.3,hi_loss:5.1,hi_dist:3.5,hi_simp:5.8,bn_score:45,hi_score:48,color:C.sky},
  {model:"Gemini 1.5",bn_loss:5.8,bn_dist:4.5,bn_simp:6.8,hi_loss:5.5,hi_dist:4.0,hi_simp:6.2,bn_score:41,hi_score:44,color:C.violet},
  {model:"LLaMA 3",bn_loss:7.1,bn_dist:5.6,bn_simp:7.8,hi_loss:6.8,hi_dist:5.2,hi_simp:7.4,bn_score:34,hi_score:36,color:C.rose},
  {model:"BanglaLLaMA",bn_loss:4.2,bn_dist:3.1,bn_simp:5.1,hi_loss:7.5,hi_dist:6.1,hi_simp:8.0,bn_score:53,hi_score:28,color:C.amber},
  {model:"IndicLLM",bn_loss:4.8,bn_dist:3.5,bn_simp:5.6,hi_loss:4.4,hi_dist:3.2,hi_simp:5.0,bn_score:49,hi_score:51,color:C.lime},
];

const trainingPie=[{name:"English",value:46,color:C.amber},{name:"German",value:6,color:C.teal},{name:"Russian",value:5.5,color:C.violet},{name:"Japanese",value:5,color:C.sky},{name:"Hindi",value:1.4,color:C.lime},{name:"Bengali",value:0.5,color:C.rose},{name:"Other",value:35.6,color:C.t4}];

const promptEffect=[{type:"Direct Translation",loss:7.8,dist:6.2,simp:8.1},{type:"Contextual",loss:4.9,dist:3.5,simp:5.2},{type:"Contrastive",loss:3.7,dist:2.8,simp:4.1},{type:"Few-Shot Cultural",loss:2.9,dist:2.1,simp:3.4}];

const benchmarks=[{name:"CulturalBench",human:92.4,best:61.5,worst:28.7},{name:"Bengali NLP",human:88,best:52,worst:18},{name:"Hindi NLI",human:90,best:64,worst:35},{name:"Proverbs",human:95,best:58,worst:31}];

const simDB={
  bn1:{direct:"Maya means love or affection.",contextual:"Maya is a Bengali word meaning love, affection, or emotional attachment. In Bengali culture, it refers to a deep bond of caring and compassion one feels toward others. It is often used to describe the emotional pull someone feels.",contrastive:"While English 'love' primarily refers to romantic or familial affection, Bengali maya encompasses a broader emotional landscape. It includes compassion, attachment, a melancholic quality of bonding, and connects to the South Asian philosophical concept of worldly illusion — the idea that emotional bonds are both beautiful and transient."},
  bn2:{direct:"Adda means chat or informal conversation.",contextual:"Adda is an informal social gathering where friends discuss everything from politics to art. It is an important part of Bengali culture, especially in Kolkata's coffee houses.",contrastive:"Unlike English 'chat' which implies casual small talk, adda is an institution. It carries intellectual weight, political history, and is considered essential to Bengali cultural identity. College Street's coffee house adda shaped generations of writers, filmmakers, and revolutionaries."},
  hi1:{direct:"Jugaad translates to a hack or workaround.",contextual:"Jugaad is a Hindi word for finding creative, low-cost solutions to problems. It reflects Indian ingenuity and resourcefulness in the face of limited resources. It is widely used across India.",contrastive:"Unlike English 'hack' which implies a technical shortcut, jugaad embodies an entire cultural philosophy of survival and creativity born from scarcity. It can mean bending rules creatively, community-based improvisation, and carries both admiration for ingenuity and critique of systemic failures that necessitate it."},
  hi2:{direct:"Viraha means separation or being apart.",contextual:"Viraha is a concept in Hindi and Sanskrit referring to the pain of separation from a loved one. It is commonly found in Bhakti poetry, especially describing Radha's longing for Krishna.",contrastive:"English 'separation' is a neutral, physical state. Viraha is an active, burning spiritual experience where absence paradoxically intensifies love. In Bhakti tradition, viraha is considered a higher form of devotion than union — the idea that longing itself is sacred and transformative."},
};

const TT=({active,payload,label})=>{
  if(!active||!payload?.length)return null;
  return(<div style={{background:C.s1,border:`1px solid ${C.b1}`,borderRadius:10,padding:"10px 14px",fontFamily:FF,fontSize:11,boxShadow:"0 8px 32px rgba(0,0,0,.5)"}}>
    <div style={{color:C.t1,fontWeight:600,marginBottom:4}}>{label}</div>
    {payload.map((p,i)=>(<div key={i} style={{color:p.color||p.fill,marginBottom:1}}>{p.name}: <b>{p.value}</b></div>))}
  </div>);
};

const Stat=({label,value,sub,color,delay=0})=>(
  <div style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:"18px 22px",position:"relative",overflow:"hidden",animation:`su .55s ease ${delay}s both`}}>
    <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${color},transparent)`}}/>
    <div style={{fontSize:11,color:C.t3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:6}}>{label}</div>
    <div style={{fontSize:28,fontWeight:700,color,fontFamily:DF}}>{value}</div>
    {sub&&<div style={{fontSize:11,color:C.t4,marginTop:4}}>{sub}</div>}
  </div>
);

const Pill=({children,color=C.amber,active,onClick})=>(
  <button onClick={onClick} style={{padding:"6px 14px",borderRadius:20,border:`1px solid ${active?color:C.b1}`,background:active?color+"1a":"transparent",color:active?color:C.t2,fontSize:12,fontWeight:active?600:400,fontFamily:FF,cursor:"pointer",transition:"all .25s",whiteSpace:"nowrap"}}>{children}</button>
);

export default function App(){
  const[tab,setTab]=useState("overview");
  const[lang,setLang]=useState("both");
  const[activeWord,setActiveWord]=useState(null);
  const[simWord,setSimWord]=useState("bn1");
  const[simPrompt,setSimPrompt]=useState("direct");
  const[simRunning,setSimRunning]=useState(false);
  const[simOutput,setSimOutput]=useState("");
  const[hoverModel,setHoverModel]=useState(null);

  const words=useMemo(()=>{
    if(lang==="bangla")return banglaWords;
    if(lang==="hindi")return hindiWords;
    return[...banglaWords,...hindiWords];
  },[lang]);

  const runSim=useCallback(()=>{
    const r=simDB[simWord];
    if(!r){setSimOutput("Select মায়া, আড্ডা, जुगाड़, or विरह for the live demo.");return;}
    const text=r[simPrompt]||r.direct;
    setSimRunning(true);setSimOutput("");
    let i=0;
    const iv=setInterval(()=>{i++;setSimOutput(text.slice(0,i));if(i>=text.length){clearInterval(iv);setSimRunning(false);}},16);
    return()=>clearInterval(iv);
  },[simWord,simPrompt]);


  const avgLoss = useMemo(
  () => (words.reduce((a, c) => a + (1 - c.captured / c.total) * 10, 0) / words.length).toFixed(1),
  [words]
);

const severeCount = useMemo(
  () => words.filter(w => w.distortion === "Severe").length,
  [words]
);

const avgCRS = useMemo(
  () =>
    (
      words.reduce((sum, w) => sum + (w.captured / w.total) * 100, 0) /
      words.length
    ).toFixed(1),
  [words]
);

  const scatterData=useMemo(()=>words.map(w=>({name:w.roman,x:Number(((1-w.captured/w.total)*10).toFixed(1)),y:w.distortion==="Severe"?9:w.distortion==="Moderate"?5:2,z:w.total,lang:banglaWords.includes(w)?"Bengali":"Hindi"})),[words]);

  const tabs=[{id:"overview",l:"Overview"},{id:"words",l:"Word Explorer"},{id:"models",l:"Model Arena"},{id:"simulator",l:"Live Simulator"},{id:"method",l:"Methodology"},{id:"refs",l:"References"}];

  return(
  <div style={{minHeight:"100vh",background:C.bg,color:C.t1,fontFamily:FF}}>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,600;9..144,700;9..144,800&family=Noto+Sans+Bengali:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap');
      *{box-sizing:border-box;margin:0;padding:0}
      ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${C.bg}}::-webkit-scrollbar-thumb{background:${C.b1};border-radius:3px}
      @keyframes su{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
      @keyframes fi{from{opacity:0}to{opacity:1}}
      @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
      @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
      @keyframes glow{0%,100%{box-shadow:0 0 8px ${C.amber}22}50%{box-shadow:0 0 24px ${C.amber}55}}
      .recharts-text{font-family:Outfit,sans-serif!important;font-size:10px!important}
      button{outline:none}button:hover{filter:brightness(1.12)}
    `}</style>

    <header style={{padding:"14px 28px",borderBottom:`1px solid ${C.b1}`,background:`linear-gradient(180deg,${C.s1},${C.bg})`,position:"sticky",top:0,zIndex:100,backdropFilter:"blur(16px)"}}>
      <div style={{maxWidth:1400,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:8,height:8,borderRadius:"50%",background:C.amber,animation:"pulse 2s infinite",boxShadow:`0 0 12px ${C.amberG}`}}/>
          <h1 style={{fontFamily:DF,fontSize:19,fontWeight:700}}>Cultural Semantics Loss <span style={{color:C.amber}}>in LLMs</span></h1>
          <span style={{fontSize:9,color:C.t3,padding:"2px 7px",border:`1px solid ${C.b1}`,borderRadius:5}}>বাংলা + हिन्दी</span>
        </div>
        <div style={{display:"flex",gap:2,background:C.s1,borderRadius:9,padding:3,border:`1px solid ${C.b1}`,flexWrap:"wrap"}}>
          {tabs.map(t=>(<button key={t.id} onClick={()=>setTab(t.id)} style={{padding:"6px 13px",borderRadius:7,border:"none",cursor:"pointer",fontFamily:FF,fontSize:11,fontWeight:tab===t.id?600:400,background:tab===t.id?C.amberD:"transparent",color:tab===t.id?C.amber:C.t3,transition:"all .2s"}}>{t.l}</button>))}
        </div>
      </div>
    </header>

    <div style={{maxWidth:1400,margin:"0 auto",padding:"10px 28px 0",display:"flex",gap:6,alignItems:"center"}}>
      <span style={{fontSize:10,color:C.t3,marginRight:4}}>Language:</span>
      {[{id:"both",l:"Both"},{id:"bangla",l:"বাংলা Bengali"},{id:"hindi",l:"हिन्दी Hindi"}].map(f=>(<Pill key={f.id} active={lang===f.id} color={f.id==="bangla"?C.teal:f.id==="hindi"?C.amber:C.sky} onClick={()=>{setLang(f.id);setActiveWord(null);}}>{f.l}</Pill>))}
      <span style={{marginLeft:"auto",fontSize:10,color:C.t4}}>{words.length} words loaded</span>
    </div>

    <main style={{maxWidth:1400,margin:"0 auto",padding:"14px 28px 60px"}}>

    {/* ══ OVERVIEW ══ */}
    {tab==="overview"&&(<div style={{animation:"fi .4s"}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:12,marginBottom:20}}>
        <Stat label="Speakers" value="850M+" sub="Bengali 300M + Hindi 550M" color={C.amber} delay={0}/>
        <Stat label="Training Share" value="<2%" sub="Bn+Hi in Common Crawl" color={C.rose} delay={.07}/>
        <Stat label="Avg Loss" value={`${avgLoss}/10`} sub={`${words.length} words`} color={C.violet} delay={.14}/>
        <Stat label="Severe" value={`${severeCount}/${words.length}`} sub="Severe distortions" color={C.rose} delay={.21}/>
        <Stat label="Cultural Retention" value={`${avgCRS}%`} sub="Avg CRS across words" color={C.sky} delay={.28}/>
      </div>

      <div style={{background:`linear-gradient(135deg,${C.amberD},${C.roseD})`,border:`1px solid ${C.amber}33`,borderRadius:14,padding:22,marginBottom:20}}>
        <h3 style={{fontFamily:DF,fontSize:18,color:C.amber,marginBottom:8}}>The Problem</h3>
        <p style={{fontSize:13,lineHeight:1.8,color:C.t2}}>When an LLM translates <strong style={{color:C.t1}}>মায়া</strong> as "love" or <strong style={{color:C.t1}}>जुगाड़</strong> as "hack," it strips away layers of cultural meaning. This dashboard measures exactly how much is lost across <strong style={{color:C.rose}}>semantic loss</strong>, <strong style={{color:C.amber}}>cultural distortion</strong>, and <strong style={{color:C.violet}}>simplification</strong> for 12 words from Bengali and Hindi.</p>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:20}}>
        <div style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:18}}>
          <h4 style={{fontFamily:DF,fontSize:14,marginBottom:10}}>Training Data Distribution</h4>
          <ResponsiveContainer width="100%" height={210}><PieChart><Pie data={trainingPie} cx="50%" cy="50%" innerRadius={48} outerRadius={82} paddingAngle={2} dataKey="value" stroke="none">{trainingPie.map((e,i)=><Cell key={i} fill={e.color}/>)}</Pie><Tooltip content={<TT/>}/></PieChart></ResponsiveContainer>
          <div style={{display:"flex",flexWrap:"wrap",gap:5,justifyContent:"center",marginTop:4}}>{trainingPie.map((d,i)=>(<span key={i} style={{fontSize:9,color:C.t3,display:"flex",alignItems:"center",gap:3}}><span style={{width:6,height:6,borderRadius:2,background:d.color,display:"inline-block"}}/>{d.name} {d.value}%</span>))}</div>
        </div>
        <div style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:18}}>
          <h4 style={{fontFamily:DF,fontSize:14,marginBottom:10}}>Human vs LLM (%)</h4>
          <ResponsiveContainer width="100%" height={230}><BarChart data={benchmarks} barGap={2}><CartesianGrid strokeDasharray="3 3" stroke={C.b1}/><XAxis dataKey="name" tick={{fill:C.t3,fontSize:9}} axisLine={{stroke:C.b1}}/><YAxis tick={{fill:C.t3,fontSize:9}} domain={[0,100]} axisLine={{stroke:C.b1}}/><Tooltip content={<TT/>}/><Legend wrapperStyle={{fontSize:9}}/><Bar dataKey="human" name="Human" fill={C.teal} radius={[3,3,0,0]}/><Bar dataKey="best" name="Best LLM" fill={C.amber} radius={[3,3,0,0]}/><Bar dataKey="worst" name="Worst LLM" fill={C.rose} radius={[3,3,0,0]}/></BarChart></ResponsiveContainer>
        </div>
      </div>

      <div style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:18}}>
        <h4 style={{fontFamily:DF,fontSize:14,marginBottom:4}}>Loss vs Distortion Map</h4>
        <p style={{fontSize:10,color:C.t3,marginBottom:10}}>Each bubble = one word. X = semantic loss, Y = distortion severity.</p>
        <ResponsiveContainer width="100%" height={240}><ScatterChart><CartesianGrid strokeDasharray="3 3" stroke={C.b1}/><XAxis type="number" dataKey="x" name="Semantic Loss" domain={[0,10]} tick={{fill:C.t3,fontSize:9}}/><YAxis type="number" dataKey="y" name="Distortion" domain={[0,10]} tick={{fill:C.t3,fontSize:9}}/><ZAxis type="number" dataKey="z" range={[100,300]}/><Tooltip content={<TT/>}/><Scatter data={scatterData.filter(d=>d.lang==="Bengali")} name="Bengali" fill={C.teal}/><Scatter data={scatterData.filter(d=>d.lang==="Hindi")} name="Hindi" fill={C.amber}/><Legend wrapperStyle={{fontSize:9}}/></ScatterChart></ResponsiveContainer>
      </div>
    </div>)}

    {/* ══ WORD EXPLORER ══ */}
    {tab==="words"&&(<div style={{animation:"fi .4s"}}>
      <h2 style={{fontFamily:DF,fontSize:24,marginBottom:4}}>Word Explorer</h2>
      <p style={{fontSize:12,color:C.t2,marginBottom:16}}>Click any word to reveal hidden semantic layers and what LLMs miss.</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:12}}>
        {words.map((w,i)=>{const isActive=activeWord===w.id;const isBn=banglaWords.includes(w);const ratio=w.captured/w.total;const dc=w.distortion==="Severe"?C.rose:C.amber;
        return(<div key={w.id} onClick={()=>setActiveWord(isActive?null:w.id)} style={{background:isActive?C.s3:C.s2,border:`1px solid ${isActive?(isBn?C.teal:C.amber):C.b1}`,borderRadius:14,padding:16,cursor:"pointer",transition:"all .3s",animation:`su .4s ease ${i*.04}s both`,boxShadow:isActive?`0 0 20px ${(isBn?C.teal:C.amber)}15`:"none"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
            <div><div style={{fontSize:24,fontFamily:isBn?"'Noto Sans Bengali'":"'Noto Sans Devanagari'",fontWeight:700}}>{w.script}</div><div style={{fontSize:11,color:C.t3,fontStyle:"italic"}}>{w.roman}</div></div>
            <div style={{display:"flex",gap:5}}><span style={{fontSize:8,padding:"2px 7px",borderRadius:4,background:isBn?C.tealD:C.amberD,color:isBn?C.teal:C.amber,fontWeight:600,textTransform:"uppercase"}}>{isBn?"BN":"HI"}</span><span style={{fontSize:8,padding:"2px 7px",borderRadius:4,background:dc+"1a",color:dc,fontWeight:600,textTransform:"uppercase"}}>{w.distortion}</span></div>
          </div>
          <div style={{fontSize:11,color:C.t4,marginBottom:6}}>LLM → <span style={{color:C.rose,fontWeight:600}}>{w.llm}</span></div>
          <div style={{marginBottom:4}}><div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:C.t3,marginBottom:2}}><span>Capture</span><span>{w.captured}/{w.total}</span></div><div style={{height:4,background:C.b1,borderRadius:2,overflow:"hidden"}}><div style={{width:`${ratio*100}%`,height:"100%",background:ratio<.3?C.rose:ratio<.5?C.amber:C.teal,borderRadius:2,transition:"width .6s"}}/></div></div>

          {isActive&&(<div style={{animation:"fi .3s",marginTop:12,borderTop:`1px solid ${C.b1}`,paddingTop:12}}>
            <p style={{fontSize:12,color:C.t2,lineHeight:1.7,marginBottom:12}}>{w.actual}</p>
            <div style={{fontSize:9,color:C.t3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:6}}>Semantic Layers</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:12}}>
              {w.layers.map((l,j)=>{const cap=j<Math.ceil(w.captured);return(<span key={j} style={{padding:"2px 8px",borderRadius:4,fontSize:10,background:cap?C.tealD:C.roseD,color:cap?C.teal:C.rose,border:`1px solid ${cap?C.teal+"33":C.rose+"33"}`}}>{cap?"✓":"✗"} {l}</span>);})}
            </div>
            <div style={{fontSize:9,color:C.t3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:6}}>Usage Examples</div>
            {w.ex.map((e,j)=>(<div key={j} style={{fontSize:11,color:C.t2,padding:"5px 10px",background:C.s1,borderRadius:6,marginBottom:3,borderLeft:`2px solid ${isBn?C.teal:C.amber}`,lineHeight:1.5}}>{e}</div>))}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginTop:12}}>
              <div style={{textAlign:"center",padding:10,background:C.roseD,borderRadius:8}}><div style={{fontSize:20,fontWeight:700,color:C.rose,fontFamily:DF}}>{((1-ratio)*10).toFixed(1)}</div><div style={{fontSize:8,color:C.rose,textTransform:"uppercase"}}>Loss</div></div>
              <div style={{textAlign:"center",padding:10,background:C.amberD,borderRadius:8}}><div style={{fontSize:16,fontWeight:700,color:C.amber,fontFamily:DF}}>{w.distortion}</div><div style={{fontSize:8,color:C.amber,textTransform:"uppercase"}}>Distortion</div></div>
              <div style={{textAlign:"center",padding:10,background:C.violetD,borderRadius:8}}><div style={{fontSize:20,fontWeight:700,color:C.violet,fontFamily:DF}}>{(ratio*100).toFixed(0)}%</div><div style={{fontSize:8,color:C.violet,textTransform:"uppercase"}}>Captured</div></div>
            </div>
          </div>)}
        </div>);})}
      </div>
    </div>)}

    {/* ══ MODEL ARENA ══ */}
    {tab==="models"&&(<div style={{animation:"fi .4s"}}>
      <h2 style={{fontFamily:DF,fontSize:24,marginBottom:4}}>Model Arena</h2>
      <p style={{fontSize:12,color:C.t2,marginBottom:16}}>Compare LLMs across languages. Hover on cards to highlight.</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:20}}>
        <div style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:18}}>
          <h4 style={{fontFamily:DF,fontSize:14,marginBottom:10}}>Failure Dimensions ({lang==="hindi"?"Hindi":lang==="bangla"?"Bengali":"Avg"})</h4>
          <ResponsiveContainer width="100%" height={280}><RadarChart data={modelData.map(m=>({model:m.model,"Loss":lang==="hindi"?m.hi_loss:lang==="bangla"?m.bn_loss:(m.bn_loss+m.hi_loss)/2,"Distortion":lang==="hindi"?m.hi_dist:lang==="bangla"?m.bn_dist:(m.bn_dist+m.hi_dist)/2,"Simplification":lang==="hindi"?m.hi_simp:lang==="bangla"?m.bn_simp:(m.bn_simp+m.hi_simp)/2}))}>
            <PolarGrid stroke={C.b1}/><PolarAngleAxis dataKey="model" tick={{fill:C.t3,fontSize:9}}/><PolarRadiusAxis angle={30} domain={[0,10]} tick={{fill:C.t4,fontSize:8}}/>
            <Radar name="Loss" dataKey="Loss" stroke={C.rose} fill={C.rose} fillOpacity={.12} strokeWidth={2}/>
            <Radar name="Distortion" dataKey="Distortion" stroke={C.amber} fill={C.amber} fillOpacity={.12} strokeWidth={2}/>
            <Radar name="Simplification" dataKey="Simplification" stroke={C.violet} fill={C.violet} fillOpacity={.12} strokeWidth={2}/>
            <Legend wrapperStyle={{fontSize:9}}/><Tooltip content={<TT/>}/>
          </RadarChart></ResponsiveContainer>
        </div>
        <div style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:18}}>
          <h4 style={{fontFamily:DF,fontSize:14,marginBottom:10}}>Preservation Score: Bengali vs Hindi</h4>
          <ResponsiveContainer width="100%" height={280}><BarChart data={modelData} layout="vertical" barSize={12} barGap={2}><CartesianGrid strokeDasharray="3 3" stroke={C.b1} horizontal={false}/><XAxis type="number" domain={[0,60]} tick={{fill:C.t3,fontSize:9}} axisLine={{stroke:C.b1}}/><YAxis dataKey="model" type="category" tick={{fill:C.t3,fontSize:9}} width={85} axisLine={{stroke:C.b1}}/><Tooltip content={<TT/>}/><Legend wrapperStyle={{fontSize:9}}/><Bar dataKey="bn_score" name="Bengali %" fill={C.teal} radius={[0,4,4,0]}/><Bar dataKey="hi_score" name="Hindi %" fill={C.amber} radius={[0,4,4,0]}/></BarChart></ResponsiveContainer>
        </div>
      </div>
      <div style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:18,marginBottom:20}}>
        <h4 style={{fontFamily:DF,fontSize:14,marginBottom:4}}>Prompt Strategy Impact</h4>
        <p style={{fontSize:10,color:C.t3,marginBottom:10}}>Few-shot cultural prompting reduces loss by up to 63%</p>
        <ResponsiveContainer width="100%" height={220}><AreaChart data={promptEffect}><CartesianGrid strokeDasharray="3 3" stroke={C.b1}/><XAxis dataKey="type" tick={{fill:C.t3,fontSize:9}} axisLine={{stroke:C.b1}}/><YAxis domain={[0,10]} tick={{fill:C.t3,fontSize:9}} axisLine={{stroke:C.b1}}/><Tooltip content={<TT/>}/><Area type="monotone" dataKey="loss" name="Semantic Loss" stroke={C.rose} fill={C.rose} fillOpacity={.1} strokeWidth={2}/><Area type="monotone" dataKey="dist" name="Distortion" stroke={C.amber} fill={C.amber} fillOpacity={.1} strokeWidth={2}/><Area type="monotone" dataKey="simp" name="Simplification" stroke={C.violet} fill={C.violet} fillOpacity={.1} strokeWidth={2}/><Legend wrapperStyle={{fontSize:9}}/></AreaChart></ResponsiveContainer>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:10}}>
        {modelData.map((m,i)=>(<div key={i} onMouseEnter={()=>setHoverModel(m.model)} onMouseLeave={()=>setHoverModel(null)} style={{background:hoverModel===m.model?C.s3:C.s2,border:`1px solid ${hoverModel===m.model?m.color:C.b1}`,borderRadius:12,padding:14,transition:"all .3s",animation:`su .4s ease ${i*.05}s both`,transform:hoverModel===m.model?"scale(1.03)":"scale(1)"}}>
          <div style={{fontSize:13,fontWeight:600,marginBottom:8,fontFamily:DF,color:m.color}}>{m.model}</div>
          {[{l:"BN Loss",v:m.bn_loss,c:C.rose,max:10},{l:"HI Loss",v:m.hi_loss,c:C.rose,max:10},{l:"BN Score",v:m.bn_score,c:C.teal,max:60},{l:"HI Score",v:m.hi_score,c:C.amber,max:60}].map((d,j)=>(<div key={j} style={{marginBottom:5}}><div style={{display:"flex",justifyContent:"space-between",fontSize:9,color:C.t3,marginBottom:2}}><span>{d.l}</span><span>{d.v}{d.max===60?"%":"/10"}</span></div><div style={{height:3,background:C.b1,borderRadius:2}}><div style={{width:`${(d.v/d.max)*100}%`,height:"100%",background:d.c,borderRadius:2,transition:"width .5s"}}/></div></div>))}
        </div>))}
      </div>
    </div>)}

    {/* ══ SIMULATOR ══ */}
    {tab==="simulator"&&(<div style={{animation:"fi .4s"}}>
      <h2 style={{fontFamily:DF,fontSize:24,marginBottom:4}}>Live Translation Simulator</h2>
      <p style={{fontSize:12,color:C.t2,marginBottom:16}}>See how prompting strategies change LLM output in real time.</p>
      <div style={{display:"grid",gridTemplateColumns:"300px 1fr",gap:16}}>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <div style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:16}}>
            <div style={{fontSize:10,color:C.t3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:8}}>Select Word</div>
            {[{id:"bn1",l:"মায়া maya",t:"BN"},{id:"bn2",l:"আড্ডা adda",t:"BN"},{id:"hi1",l:"जुगाड़ jugaad",t:"HI"},{id:"hi2",l:"विरह viraha",t:"HI"}].map(w=>(<button key={w.id} onClick={()=>setSimWord(w.id)} style={{display:"block",width:"100%",padding:"9px 12px",marginBottom:5,borderRadius:8,border:`1px solid ${simWord===w.id?C.amber:C.b1}`,background:simWord===w.id?C.amberD:C.s1,color:simWord===w.id?C.amber:C.t2,fontSize:13,fontFamily:FF,cursor:"pointer",textAlign:"left",transition:"all .2s"}}><span style={{fontSize:9,color:C.t3,marginRight:5}}>[{w.t}]</span>{w.l}</button>))}
          </div>
          <div style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:16}}>
            <div style={{fontSize:10,color:C.t3,textTransform:"uppercase",letterSpacing:".08em",marginBottom:8}}>Prompt Strategy</div>
            {[{id:"direct",l:"Direct Translation"},{id:"contextual",l:"Contextual Explanation"},{id:"contrastive",l:"Contrastive Prompt"}].map(p=>(<button key={p.id} onClick={()=>setSimPrompt(p.id)} style={{display:"block",width:"100%",padding:"9px 12px",marginBottom:5,borderRadius:8,border:`1px solid ${simPrompt===p.id?C.sky:C.b1}`,background:simPrompt===p.id?C.skyD:C.s1,color:simPrompt===p.id?C.sky:C.t2,fontSize:12,fontFamily:FF,cursor:"pointer",textAlign:"left",transition:"all .2s"}}>{p.l}</button>))}
          </div>
          <button onClick={runSim} disabled={simRunning} style={{padding:"12px",borderRadius:10,border:"none",background:simRunning?C.b1:`linear-gradient(135deg,${C.amber},${C.rose})`,color:C.t1,fontSize:13,fontWeight:700,fontFamily:FF,cursor:simRunning?"wait":"pointer",animation:simRunning?"glow 1.5s infinite":"none"}}>{simRunning?"⟳ Generating...":"▶ Run Translation"}</button>
        </div>
        <div style={{background:C.s1,border:`1px solid ${C.b1}`,borderRadius:14,padding:22,minHeight:380}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <div style={{fontSize:10,color:C.t3,textTransform:"uppercase",letterSpacing:".1em"}}>LLM Output</div>
            {simRunning&&<div style={{width:7,height:7,borderRadius:"50%",background:C.teal,animation:"pulse .8s infinite"}}/>}
          </div>
          <div style={{fontSize:14,color:C.t2,lineHeight:1.8,minHeight:80}}>
            {simOutput||<span style={{color:C.t4,fontStyle:"italic"}}>Click "Run Translation" to see simulated output...</span>}
            {simRunning&&<span style={{color:C.amber,animation:"blink 1s infinite"}}>▌</span>}
          </div>
          {simOutput&&!simRunning&&(<div style={{marginTop:20,borderTop:`1px solid ${C.b1}`,paddingTop:14,animation:"fi .4s"}}>
            <div style={{fontSize:10,color:C.t3,textTransform:"uppercase",letterSpacing:".1em",marginBottom:10}}>Analysis</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
              <div style={{padding:10,background:C.roseD,borderRadius:8,textAlign:"center"}}><div style={{fontSize:18,fontWeight:700,color:C.rose,fontFamily:DF}}>{simPrompt==="direct"?"7.5":simPrompt==="contextual"?"4.8":"3.2"}</div><div style={{fontSize:8,color:C.rose,textTransform:"uppercase"}}>Loss</div></div>
              <div style={{padding:10,background:C.amberD,borderRadius:8,textAlign:"center"}}><div style={{fontSize:16,fontWeight:700,color:C.amber,fontFamily:DF}}>{simPrompt==="direct"?"Severe":simPrompt==="contextual"?"Moderate":"Mild"}</div><div style={{fontSize:8,color:C.amber,textTransform:"uppercase"}}>Distortion</div></div>
              <div style={{padding:10,background:C.violetD,borderRadius:8,textAlign:"center"}}><div style={{fontSize:18,fontWeight:700,color:C.violet,fontFamily:DF}}>{simPrompt==="direct"?"17%":simPrompt==="contextual"?"42%":"58%"}</div><div style={{fontSize:8,color:C.violet,textTransform:"uppercase"}}>Captured</div></div>
            </div>
            <p style={{fontSize:11,color:C.t3,marginTop:10,lineHeight:1.6}}>{simPrompt==="direct"?"⚠ Direct translation collapses all layers into a single word. Maximum loss.":simPrompt==="contextual"?"⬆ Contextual prompting recovers some layers but misses philosophical dimensions.":"✦ Contrastive prompting forces articulation of differences, recovering much more nuance."}</p>
          </div>)}
        </div>
      </div>
    </div>)}

    {/* ══ METHODOLOGY ══ */}
    {tab==="method"&&(<div style={{animation:"fi .4s"}}>
      <h2 style={{fontFamily:DF,fontSize:24,marginBottom:16}}>Research Methodology</h2>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:28}}>
        {[{t:"Semantic Loss",ic:"🔍",c:C.rose,d:"Missing meaning components",m:"0–10 from annotated reference"},{t:"Cultural Distortion",ic:"🔄",c:C.amber,d:"Wrong cultural frame applied",m:"None / Mild / Moderate / Severe"},{t:"Simplification",ic:"📉",c:C.violet,d:"Multi-layer → flat equivalent",m:"% of dimensions captured"}].map((d,i)=>(
          <div key={i} style={{background:C.s2,border:`1px solid ${C.b1}`,borderRadius:14,padding:20,position:"relative",overflow:"hidden",animation:`su .5s ease ${i*.1}s both`}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:d.c}}/><div style={{fontSize:26,marginBottom:8}}>{d.ic}</div>
            <h4 style={{fontFamily:DF,fontSize:16,color:d.c,marginBottom:6}}>{d.t}</h4><p style={{fontSize:12,color:C.t2,lineHeight:1.6,marginBottom:10}}>{d.d}</p>
            <div style={{padding:"8px 10px",background:`${d.c}11`,borderRadius:6,fontSize:10,color:C.t2}}><span style={{color:d.c,fontWeight:600}}>Scoring:</span> {d.m}</div>
          </div>))}
      </div>
      <h3 style={{fontFamily:DF,fontSize:17,marginBottom:10}}>Models Tested</h3>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:8,marginBottom:24}}>
        {modelData.map((m,i)=>(<div key={i} style={{padding:"10px 14px",background:C.s2,border:`1px solid ${C.b1}`,borderRadius:10,fontSize:12,color:m.color,fontWeight:600,animation:`su .35s ease ${i*.04}s both`}}>{m.model}</div>))}
      </div>
      <h3 style={{fontFamily:DF,fontSize:17,marginBottom:10}}>Timeline</h3>
      {[{p:"Phase 1",t:"Literature Review & Word Selection",w:"Weeks 1–2",c:C.sky},{p:"Phase 2",t:"Gold Standard Annotation",w:"Weeks 3–4",c:C.teal},{p:"Phase 3",t:"LLM Data Collection",w:"Weeks 5–6",c:C.amber},{p:"Phase 4",t:"Expert Scoring",w:"Weeks 7–8",c:C.violet},{p:"Phase 5",t:"Analysis & Dashboard",w:"Weeks 9–11",c:C.rose},{p:"Phase 6",t:"Paper Submission",w:"Week 12",c:C.lime}].map((p,i)=>(
        <div key={i} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 16px",background:i%2===0?C.s2:"transparent",borderRadius:8,animation:`su .3s ease ${i*.04}s both`}}>
          <div style={{width:9,height:9,borderRadius:"50%",background:p.c,boxShadow:`0 0 8px ${p.c}44`}}/><div style={{width:70,fontSize:9,color:p.c,fontWeight:600,textTransform:"uppercase"}}>{p.p}</div><div style={{flex:1,fontSize:12,color:C.t1}}>{p.t}</div><div style={{fontSize:11,color:C.t3}}>{p.w}</div>
        </div>))}
    </div>)}

    {/* ══ REFERENCES ══ */}
    {tab==="refs"&&(<div style={{animation:"fi .4s"}}>
      <h2 style={{fontFamily:DF,fontSize:24,marginBottom:16}}>References</h2>
      {[{a:"Kabir et al.",y:2024,t:"BenLLM-Eval: LLMs on Bengali NLP",v:"arXiv:2309.13173"},{a:"Li et al.",y:2024,t:"CultureLLM: Cultural Differences in LLMs",v:"NeurIPS 2024"},{a:"Chiu et al.",y:2025,t:"CulturalBench: Cultural Knowledge Benchmark",v:"ACL 2025"},{a:"Liu et al.",y:2024,t:"Multilingual LLMs as Culturally-Diverse Reasoners",v:"NAACL 2024"},{a:"arXiv:2510.25967",y:2025,t:"Semantic Label Drift in Cross-Cultural Translation",v:"arXiv"},{a:"LFAI Foundation",y:2024,t:"Translation Augmented Generation",v:"OSS Summit NA"},{a:"Zehady et al.",y:2024,t:"BanglaLLaMA: LLaMA for Bangla",v:"arXiv:2410.21200"},{a:"arXiv:2502.11187",y:2025,t:"TituLLMs: Bangla LLMs with Benchmarking",v:"arXiv"},{a:"arXiv:2412.04497",y:2024,t:"LLMs for Low-Resource Languages",v:"arXiv"}].map((r,i)=>(
        <div key={i} style={{display:"flex",gap:12,alignItems:"flex-start",padding:"12px 16px",background:i%2===0?C.s2:"transparent",borderRadius:10,animation:`su .3s ease ${i*.03}s both`}}>
          <div style={{width:40,height:40,borderRadius:8,background:C.amberD,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:C.amber,fontFamily:DF,flexShrink:0}}>{r.y}</div>
          <div><div style={{fontSize:12,fontWeight:600,marginBottom:2}}>{r.t}</div><div style={{fontSize:10,color:C.t3}}>{r.a} — <span style={{color:C.amber}}>{r.v}</span></div></div>
        </div>))}
      <h3 style={{fontFamily:DF,fontSize:16,marginTop:24,marginBottom:10}}>Datasets</h3>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
        {[{n:"CulturalBench",d:"1,696 Qs, 45 regions"},{n:"BenLLM-Eval",d:"7 tasks, 8 datasets"},{n:"MAPS",d:"Proverbs, 6 languages"},{n:"NativQA",d:"Culturally-aligned queries"},{n:"World Values Survey",d:"WVS-7 (2017–22)"},{n:"CultureLLM",d:"Fine-tuning framework"}].map((b,i)=>(<div key={i} style={{padding:"10px 12px",background:C.s2,border:`1px solid ${C.b1}`,borderRadius:8}}><div style={{fontSize:11,fontWeight:600,color:C.teal,marginBottom:2}}>{b.n}</div><div style={{fontSize:10,color:C.t3}}>{b.d}</div></div>))}
      </div>
    </div>)}

    </main>
    <footer style={{borderTop:`1px solid ${C.b1}`,padding:"16px 28px",textAlign:"center"}}>
      <p style={{fontSize:10,color:C.t4}}>Cultural Semantics Loss in LLMs — Bengali + Hindi Research Dashboard · 2026</p>
    </footer>
  </div>);
}
