import React from 'react';
import {AbsoluteFill,interpolate,spring,useCurrentFrame,useVideoConfig} from 'remotion';
export type Scene={title:string;subtitle:string;caption:string;visual:string};
export type VideoProps={title:string;scenes:Scene[];accent:string};
const cream='#F5F0E6', ink='#10243B', teal='#25B8AE', orange='#F26B4F', blue='#3478C8';

const CarScene:React.FC<{mode:number;frame:number}> = ({mode,frame}) => {
 const move=interpolate(frame,[0,18,45,75,120,149],[0,65,65,65,65,65],{extrapolateRight:'clamp'});
 const stopped=frame>42;
 const shake=stopped?Math.sin(frame*1.8)*2:0;
 return <svg viewBox="0 0 900 500" width="100%" height="100%">
  <path d="M40 390 H860" stroke={ink} strokeWidth="12" strokeLinecap="round"/>
  {Array.from({length:8},(_,i)=><path key={i} d={`M${i*130+25} 425 h65`} stroke="#A8B2BD" strokeWidth="8" strokeLinecap="round"/>)}
  {!stopped&&[0,1,2,3].map(i=><path key={i} d={`M${80+i*65} 230 h75`} stroke={orange} strokeWidth="9" strokeLinecap="round" opacity=".7"/>)}
  <g transform={`translate(${move+shake} 0)`}>
   <path d="M150 305 L195 235 Q215 205 270 205 H545 Q590 205 625 250 L690 280 L720 350 H130 Z" fill={teal} stroke={ink} strokeWidth="13" strokeLinejoin="round"/>
   <path d="M230 235 Q245 220 278 220 H390 V290 H190 Z M410 220 H540 Q570 220 590 255 L610 290 H410 Z" fill="#BDE8E4" stroke={ink} strokeWidth="9"/>
   <circle cx="245" cy="350" r="48" fill={cream} stroke={ink} strokeWidth="13"/><circle cx="245" cy="350" r="19" fill={blue}/>
   <circle cx="610" cy="350" r="48" fill={cream} stroke={ink} strokeWidth="13"/><circle cx="610" cy="350" r="19" fill={blue}/>
   <circle cx="365" cy="265" r="27" fill="#F2B78D" stroke={ink} strokeWidth="8"/>
   <path d="M338 294 Q360 276 391 297 L407 340 H327 Z" fill={orange} stroke={ink} strokeWidth="8"/>
   {mode===2&&<path d="M337 292 L404 352" stroke={orange} strokeWidth="13" strokeLinecap="round"/>}
  </g>
  {stopped&&mode<6&&<g><path d="M755 170 l-35 55 M810 185 l-15 60 M855 215 l-5 55" stroke={orange} strokeWidth="13" strokeLinecap="round"/><text x="780" y="135" fontSize="35" fontWeight="900" fill={orange}>REM!</text></g>}
  {mode===0&&<path d="M120 140 H330" stroke={orange} strokeWidth="13" strokeLinecap="round"/>}
 </svg>;
};

const MotionVisual:React.FC<{scene:Scene;index:number}> = ({scene,index}) => {
 const f=useCurrentFrame();const p=spring({frame:f,fps:30,config:{damping:13,stiffness:80}});
 if(index===0||index===1||index===4||index===6) return <CarScene mode={index} frame={f}/>;
 if(index===2||index===3) return <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:28,width:'100%'}}>
  <div style={{fontSize:92,transform:`translateX(${interpolate(f,[0,30],[100,0])}px) rotate(${interpolate(f,[0,30],[-18,0])}deg)`}}>🚗</div>
  <div style={{fontSize:80,color:orange,fontWeight:1000,transform:`scale(${interpolate(f,[0,18],[0.2,1],{extrapolateRight:'clamp'})})`}}>→</div>
  <div style={{background:cream,color:ink,borderRadius:30,padding:'34px 28px',fontSize:34,fontWeight:950,textAlign:'center',boxShadow:'0 18px 0 #D6CCBB',transform:`scale(${p}) rotate(${interpolate(f,[0,22],[5,0],{extrapolateRight:'clamp'})}deg)`}}>INERSIA<br/><span style={{fontSize:23,fontWeight:700}}>KECENDERUNGAN MEMPERTAHANKAN GERAK</span></div>
 </div>;
 if(index===5) return <div style={{background:cream,borderRadius:32,padding:35,width:'90%',color:ink,textAlign:'center',boxShadow:'0 20px 0 #D8D0C1',transform:`scale(${interpolate(f,[0,16],[.78,1],{extrapolateRight:'clamp'})})`}}>
  <div style={{fontSize:32,fontWeight:900,letterSpacing:3}}>HUKUM I NEWTON</div>
  <div style={{fontSize:100,fontWeight:1000,color:blue,margin:'25px 0',textShadow:'5px 5px 0 #BDE8E4'}}>ΣF = 0</div>
  <div style={{fontSize:54,fontWeight:950}}>a = 0</div>
  <div style={{fontSize:25,fontWeight:700,marginTop:18}}>RESULTAN GAYA NOL → PERCEPATAN NOL</div>
 </div>;
 if(index===7) return <div style={{textAlign:'center',width:'100%',transform:`translateY(${interpolate(f,[0,18],[70,0],{extrapolateRight:'clamp'})}px)`}}>
  <div style={{fontSize:170,transform:`rotate(${interpolate(f,[0,15],[-12,0],{extrapolateRight:'clamp'})}deg)`}}>🧑🏻‍🦱</div><div style={{height:18,width:260,background:orange,borderRadius:20,margin:'-15px auto 20px',transform:'rotate(-35deg)'}}/>
  <div style={{fontSize:35,fontWeight:950,color:cream,letterSpacing:2,background:orange,padding:'15px 18px',borderRadius:16,display:'inline-block'}}>PAKAI SABUK PENGAMAN!</div>
 </div>;
 return <div style={{textAlign:'center',color:cream}}>
  <div style={{fontSize:140,color:'#F6B942',transform:`scale(${1+Math.sin(f/7)*.08})`}}>⚡</div><div style={{fontSize:54,fontWeight:1000,letterSpacing:5}}>IPA KILAT</div><div style={{fontSize:27,color:'#B8C5D9',marginTop:15}}>FISIKA ADA DI SEKITAR KITA</div>
 </div>;
};

