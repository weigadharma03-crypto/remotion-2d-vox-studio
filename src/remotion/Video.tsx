import React from 'react';
import {AbsoluteFill,interpolate,spring,useCurrentFrame,useVideoConfig} from 'remotion';

export type Scene={title:string;subtitle:string;caption:string;visual:string};
export type VideoProps={title:string;scenes:Scene[];accent:string};

const ink='#10243B',cream='#F5F0E6',teal='#25B8AE',orange='#F26B4F',blue='#3478C8',pale='#BDE8E4';
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const txt=(size:number,color=ink,weight=900):React.CSSProperties=>({fontFamily:'Arial,sans-serif',fontSize:size,color,fontWeight:weight,letterSpacing:-1,lineHeight:1.02});

const HighlightWords:React.FC<{text:string;frame:number;color?:string;size?:number;weight?:number;delay?:number}> = ({text,frame,color=ink,size=29,weight=800,delay=5})=>{
 const words=text.split(' ');
 const active=Math.floor(Math.max(0,frame-8)/delay)%Math.max(1,words.length);
 return <div style={{...txt(size,color,weight),display:'flex',flexWrap:'wrap',columnGap:size*.24,rowGap:size*.16,alignItems:'center'}}>
  {words.map((word,i)=>{
   const local=Math.max(0,frame-i*1.5);
   const p=spring({frame:local,fps:30,config:{damping:15,stiffness:125}});
   const isActive=i===active;
   return <span key={i} style={{display:'inline-block',position:'relative',padding:'3px 5px',borderRadius:8,opacity:interpolate(local,[0,4],[0,1],clamp),transform:`translateY(${interpolate(local,[0,10],[12,0],clamp)}px) scale(${p})`,background:isActive?'#F26B4F':'transparent',color:isActive?'#FFF9F0':color,boxShadow:isActive?'0 4px 0 rgba(16,36,59,.13)':'none',transition:'none'}}>{word}</span>;
  })}
 </div>;
};
const KineticText:React.FC<{children:string;frame:number;color?:string;size?:number;align?:'left'|'center'}>=({children,frame,color=ink,size=64,align='left'})=>{
 const words=children.split(' ');
 return <div style={{...txt(size,color,1000),textAlign:align,textShadow:'0 5px 0 rgba(16,36,59,.08)',display:'flex',flexWrap:'wrap',columnGap:size*.22,rowGap:size*.08,justifyContent:align==='center'?'center':'flex-start'}}>
  {words.map((word,i)=>{
   const local=Math.max(0,frame-i*3);
   const p=spring({frame:local,fps:30,config:{damping:11,stiffness:145}});
   const y=interpolate(local,[0,11],[58,0],clamp);
   const scale=interpolate(local,[0,8,18],[.65,1.12,1],clamp);
   return <span key={i} style={{display:'inline-block',opacity:interpolate(local,[0,3],[0,1],clamp),transform:`translateY(${y}px) scale(${scale*p}) rotate(${interpolate(local,[0,12],[i%2?-5:5,0],clamp)}deg)`,transformOrigin:'50% 100%'}}>{word}</span>;
  })}
 </div>;
};

const Car:React.FC<{x:number;y:number;scale?:number;frame:number;belt?:boolean;personOffset?:number}> = ({x,y,scale=1,frame,belt=false,personOffset=0})=>{
 const wheel=frame*9;
 return <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <path d="M30 145 68 88Q80 68 125 68H290Q320 68 344 105L390 128 405 180H15Z" fill={teal} stroke={ink} strokeWidth="8" strokeLinejoin="round"/>
  <path d="M95 91Q105 80 130 80H190V125H70Z M205 80H285Q305 80 323 110L335 125H205Z" fill={pale} stroke={ink} strokeWidth="6"/>
  <g transform={`rotate(${wheel} 85 180)`}><circle cx="85" cy="180" r="27" fill={cream} stroke={ink} strokeWidth="8"/><path d="M85 155v50m-25-25h50" stroke={blue} strokeWidth="6"/></g>
  <g transform={`rotate(${wheel} 330 180)`}><circle cx="330" cy="180" r="27" fill={cream} stroke={ink} strokeWidth="8"/><path d="M330 155v50m-25-25h50" stroke={blue} strokeWidth="6"/></g>
  <g transform={`translate(${personOffset} 0)`}>
   <circle cx="185" cy="115" r="19" fill="#F2B78D" stroke={ink} strokeWidth="6"/>
   <path d="M165 140Q185 128 207 143L220 177H150Z" fill={orange} stroke={ink} strokeWidth="6"/>
   {belt&&<path d="M164 138L215 177" stroke={cream} strokeWidth="9" strokeLinecap="round"/>}
  </g>
 </g>;
};

