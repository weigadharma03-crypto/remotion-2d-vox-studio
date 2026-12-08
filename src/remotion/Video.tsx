import React from 'react';
import {AbsoluteFill,interpolate,spring,useCurrentFrame,useVideoConfig} from 'remotion';

export type Scene={title:string;subtitle:string;caption:string;visual:string};
export type VideoProps={title:string;scenes:Scene[];accent:string;theme?:'newton'|'sunset'|'flight'};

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

const SunsetArt:React.FC<{index:number;f:number}> = ({index,f})=>{
 const glow=interpolate(f,[0,35,90,149],[.55,1,.9,.65],clamp);
 const sunY=interpolate(f,[0,45,100,149],[390,430,470,500],clamp);
 const blueRay=interpolate(f,[0,25,75,149],[.95,.7,.25,.12],clamp);
 const redRay=interpolate(f,[0,25,75,149],[.15,.45,.95,1],clamp);
 return <svg viewBox="0 0 1080 850" width="100%" height="100%">
  <defs><radialGradient id="sunGlow"><stop offset="0%" stopColor="#FFF7C2"/><stop offset="45%" stopColor="#FFB45E"/><stop offset="100%" stopColor="#F26B4F" stopOpacity="0"/></radialGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7CB7DF"/><stop offset=".55" stopColor="#F5C18C"/><stop offset="1" stopColor="#F26B4F"/></linearGradient></defs>
  <rect width="1080" height="850" fill="url(#sky)" opacity={glow}/>
  <circle cx="540" cy={sunY} r={interpolate(f,[0,60,149],[82,120,145],clamp)} fill="#FFF2B0"/>
  <circle cx="540" cy={sunY} r="260" fill="url(#sunGlow)" opacity=".75"/>
  {index===0||index===1?<g opacity=".9"><path d="M80 260L500 410M1000 210L580 410" stroke="#FFF8D8" strokeWidth="13" strokeLinecap="round"/><path d="M120 340L490 440M960 300L590 440" stroke="#F26B4F" strokeWidth="9" strokeLinecap="round" opacity=".7"/></g>:null}
  {index===2||index===3||index===4?<g><path d="M0 120Q250 40 500 130T1080 120M0 230Q250 150 500 240T1080 230M0 340Q250 260 500 350T1080 340" fill="none" stroke="#FFFFFF" strokeWidth="5" opacity=".38"/><g transform="translate(540 300)"><circle r="112" fill="#D8F1FF" fillOpacity=".35" stroke="#3478C8" strokeWidth="8"/>{Array.from({length:18},(_,i)=><circle key={i} cx={Math.cos(i* Math.PI/9)*75} cy={Math.sin(i*Math.PI/9)*75} r="7" fill="#3478C8"/>)}</g><path d="M160 170L420 270M920 160L660 270" stroke="#3478C8" strokeWidth="13" strokeLinecap="round" opacity={blueRay}/><path d="M180 520L450 390M900 520L630 390" stroke="#F26B4F" strokeWidth="18" strokeLinecap="round" opacity={redRay}/></g>:null}
  {index===5?<g><path d="M120 240L520 400M960 240L560 400" stroke="#3478C8" strokeWidth="15" strokeLinecap="round" opacity=".3"/><path d="M120 570L520 410M960 570L560 410" stroke="#F26B4F" strokeWidth="22" strokeLinecap="round"/><text x="540" y="170" textAnchor="middle" fill="#10243B" fontSize="54" fontWeight="1000">CAHAYA MERAH LEBIH BANYAK LOLOS</text></g>:null}
  {index===6||index===7?<g><path d="M0 650Q250 520 500 650T1080 640V850H0Z" fill="#263D59"/><path d="M0 700Q250 600 520 700T1080 690V850H0Z" fill="#10243B"/><path d="M130 580Q540 420 950 580" fill="none" stroke="#FFF0C2" strokeWidth="10" opacity=".7"/><circle cx="540" cy="500" r="90" fill="#F26B4F"/><path d="M540 390V280M440 420L350 350M640 420L730 350" stroke="#F26B4F" strokeWidth="12" strokeLinecap="round"/></g>:null}
  {index===8?<g><circle cx="540" cy="390" r={interpolate(f,[0,60],[100,300],clamp)} fill="none" stroke="#F26B4F" strokeWidth="18"/><text x="540" y="410" textAnchor="middle" fill="#FFF9F0" fontSize="115" fontWeight="1000">IPA KILAT</text><text x="540" y="520" textAnchor="middle" fill="#FFF0C2" fontSize="42" fontWeight="900">SAINS DI SEKITAR KITA</text></g>:null}
 </svg>;
};
const FlightArt:React.FC<{index:number;f:number}> = ({index,f})=>{
 const ink='#20352F',paper='#F4EBD8',rust='#C85B3C',gold='#E5B85C',sage='#829985',blue='#507C91';
 const move=interpolate(f,[0,149],[0,-240],clamp),dash=-f*6,bob=Math.sin(f/7)*8;
 const plane=(x:number,y:number,s=1)=><g transform={"translate("+x+" "+y+") scale("+s+")"}>
  <path d="M-310 0Q-240-24-150-22L185-15Q270-8 340 20L380 42 335 60Q260 70 175 58L-190 48Q-270 44-310 20Z" fill={paper} stroke={ink} strokeWidth="11"/>
  <path d="M-20 0L90-145 125-140 70 20Z" fill={rust} stroke={ink} strokeWidth="9"/>
  <path d="M-15 45L90 170 125 162 65 48Z" fill={gold} stroke={ink} strokeWidth="9"/>
  <path d="M-230-12L-295-88-270-95-190-20Z" fill={gold} stroke={ink} strokeWidth="8"/>
  <path d="M-210 43L-278 105-285 90-225 28Z" fill={rust} stroke={ink} strokeWidth="8"/>
  <path d="M-170-3Q-20-22 135-2" fill="none" stroke={blue} strokeWidth="5"/>
  {[-130,-90,-50,-10,30,70,110].map((v,i)=><circle key={i} cx={v} cy="10" r="5" fill={ink}/>)}
 </g>;
 return <svg viewBox="0 0 1080 850" width="100%" height="100%">
  <defs><pattern id="flightPaper" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M4 8l5-2m13 21 7-3M30 7l3 1" stroke={ink} strokeWidth="1.5" opacity=".13"/></pattern><linearGradient id="flightBg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#DDE8DE"/><stop offset="1" stopColor={paper}/></linearGradient></defs>
  <rect width="1080" height="850" fill={index===8?ink:'url(#flightBg)'}/><rect width="1080" height="850" fill="url(#flightPaper)"/>
  {(index===0||index===1)&&<g>
   <circle cx="875" cy="170" r="105" fill={gold} opacity=".22"/>
   <g transform={"translate("+move+" 0)"} fill="none" stroke="#FFFDF4" strokeWidth="17" strokeLinecap="round"><path d="M120 180q48-48 96 0q40-38 80 0H120M700 270q48-48 96 0q40-38 80 0H700"/></g>
   <path d="M0 640Q220 560 430 640T850 635T1080 630V850H0Z" fill={sage} opacity=".42"/>
   <g transform={"translate(110 "+(330+bob)+") rotate(-5)"}>{plane(300,0,1.08)}</g>
   {Array.from({length:7},(_,i)=><path key={i} d={"M"+(25+i*30)+" "+(430+i*18)+"h"+(55+i*7)} stroke={rust} strokeWidth="5" strokeLinecap="round" opacity=".55"/>)}
   <rect x="70" y="690" width="940" height="78" rx="20" fill={ink}/><text x="540" y="740" textAnchor="middle" fill={paper} fontSize="34" fontWeight="900">SAYAP MENGUBAH ALIRAN UDARA</text>
  </g>}
  {(index===2||index===3)&&<g>
   <text x="540" y="120" textAnchor="middle" fill={ink} fontSize="46" fontWeight="1000">ALIRAN UDARA DI SEKITAR SAYAP</text>
   {[230,290,350,410,470,530,590].map((y,i)=><path key={i} d={"M-40 "+y+" C180 "+(y-80)+" 300 "+(y+65)+" 520 "+(y-15)+" S850 "+(y-55)+" 1120 "+y} fill="none" stroke={i<3?blue:rust} strokeWidth="8" strokeDasharray="18 17" strokeDashoffset={dash}/>)}
   <path d="M130 430Q350 245 690 375Q830 425 960 455Q760 520 590 510Q330 500 130 430Z" fill={gold} stroke={ink} strokeWidth="13"/>
   <path d="M130 430Q400 320 690 375" fill="none" stroke={paper} strokeWidth="9"/>
   <path d="M540 270V170m-28 34 28-34 28 34" stroke={rust} strokeWidth="17" fill="none" strokeLinecap="round"/><text x="590" y="205" fill={rust} fontSize="35" fontWeight="900">ALIRAN ATAS</text>
   <path d="M540 580V700m-28-34 28 34 28-34" stroke={blue} strokeWidth="17" fill="none" strokeLinecap="round"/><text x="590" y="675" fill={blue} fontSize="35" fontWeight="900">UDARA DIBELOKKAN</text>
  </g>}
  {(index===4||index===5)&&<g>
   <text x="540" y="115" textAnchor="middle" fill={ink} fontSize="47" fontWeight="1000">GAYA ANGKAT PADA SAYAP</text>
   <path d="M130 430Q350 245 690 375Q830 425 960 455Q760 520 590 510Q330 500 130 430Z" fill={gold} stroke={ink} strokeWidth="13"/>
   {[285,585].map((y,i)=><path key={i} d={"M-30 "+y+" C200 "+(y-70)+" 340 "+(y+55)+" 560 "+y+" S860 "+(y-50)+" 1110 "+y} fill="none" stroke={i===0?rust:blue} strokeWidth="9" strokeDasharray="20 15" strokeDashoffset={dash}/>)}
   <path d="M540 390V180m-34 42 34-42 34 42" stroke={rust} strokeWidth="22" fill="none" strokeLinecap="round"/><text x="595" y="220" fill={rust} fontSize="48" fontWeight="1000">LIFT ↑</text>
   <path d="M540 540V730m-34-42 34 42 34-42" stroke={blue} strokeWidth="22" fill="none" strokeLinecap="round"/><text x="595" y="700" fill={blue} fontSize="42" fontWeight="1000">REAKSI UDARA ↓</text>
   <rect x="90" y="760" width="900" height="54" rx="16" fill={ink}/><text x="540" y="797" textAnchor="middle" fill={paper} fontSize="27" fontWeight="900">SAYAP MEMBELOKKAN UDARA KE BAWAH</text>
  </g>}
  {(index===6||index===7)&&<g>
   <text x="540" y="110" textAnchor="middle" fill={ink} fontSize="48" fontWeight="1000">EMPAT GAYA PADA PESAWAT</text>
   <g transform={"translate(540 "+(410+bob)+") rotate(-3)"}>{plane(0,0,.85)}</g>
   <path d="M540 350V155m-30 38 30-38 30 38" stroke={rust} strokeWidth="19" fill="none"/><text x="590" y="185" fill={rust} fontSize="39" fontWeight="1000">LIFT</text>
   <path d="M540 480V685m-30-38 30 38 30-38" stroke={blue} strokeWidth="19" fill="none"/><text x="590" y="675" fill={blue} fontSize="39" fontWeight="1000">WEIGHT</text>
   <path d="M270 410H75m38-30-38 30 38 30" stroke={sage} strokeWidth="19" fill="none"/><text x="90" y="350" fill={sage} fontSize="35" fontWeight="1000">DRAG</text>
   <path d="M810 410H1005m-38-30 38 30-38 30" stroke={rust} strokeWidth="19" fill="none"/><text x="835" y="350" fill={rust} fontSize="35" fontWeight="1000">THRUST</text>
   <rect x="180" y="750" width="720" height="60" rx="18" fill={ink}/><text x="540" y="790" textAnchor="middle" fill={paper} fontSize="28" fontWeight="900">TERBANG STABIL: GAYA SEIMBANG</text>
  </g>}
  {index===8&&<g><circle cx="540" cy="390" r={interpolate(f,[0,60],[100,310],clamp)} fill="none" stroke={gold} strokeWidth="18"/><text x="540" y="410" textAnchor="middle" fill={paper} fontSize="112" fontWeight="1000">IPA KILAT</text><text x="540" y="520" textAnchor="middle" fill={gold} fontSize="42" fontWeight="900">SAINS DI SEKITAR KITA</text></g>}
 </svg>;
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

export const VoxExplainer:React.FC<VideoProps>=({title,scenes,accent=teal,theme='newton'})=>{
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
   {theme==='sunset'?<SunsetArt index={idx} f={local}/>:theme==='flight'?<FlightArt index={idx} f={local}/>:<SceneArt index={idx} f={local}/>}
  </AbsoluteFill>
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