export const VoxExplainer:React.FC<VideoProps>=({title,scenes,accent=teal})=>{
 const frame=useCurrentFrame();const {fps,durationInFrames}=useVideoConfig();
 const list=scenes.length?scenes:[{title:'HUKUM I NEWTON',subtitle:'Kenali sifat inersia',caption:'Benda mempertahankan keadaan geraknya jika resultan gaya nol.',visual:'INERSIA'}];
 const per=Math.max(1,Math.floor(durationInFrames/list.length));const idx=Math.min(list.length-1,Math.floor(frame/per));const scene=list[idx];const local=frame-idx*per;
 const intro=spring({frame:local,fps,config:{damping:13,stiffness:100}});
 const fade=interpolate(local,[0,7,per-7,per],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const progress=frame/durationInFrames*100;
 const zoom=interpolate(local,[0,12,Math.round(per*.55),per],[1.12,1,1.08,1.02],{extrapolateRight:'clamp'});
 const wipe=interpolate(local,[0,10,18],[100,35,0],{extrapolateRight:'clamp'});
 const underline=interpolate(local,[5,20],[0,100],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const pulse=1+Math.sin(frame/9)*.035;
 return <AbsoluteFill style={{background:cream,color:ink,fontFamily:'Arial,sans-serif',padding:58,justifyContent:'space-between',overflow:'hidden'}}>
  <div style={{position:'absolute',top:-100,right:-95,width:310,height:310,borderRadius:'50%',background:teal,opacity:.12,transform:`scale(${pulse})`}}/>
  <div style={{position:'absolute',bottom:230,left:-110,width:260,height:260,borderRadius:'50%',background:orange,opacity:.10,transform:`scale(${1.1-pulse/10})`}}/>
  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',position:'relative'}}><div style={{fontSize:28,fontWeight:1000,letterSpacing:4,color:teal}}>IPA KILAT</div><div style={{fontSize:20,fontWeight:800,color:'#718096'}}>FISIKA SMA • 01</div></div>
  <div style={{height:10,background:'#D8D2C6',borderRadius:10,overflow:'hidden',position:'relative'}}><div style={{height:'100%',width:progress+'%',background:orange,borderRadius:10}}/></div>
  <div style={{textAlign:'center',opacity:fade,transform:`translateY(${(1-intro)*32}px) scale(${interpolate(local,[0,15],[.9,1],{extrapolateRight:'clamp'})})`,position:'relative'}}>
   <div style={{fontSize:23,color:orange,fontWeight:900,letterSpacing:4,marginBottom:20}}>TRIK FISIKA SMA</div>
   <div style={{fontSize:64,fontWeight:1000,lineHeight:1.02,letterSpacing:-2}}>{scene.title||title}</div>
   <div style={{height:8,width:underline+'%',maxWidth:440,background:orange,borderRadius:10,margin:'13px auto 0'}}/>
   <div style={{fontSize:31,color:'#526174',fontWeight:700,marginTop:22,lineHeight:1.2}}>{scene.subtitle}</div>
  </div>
  <div style={{height:600,display:'flex',alignItems:'center',justifyContent:'center',opacity:fade,transform:`scale(${zoom}) translateY(${Math.sin(local/8)*5}px)`,position:'relative'}}><MotionVisual scene={scene} index={idx}/></div>
  <div style={{background:ink,color:cream,borderRadius:25,padding:'28px 30px',fontSize:28,fontWeight:650,lineHeight:1.25,opacity:fade,boxShadow:'0 10px 0 #C8C0B1',transform:`translateY(${interpolate(local,[0,12],[45,0],{extrapolateRight:'clamp'})}px)`,position:'relative'}}>
   <div style={{position:'absolute',left:0,top:0,bottom:0,width:8,background:orange,borderRadius:'25px 0 0 25px'}}/>{scene.caption}
  </div>
  <div style={{display:'flex',justifyContent:'space-between',fontSize:18,color:'#718096',fontWeight:800,letterSpacing:1,position:'relative'}}><span>{title.toUpperCase()}</span><span>{String(idx+1).padStart(2,'0')} / {String(list.length).padStart(2,'0')}</span></div>
  <div style={{position:'absolute',inset:0,width:wipe+'%',right:0,left:'auto',background:accent||teal,opacity:.92,pointerEvents:'none'}}/>
 </AbsoluteFill>;
};