const SceneArt:React.FC<{index:number;f:number}> = ({index,f})=>{
 const carX=interpolate(f,[0,20,36,60,90,120,149],[-480,-180,60,60,60,60,60],clamp);
 const braking=f>35;
 const passenger=interpolate(f,[0,36,48,70,100],[0,0,72,72,72],clamp);
 const scale=interpolate(f,[0,35,65,110],[.82,1,1.08,.94],clamp);
 const flash=interpolate(f,[0,3,10],[0,1,0],clamp);
 if(index===0||index===1){
  return <svg viewBox="0 0 1080 850" width="100%" height="100%">
   <path d="M0 690H1080" stroke={ink} strokeWidth="12"/>
   {Array.from({length:9},(_,i)=><path key={i} d={`M${i*145+20} 740h78`} stroke="#B8B0A2" strokeWidth="8" strokeLinecap="round"/>)}
   <g opacity={braking?0:.8}>{[0,1,2,3,4].map(i=><path key={i} d={`M${i*90+40} 330h65`} stroke={orange} strokeWidth="10" strokeLinecap="round"/>)}</g>
   <g transform={`translate(${carX} 365) scale(${scale})`}><Car x={0} y={0} frame={f} personOffset={index===1?passenger:0}/></g>
   {braking&&<g><path d="M760 260l-65 90m135-75-30 100m120-50-15 95" stroke={orange} strokeWidth="18" strokeLinecap="round"/><text x="760" y="220" fill={orange} fontSize="58" fontWeight="1000">SKRIIIT!</text></g>}
   <g opacity={flash}><path d="M0 0H1080V850H0Z" fill={orange} opacity=".13"/></g>
  </svg>;
 }
 if(index===2||index===4){
  const personX=interpolate(f,[0,18,48,80,120],[280,380,520,640,640],clamp);
  return <svg viewBox="0 0 1080 850" width="100%" height="100%">
   <path d="M0 690H1080" stroke={ink} strokeWidth="12"/>
   <g transform={`translate(${personX} 240) rotate(${interpolate(f,[0,30,65],[15,-12,-12],clamp)})`}>
    <circle cx="0" cy="0" r="62" fill="#F2B78D" stroke={ink} strokeWidth="12"/><path d="M-52 -15q52-90 104 0" fill={ink}/>
    <path d="M0 65V270M0 110L-110 205M0 110L110 205M0 270L-80 410M0 270L90 410" stroke={blue} strokeWidth="34" strokeLinecap="round" fill="none"/>
   </g>
   <path d={`M${personX-250} 360h190m-35-35 35 35-35 35`} fill="none" stroke={orange} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
   <text x="100" y="180" fill={orange} fontSize="54" fontWeight="1000">TUBUH TETAP MAJU</text>
   {Array.from({length:5},(_,i)=><path key={i} d={`M${80+i*35} 460h${35+i*10}`} stroke={teal} strokeWidth="8" strokeLinecap="round" opacity={.8-i*.12}/>)}
  </svg>;
 }
 if(index===3||index===5){
  const p=interpolate(f,[0,20,55,90],[0,1,1,0],clamp);
  return <svg viewBox="0 0 1080 850" width="100%" height="100%">
   <g transform={`translate(540 420) scale(${interpolate(f,[0,20],[.6,1],clamp)})`}>
    <rect x="-120" y="-100" width="240" height="200" rx="28" fill={teal} stroke={ink} strokeWidth="14"/>
    <path d="M0 -100V-300m-35 40 35-40 35 40" stroke={orange} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={p}/>
    <path d="M-120 0H-360m40-38-40 38 40 38M120 0H360m-40-38 40 38-40 38" stroke={blue} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={p}/>
    <text x="0" y="35" textAnchor="middle" fill={ink} fontSize="58" fontWeight="1000">ΣF = 0</text>
   </g>
   <text x="540" y="120" textAnchor="middle" fill={orange} fontSize="54" fontWeight="1000">HUKUM I NEWTON</text>
   <text x="540" y="760" textAnchor="middle" fill={ink} fontSize="48" fontWeight="900">a = 0 • KECEPATAN TETAP</text>
  </svg>;
 }
 if(index===6||index===7){
  return <svg viewBox="0 0 1080 850" width="100%" height="100%">
   <path d="M0 690H1080" stroke={ink} strokeWidth="12"/>
   <g transform="translate(240 300) scale(1.25)"><Car x={0} y={0} frame={f} belt/></g>
   <path d={`M${interpolate(f,[0,30],[800,610],clamp)} 260l-170 250`} stroke={orange} strokeWidth="24" strokeLinecap="round" opacity={interpolate(f,[0,20],[0,1],clamp)}/>
   <text x="540" y="170" textAnchor="middle" fill={orange} fontSize="60" fontWeight="1000">SABUK PENGAMAN</text>
   <text x="540" y="770" textAnchor="middle" fill={ink} fontSize="42" fontWeight="900">MENAHAN TUBUH SAAT MOBIL BERHENTI</text>
  </svg>;
 }
 return <svg viewBox="0 0 1080 850" width="100%" height="100%"><circle cx="540" cy="390" r={interpolate(f,[0,60],[100,310],clamp)} fill="none" stroke={teal} strokeWidth="16"/><text x="540" y="400" textAnchor="middle" fill={cream} fontSize="120" fontWeight="1000">IPA KILAT</text><text x="540" y="510" textAnchor="middle" fill={orange} fontSize="42" fontWeight="900">FISIKA ADA DI SEKITAR KITA</text></svg>;
};

