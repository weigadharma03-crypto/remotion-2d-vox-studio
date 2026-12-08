import React from 'react';
import {AbsoluteFill,interpolate,spring,useCurrentFrame,useVideoConfig} from 'remotion';

export type Scene={title:string;subtitle:string;caption:string;visual:string};
export type VideoProps={title:string;scenes:Scene[];accent:string};

const C={cream:'#F5F0E6',ink:'#10243B',teal:'#25B8AE',orange:'#F26B4F',blue:'#3478C8',muted:'#718096',pale:'#BDE8E4'};
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};

const Car:React.FC<{frame:number;brake?:boolean;belt?:boolean}> = ({frame,brake=false,belt=false})=>{
 const travel=interpolate(frame,[0,18,38,70],[0,75,75,75],clamp);
 const braking=frame>28;
 const bodyShift=braking?interpolate(frame,[28,42,70],[0,26,26],clamp):0;
 const wheel=interpolate(frame,[0,40],[0,360],{extrapolateRight:'clamp'});
 return <svg viewBox="0 0 900 510" width="100%" height="100%">
  <path d="M35 405H865" stroke={C.ink} strokeWidth="12" strokeLinecap="round"/>
  {Array.from({length:7},(_,i)=><path key={i} d={`M${i*145+20} 440h70`} stroke="#B9B2A5" strokeWidth="8" strokeLinecap="round"/>)}
  {!braking&&[0,1,2,3].map(i=><path key={i} d={`M${35+i*48} 245h38`} stroke={C.orange} strokeWidth="9" strokeLinecap="round"/>)}
  <g transform={`translate(${travel} 0)`}>
   <path d="M135 320 190 235Q208 207 260 207H550Q590 207 628 252L710 292 735 365H115Z" fill={C.teal} stroke={C.ink} strokeWidth="13" strokeLinejoin="round"/>
   <path d="M225 238Q245 220 278 220H390V290H185Z M410 220H540Q570 220 594 255L620 290H410Z" fill={C.pale} stroke={C.ink} strokeWidth="9"/>
   <g transform={`rotate(${wheel} 245 365)`}><circle cx="245" cy="365" r="49" fill={C.cream} stroke={C.ink} strokeWidth="13"/><circle cx="245" cy="365" r="18" fill={C.blue}/><path d="M245 318v94M198 365h94" stroke={C.ink} strokeWidth="7"/></g>
   <g transform={`rotate(${wheel} 620 365)`}><circle cx="620" cy="365" r="49" fill={C.cream} stroke={C.ink} strokeWidth="13"/><circle cx="620" cy="365" r="18" fill={C.blue}/><path d="M620 318v94M573 365h94" stroke={C.ink} strokeWidth="7"/></g>
   <g transform={`translate(${bodyShift} 0)`}>
    <circle cx="350" cy="263" r="27" fill="#F2B78D" stroke={C.ink} strokeWidth="8"/>
    <path d="M322 295Q350 276 382 298L402 350H310Z" fill={C.orange} stroke={C.ink} strokeWidth="8"/>
    {belt&&<path d="M326 292L390 350" stroke={C.cream} strokeWidth="12" strokeLinecap="round"/>}
   </g>
  </g>
  {braking&&<g><path d="M770 175l-32 52m80-44-14 58m63-27-5 58" stroke={C.orange} strokeWidth="12" strokeLinecap="round"/><text x="770" y="145" fill={C.orange} fontSize="34" fontWeight="900">REM!</text></g>}
 </svg>;
};

const ForceDiagram:React.FC<{frame:number}> = ({frame})=>{
 const p=spring({frame,fps:30,config:{damping:14}});
 const arrow=interpolate(frame,[0,20],[0,1],clamp);
 return <svg viewBox="0 0 820 470" width="100%" height="100%">
  <path d="M130 365H690" stroke={C.ink} strokeWidth="8" strokeLinecap="round"/>
  <rect x="325" y="205" width="170" height="145" rx="22" fill={C.teal} stroke={C.ink} strokeWidth="10" transform={`translate(0 ${(1-p)*80})`}/>
  <path d={`M410 205V${205-125*arrow}m-24 28 24-28 24 28`} fill="none" stroke={C.orange} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/>
  <path d={`M325 278H${325-145*arrow}m28-24-28 24 28 24`} fill="none" stroke={C.blue} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/>
  <path d={`M495 278H${495+145*arrow}m-28-24 28 24-28 24`} fill="none" stroke={C.blue} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/>
  <text x="410" y="75" textAnchor="middle" fill={C.orange} fontSize="30" fontWeight="900">GAYA SEIMBANG</text>
  <text x="410" y="430" textAnchor="middle" fill={C.ink} fontSize="27" fontWeight="800">RESULTAN GAYA = 0</text>
 </svg>;
};

const StickPerson:React.FC<{frame:number;belt?:boolean}> = ({frame,belt=false})=>{
 const lean=interpolate(frame,[0,18,45],[18,-12,-12],clamp);
 return <svg viewBox="0 0 600 500" width="100%" height="100%">
  <path d="M80 420H520" stroke={C.ink} strokeWidth="10" strokeLinecap="round"/>
  <g transform={`rotate(${lean} 285 240)`}>
   <circle cx="285" cy="112" r="54" fill="#F2B78D" stroke={C.ink} strokeWidth="10"/>
   <path d="M240 100q45-72 90 0" fill={C.ink}/>
   <path d="M285 168V310M285 205 205 270M285 205 370 265M285 310 225 405M285 310 360 405" fill="none" stroke={C.blue} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"/>
   {belt&&<path d="M245 185L330 305" stroke={C.orange} strokeWidth="18" strokeLinecap="round"/>}
  </g>
  <path d="M365 165h115m-30-28 30 28-30 28" fill="none" stroke={C.orange} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
  <text x="415" y="115" textAnchor="middle" fill={C.orange} fontSize="25" fontWeight="900">INERSIA</text>
 </svg>;
};

const Visual:React.FC<{scene:Scene;index:number}> = ({scene,index})=>{
 const f=useCurrentFrame();
 const pop=spring({frame:f,fps:30,config:{damping:12,stiffness:100}});
 if(index===0||index===1) return <Car frame={f} brake={index===1}/>;
 if(index===2) return <div style={{width:'88%',background:C.ink,borderRadius:34,padding:30,textAlign:'center',color:C.cream,boxShadow:'0 16px 0 #D6CCBB',transform:`scale(${pop})`}}>
  <div style={{fontSize:25,fontWeight:900,letterSpacing:5,color:C.orange}}>KONSEP KUNCI</div><div style={{fontSize:76,fontWeight:1000,margin:'18px 0'}}>INERSIA</div><div style={{fontSize:26,fontWeight:700}}>Benda cenderung mempertahankan keadaan geraknya</div>
 </div>;
 if(index===3) return <ForceDiagram frame={f}/>;
 if(index===4) return <StickPerson frame={f}/>;
 if(index===5) return <div style={{width:'90%',textAlign:'center',background:C.cream,borderRadius:32,padding:30,boxShadow:'0 18px 0 #D6CCBB',transform:`scale(${interpolate(f,[0,15],[.72,1],clamp)})`}}>
  <div style={{fontSize:29,fontWeight:900,letterSpacing:3,color:C.muted}}>HUKUM I NEWTON</div><div style={{fontSize:100,fontWeight:1000,color:C.blue,textShadow:'5px 5px 0 #BDE8E4',margin:'15px 0'}}>ΣF = 0</div><div style={{fontSize:58,fontWeight:1000,color:C.orange}}>a = 0</div><div style={{fontSize:24,fontWeight:800,color:C.ink,marginTop:16}}>KECEPATAN TETAP</div>
 </div>;
 if(index===6||index===7) return <div style={{width:'100%',textAlign:'center'}}><div style={{height:400}}><Car frame={f} brake belt/></div><div style={{display:'inline-block',background:C.orange,color:C.cream,padding:'18px 24px',borderRadius:18,fontSize:32,fontWeight:1000,transform:`scale(${pop})`}}>PAKAI SABUK PENGAMAN!</div></div>;
 return <div style={{textAlign:'center',color:C.cream,transform:`scale(${1+Math.sin(f/8)*.04})`}}><div style={{fontSize:145,color:'#F6B942'}}>✦</div><div style={{fontSize:58,fontWeight:1000,letterSpacing:5}}>IPA KILAT</div><div style={{fontSize:28,color:'#B8C5D9',marginTop:16}}>FISIKA ADA DI SEKITAR KITA</div></div>;
};