export const VoxExplainer:React.FC<VideoProps>=({title,scenes,accent=teal})=>{
 const frame=useCurrentFrame();const {fps,durationInFrames}=useVideoConfig();
 const fallback:Scene={title:'HUKUM I NEWTON',subtitle:'Kenali sifat inersia',caption:'Benda mempertahankan keadaan geraknya jika resultan gaya nol.',visual:'INERSIA'};
 const list=scenes.length?scenes:[fallback];
 const segment=durationInFrames/list.length;
 const idx=Math.min(list.length-1,Math.floor(frame/segment));
 const local=frame-idx*segment;
 const scene=list[idx];
 const intro=spring({frame:local,fps,config:{damping:15,stiffness:105}});
 const zoom=interpolate(local,[0,segment*.4,segment],[1.08,1.18,1.02],clamp);
 const pan=interpolate(local,[0,segment],[35,-35],clamp);
 const fade=interpolate(local,[0,5,segment-5,segment],[0,1,1,0],clamp);
 const progress=frame/durationInFrames*100;
 const headline=scene.title||title;
 return <AbsoluteFill style={{background:idx===8?ink:cream,color:ink,fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
  <AbsoluteFill style={{transform:`scale(${zoom}) translateX(${pan}px)`,transformOrigin:'center center'}}>
   <SceneArt index={idx} f={local}/>
  </AbsoluteFill>
  <div style={{position:'absolute',inset:0,zIndex:2,pointerEvents:'none',overflow:'hidden'}}>
   <div style={{position:'absolute',inset:0,width:interpolate(local,[0,8,22],[0,115,0],clamp)+'%',background:'linear-gradient(90deg,rgba(242,107,79,.92),rgba(242,107,79,.18))',mixBlendMode:'screen'}}/>
  </div>
  <div style={{position:'absolute',top:92,right:58,zIndex:4,display:'flex',alignItems:'center',gap:9,opacity:.85}}>
   <div style={{width:34,height:4,background:idx===8?orange:teal,borderRadius:8}}/>
   <span style={{fontFamily:'Arial,sans-serif',fontSize:17,fontWeight:900,letterSpacing:2,color:idx===8?cream:ink}}>{String(idx+1).padStart(2,'0')} / {String(list.length).padStart(2,'0')}</span>
  </div>
  <div style={{position:'absolute',top:52,left:58,right:58,display:'flex',justifyContent:'space-between',alignItems:'center',zIndex:3}}>
   <div style={{...txt(26,idx===8?cream:teal,1000),letterSpacing:4}}>IPA KILAT</div>
   <div style={{...txt(20,idx===8?cream:ink,900),letterSpacing:2}}>FISIKA SMA</div>
  </div>
  <div style={{position:'absolute',top:118,left:58,right:58,zIndex:3,opacity:fade}}>
   <KineticText frame={local} size={idx===0?68:56} color={idx===8?cream:ink}>{headline}</KineticText>
   <div style={{marginTop:18,maxWidth:900,opacity:.9,transform:`translateY(${(1-intro)*12}px)`}}><HighlightWords text={scene.subtitle} frame={local+12} size={29} color={idx===8?cream:ink} weight={800} delay={7}/></div>
  </div>
  <div style={{position:'absolute',left:58,right:58,bottom:112,zIndex:3,opacity:fade,transform:`translateY(${interpolate(local,[0,12],[24,0],clamp)}px)`}}>
   <div style={{display:'inline-block',background:accent||orange,width:interpolate(local,[0,18],[0,120],clamp),height:9,borderRadius:8,marginBottom:18}}/>
   <div style={{maxWidth:940,textShadow:idx===8?'none':'0 2px 0 rgba(255,255,255,.45)'}}><HighlightWords text={scene.caption} frame={local+20} size={28} color={idx===8?cream:ink} weight={850} delay={6}/></div>
  </div>
  <div style={{position:'absolute',bottom:48,left:58,right:58,height:7,background:idx===8?'#526174':'#D6CCBB',borderRadius:8,zIndex:4,overflow:'hidden'}}>
   <div style={{height:'100%',width:progress+'%',background:orange}}/>
  </div>
  <div style={{position:'absolute',inset:0,zIndex:2,pointerEvents:'none',background:idx===8?'linear-gradient(180deg,rgba(16,36,59,.05),rgba(16,36,59,.35))':'linear-gradient(180deg,rgba(245,240,230,.12),rgba(245,240,230,0) 55%,rgba(245,240,230,.2))'}}/>
 </AbsoluteFill>;
};