export const VoxExplainer:React.FC<VideoProps>=({title,scenes,accent=C.teal})=>{
 const frame=useCurrentFrame();const {fps,durationInFrames}=useVideoConfig();
 const fallback:Scene={title:'HUKUM I NEWTON',subtitle:'Kenali sifat inersia',caption:'Benda mempertahankan keadaan geraknya jika resultan gaya nol.',visual:'INERSIA'};
 const list=scenes.length?scenes:[fallback];
 const segment=durationInFrames/list.length;
 const idx=Math.min(list.length-1,Math.floor(frame/segment));
 const local=frame-idx*segment;
 const scene=list[idx];
 const enter=spring({frame:local,fps,config:{damping:15,stiffness:95}});
 const fade=interpolate(local,[0,6,segment-6,segment],[0,1,1,0],clamp);
 const zoom=interpolate(local,[0,14,segment*.65,segment],[1.13,1,1.055,1.02],clamp);
 const progress=frame/durationInFrames*100;
 const underline=interpolate(local,[4,20],[0,100],clamp);
 const wipeX=interpolate(local,[0,12,20],[0,115,125],clamp);
 const captionY=interpolate(local,[0,12],[36,0],clamp);
 const accentColor=accent||C.teal;
 return <AbsoluteFill style={{background:C.cream,color:C.ink,fontFamily:'Arial,sans-serif',padding:58,justifyContent:'space-between',overflow:'hidden'}}>
  <div style={{position:'absolute',top:-110,right:-100,width:330,height:330,borderRadius:'50%',background:C.teal,opacity:.12,transform:`scale(${1+Math.sin(frame/14)*.06})`}}/>
  <div style={{position:'absolute',bottom:230,left:-120,width:270,height:270,borderRadius:'50%',background:C.orange,opacity:.09}}/>
  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',position:'relative',zIndex:1}}>
   <div style={{fontSize:28,fontWeight:1000,letterSpacing:4,color:C.teal}}>IPA KILAT</div><div style={{fontSize:20,fontWeight:900,color:C.muted}}>FISIKA SMA • 01</div>
  </div>
  <div style={{height:10,background:'#D8D2C6',borderRadius:10,overflow:'hidden',position:'relative',zIndex:1}}><div style={{height:'100%',width:progress+'%',background:C.orange,borderRadius:10}}/></div>
  <div style={{textAlign:'center',opacity:fade,transform:`translateY(${(1-enter)*26}px) scale(${interpolate(local,[0,14],[.92,1],clamp)})`,position:'relative',zIndex:1}}>
   <div style={{fontSize:22,color:C.orange,fontWeight:1000,letterSpacing:4,marginBottom:17}}>TRIK FISIKA SMA</div>
   <div style={{fontSize:62,fontWeight:1000,lineHeight:1.02,letterSpacing:-2}}>{scene.title||title}</div>
   <div style={{height:8,width:underline+'%',maxWidth:440,background:C.orange,borderRadius:10,margin:'13px auto 0'}}/>
   <div style={{fontSize:30,color:'#526174',fontWeight:750,marginTop:19,lineHeight:1.2}}>{scene.subtitle}</div>
  </div>
  <div style={{height:590,display:'flex',alignItems:'center',justifyContent:'center',opacity:fade,transform:`scale(${zoom}) translateY(${Math.sin(local/8)*4}px)`,position:'relative',zIndex:1}}>
   <Visual scene={scene} index={idx}/>
  </div>
  <div style={{background:C.ink,color:C.cream,borderRadius:24,padding:'27px 30px',fontSize:27,fontWeight:700,lineHeight:1.25,opacity:fade,boxShadow:'0 10px 0 #C8C0B1',transform:`translateY(${captionY}px)`,position:'relative',zIndex:1}}>
   <div style={{position:'absolute',left:0,top:0,bottom:0,width:9,background:C.orange,borderRadius:'24px 0 0 24px'}}/>{scene.caption}
  </div>
  <div style={{display:'flex',justifyContent:'space-between',fontSize:17,color:C.muted,fontWeight:900,letterSpacing:1,position:'relative',zIndex:1}}><span>{title.toUpperCase()}</span><span>{String(idx+1).padStart(2,'0')} / {String(list.length).padStart(2,'0')}</span></div>
  <div style={{position:'absolute',inset:0,pointerEvents:'none',zIndex:5,clipPath:`polygon(0 0, ${wipeX}% 0, ${wipeX-16}% 100%, 0 100%)`,background:accentColor,opacity:.9}}/>
 </AbsoluteFill>;
};
