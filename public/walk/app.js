(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const S=window.SYD,still=matchMedia('(prefers-reduced-motion:reduce)'),root=document.documentElement;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const i16=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Int16Array(u.buffer)};

/* ---------- the walk: a real route on real footpaths, then the lead becomes the mark ---------- */
const route=S.route,cum=[0];for(let i=1;i<route.length;i++)cum.push(cum[i-1]+Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]));
const total=cum.at(-1),K=total/S.marks.at(-1),marks=S.marks.map(m=>m*K);
const at=(P,C,d)=>{d=clamp(d,0,C.at(-1));let a=0,b=C.length-1;while(b-a>1){const m=(a+b)>>1;if(C[m]<=d)a=m;else b=m}const t=(d-C[a])/((C[b]-C[a])||1);return[mix(P[a][0],P[b][0],t),mix(P[a][1],P[b][1],t)]};
// Use the logo's native coordinates, with the route endpoint as the start of the lead.
const E=route.at(-1),U=27/1.982,logoC=[E[0]+(62.434-62)*U,E[1]+(120-52.1685)*U];
const finish=$('#finish'),stroke=$('path',finish);
const leadPts=route,leadD=cum;
/* ---------- camera ---------- */
let W=1,H=1,dpr=1,phone=false;
const cam={x:0,y:0,s:.1,p:0,b:0,ox:0,oy:0};
// s = pixels per metre, p = tilt, b = bearing, ox/oy = where the focus sits on screen (-1..1)
const views=()=>phone?[
 {s:H/9200,p:.25,b:0,ox:0,oy:.02,h:H*.17,look:[-250,-650]},
 {s:.62,p:.95,b:.25,ox:.1,oy:.2,h:H*.2},
 {s:Math.min(.31,W/1260),p:.3,b:0,ox:-.02,oy:.28,h:74,look:'hub'},
 {s:.8,p:.95,b:-.3,ox:.1,oy:.38,h:H*.14},
 {s:.8,p:.85,b:.3,ox:-.48,oy:.3,h:Math.min(H*.15,W*.27)},
 {s:.7,p:.9,b:-.2,ox:0,oy:.45,h:H*.17},
 {s:Math.min(W/2100,H*.4/1650),p:0,b:0,ox:0,oy:.36,h:H*.11,look:logoC}]:[
 {s:H/8200,p:.3,b:0,ox:.18,oy:-.12,h:H*.26,look:[-500,500]},
 {s:1.05,p:1,b:.3,ox:.42,oy:-.3,h:H*.34},
 {s:Math.min(.68,H/1500,(W-620)/1050),p:.5,b:0,ox:Math.max(.38,540/W),oy:-.12,h:W<1200?74:100,look:'hub'},
 {s:1.1,p:1,b:-.35,ox:-.57,oy:-.80,h:H*.16},
 {s:1,p:.85,b:.35,ox:.28,oy:-.25,h:Math.min(H*.27,W*.16)},
 {s:.95,p:1,b:-.2,ox:-.44,oy:-.32,h:H*.33},
 {s:Math.min(Math.min(W*.42,W-590)/1750,H*.62/1500),p:0,b:0,ox:Math.max(.4,540/W),oy:.04,h:H*.17,look:logoC}];
let V=[];
const stops=$$('.stop'),dogEl=$('#dog'),cv=$('#map');let tops=[];
// on a phone the map gets the band between the header and the panel, whatever the panel's height
function fit(){const topOf=(i,q)=>{let y=0;for(let n=$(q,stops[i]);n&&!n.classList.contains('pane');n=n.offsetParent)y+=n.offsetTop;return y};
 V.forEach((v,i)=>{const B=topOf(i,i===3?'.prints':'.sign'),y=t=>1-2*t/H;
  if(i===0){const f=B-24;v.oy=y(f+(route[0][1]-v.look[1])*v.s*Math.cos(v.p));v.h=Math.min(v.h,f-$('h1').offsetTop-$('h1').offsetHeight-14)}
  else if(i===2){v.s=Math.max(.08,Math.min(W/1300,(B-132)/960));v.oy=y((B+110)/2);v.h=Math.min(W<360?36:40,315*v.s);v.bottom=B}
  else if(i===6){v.bottom=B;fitEnd(v,0)}
  else{v.oy=y(B-(i===3?16:i===4?62:i===5?22:44));v.h=Math.min(v.h,B-(i===3?90:i===5?102:150))}if(v.h<30)v.h=0})}
// Fit the mark above the form as the footer comes into view.
function fitEnd(v,footer){
 const room=v.bottom-footer;
 v.s=Math.max(.02,Math.min(W/2100,(room-95)/1700));
 v.oy=1-(room+62)/H;
 v.h=Math.max(32,1650*v.s*.22)
}
// Budget the title by its rendered lines. A longer title can trade size for space.
function fitTitles(){
 const limits=phone?[.27,.29,.052,.115,.22,.105,W<360?.15:.25]:[.29,.45,.15,.38,.39,.18,.38];
 stops.forEach((stop,k)=>{
  const heading=$('h1,h2',stop);
  heading.style.fontSize='';
  let px=parseFloat(getComputedStyle(heading).fontSize);
  const maxHeight=limits[k]*H;
  const maxWidth=k?heading.clientWidth:W-2*heading.offsetLeft;
  for(let j=0;j<25&&(heading.offsetHeight>maxHeight+1||heading.scrollWidth>maxWidth+1);j++){
   px*=.95;
   heading.style.fontSize=px+'px'
  }
 })
}
// Measure Trellis off screen so changing the live card never moves the map.
function reserveCard(){
 const ask=$('.ask');
 ask.style.minHeight='';
 if(!phone)return;
 const sample=ask.cloneNode(true),p=PINS[2];
 sample.classList.add('long-card');
 sample.style.cssText='position:absolute;visibility:hidden;width:'+ask.offsetWidth+'px';
 sample.setAttribute('aria-hidden','true');
 $('#c-name',sample).textContent=p.n;
 $('#c-kind',sample).textContent=p.k;
 $('#c-status',sample).textContent=p.s;
 $('#c-text',sample).textContent=p.t;
 for(const el of $$('#place-photo,#checked,#notice',sample))el.hidden=false;
 ask.after(sample);
 ask.style.minHeight=Math.ceil(sample.getBoundingClientRect().height)+'px';
 sample.remove()
}
function size(){W=innerWidth;H=innerHeight;phone=matchMedia('(max-width:760px),(max-width:1000px) and (orientation:portrait)').matches;dpr=Math.min(devicePixelRatio||1,2);const h=cv.clientHeight||H;if(cv.width!==W*dpr||cv.height!==h*dpr){cv.width=W*dpr;cv.height=h*dpr;lastStill=""}cv.dataset.h=h;V=views();fitTitles();reserveCard();if(phone)fit();measureMap();tops=stops.map(s=>{const r=s.getBoundingClientRect();return[r.top+scrollY,r.top+scrollY+s.offsetHeight-H]});dirty=true}
// Fade map detail across the whole scene, towards the edge carrying the type.
// The canvas sits directly on brand blue. The same mask also covers the 2D fallback.
let framing=[];
function measureMap(){
 framing=stops.map((stop,k)=>{
  const copy=$('.sign',stop), edge=copy.offsetLeft+copy.offsetWidth;
  const fromRight=k===5;
  return phone ? [copy.offsetTop-8,Math.min(125,copy.offsetTop*.23)]
   : [(fromRight?W-copy.offsetLeft:edge)+12,W*.18]
 })
}
function frameMap(k,release,footer){
 const top=k===0?$('h1').offsetTop+$('h1').offsetHeight+(phone?15:H*.085):69;
 const clear=`rgba(0,0,0,${mix(.035,1,release)})`;
 const masks=[`linear-gradient(to bottom,${clear} ${top}px,black ${top+(k===0?H*.13:60)}px)`];
 if(k>=0){
  const [edge,span]=framing[k];
  const direction=phone?'top':k===5?'left':'right';
  const start=phone?cv.clientHeight-edge+footer:edge;
  masks.push(`linear-gradient(to ${direction},${clear} ${start}px,black ${start+span}px)`)
 }
 cv.style.maskImage=masks.join(',');
 cv.style.maskComposite='intersect'
}
const D=()=>H*1.5;
function project(x,y){const cx=(x-cam.x)*cam.s,cy=(y-cam.y)*cam.s,c=Math.cos(cam.b),s=Math.sin(cam.b),px=cx*c-cy*s,py=cx*s+cy*c,w=1+py*Math.sin(cam.p)/D();return{x:W/2*(1+cam.ox)+px/w,y:H/2*(1-cam.oy)-py*Math.cos(cam.p)/w,w}}
/* ---------- WebGL map ---------- */
const gl=cv.getContext('webgl2',{antialias:true,alpha:false});let G=null;
if(gl)try{G=setup()}catch(e){console.warn('map fallback',e.message)}
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}}
function setup(){
 const common=`uniform vec4 uC;uniform vec4 uO;uniform vec2 uR;uniform float uD;
 vec3 pr(vec2 m){vec2 q=(m-uC.xy)*uC.z;float c=cos(uO.x),s=sin(uO.x);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);return vec3(q.x,q.y*cos(uC.w),1.+q.y*sin(uC.w)/uD);}
 vec2 sc(vec3 a){return a.xy/a.z+uO.yz*uR*.5;}`;
 const poly=prog(common+`layout(location=0)in vec2 a;out float w;void main(){vec3 q=pr(a);w=q.z;gl_Position=vec4((q.xy+uO.yz*uR*.5*q.z)/(uR*.5),0.,q.z);}`,`in float w;uniform vec4 uK,uQ;uniform vec3 uF;out vec4 o;void main(){vec3 k=mix(uK.rgb,min(uK.rgb,vec3(.16,.33,.36)),uQ.x*smoothstep(.56,.66,gl_FragCoord.y/uQ.y));o=vec4(mix(k,uF,smoothstep(1.5,3.2,w)),1.);}`);
 const line=prog(common+`layout(location=0)in vec2 c;layout(location=1)in vec2 a;layout(location=2)in vec2 b;layout(location=3)in vec4 e;
 uniform float uS,uMin,uWid,uLead;uniform vec4 uG;uniform vec3 uRing;out vec2 q;out float len,hw,near,far;
 void main(){vec2 A=a*uS,B=b*uS;float wd=uWid;if(uLead>=0.){B=mix(A,B,clamp((uLead-e.x)/max(e.y-e.x,.01),0.,1.));wd=e.z;}
 vec3 pa=pr(A),pb=pr(B);if(pa.z<.12||pb.z<.12||(uLead>=0.&&e.x>=uLead)){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec2 mid=(A+B)*.5;float d=distance(mid,uG.xy),r=distance(mid,uRing.xy);near=(1.-smoothstep(uG.z*.25,uG.z,d))+exp(-pow((r-uRing.z)/260.,2.))*step(1.,uRing.z);if(d>uG.w){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec2 s=sc(pa),t=sc(pb),dir=t-s;len=length(dir);dir=len>.001?dir/len:vec2(1,0);vec2 n=vec2(-dir.y,dir.x);
 float w=mix(pa.z,pb.z,c.x);far=smoothstep(1.4,3.,w);hw=max(uMin,wd*uC.z/w*(uLead>=0.?1.:(1.+near*.5)))*.5;float R=hw+1.;q=vec2(mix(-R,len+R,c.x),c.y*R);vec2 p=s+dir*q.x+n*q.y;gl_Position=vec4(p/(uR*.5),0.,1.);}`,
 `in vec2 q;in float len,hw,near,far;uniform vec4 uK,uQ;uniform vec3 uHi;out vec4 o;void main(){float d=length(vec2(q.x-clamp(q.x,0.,len),q.y));float a=clamp(hw+.5-d,0.,1.);float n=clamp(near,0.,1.);o=vec4(mix(uK.rgb,uHi,n),a*mix(uK.a,1.,n)*(1.-far)*(1.-.62*uQ.x*smoothstep(.56,.66,gl_FragCoord.y/uQ.y)));}`);
 const tex=prog(common+`layout(location=0)in vec4 a;out vec2 t;void main(){t=a.zw;vec3 q=pr(a.xy);gl_Position=vec4((q.xy+uO.yz*uR*.5*q.z)/(uR*.5),0.,q.z);}`,`in vec2 t;uniform sampler2D uT;uniform float uA;out vec4 o;void main(){o=texture(uT,t)*uA;}`);
 const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
 const polyV=s=>{const d=i16(s),v=gl.createVertexArray();gl.bindVertexArray(v);buf(d);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.SHORT,false,0,0);return{v,n:d.length/2}};
 const quad=new Float32Array([0,-1,1,-1,0,1,1,1]);
 const water=polyV(S.water),parks=polyV(S.parks);
 const seg=i16(S.seg),lv=gl.createVertexArray();gl.bindVertexArray(lv);buf(quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);buf(seg);for(const i of[1,2]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.SHORT,false,8,(i-1)*4);gl.vertexAttribDivisor(i,1)}
 const lead=[];for(let i=1;i<leadPts.length;i++)lead.push(...leadPts[i-1],...leadPts[i],leadD[i-1],leadD[i],8,0);
 const dv=gl.createVertexArray();gl.bindVertexArray(dv);buf(quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);buf(new Float32Array(lead));for(const[i,n,o]of[[1,2,0],[2,2,8],[3,4,16]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,o);gl.vertexAttribDivisor(i,1)}
 return{poly,line,tex,water,parks,lv,ln:seg.length/4,dv,dn:lead.length/8,buf,decals:[]}}
// words painted on the ground, like the stencils on a real footpath
function decal(text,d,wide,bearing,off=[0,0],phoneOnly,from=0){if(!G)return;const c=document.createElement('canvas'),x=c.getContext('2d');c.width=2048;c.height=512;text=text.toUpperCase();x.font='900 400px "DM Sans"';const k=Math.min(1,1980/x.measureText(text).width);x.font=`900 ${400*k}px "DM Sans"`;x.fillStyle='#FEE08A';x.textAlign='center';x.textBaseline='middle';x.fillText(text,1024,256);
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 const p=at(route,cum,d),o=[];const w=wide/2,h=wide/8,cc=Math.cos(-bearing),s=Math.sin(-bearing);for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const X=i*w+off[0],Y=j*h+off[1];o.push(p[0]+X*cc-Y*s,p[1]+X*s+Y*cc,(i+1)/2,(1-j)/2)}
 const v=gl.createVertexArray();gl.bindVertexArray(v);G.buf(new Float32Array(o));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);G.decals.push({v,t,phoneOnly,from})}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),BLUE=hex('#3A39FF');
let ring=[0,0,0],reveal=still.matches?1e6:0,leadTo=0,dogM=[0,0],glow=400,inkA=1,title=1,leg=0;
// When WebGL is unavailable, paint a still for the current camera from
// the same geometry. Keep the last still during travel between stops.
const flat=G?null:cv.getContext('2d');
const layers=flat?[i16(S.water),i16(S.parks),i16(S.seg)]:[];
let lastStill='';
function paintStill(){
 if(!flat||cur<0)return;
 const key=[cur,cam.x,cam.y,cam.s,cam.oy,W,H].join(',');
 if(lastStill===key)return;
 lastStill=key;
 flat.setTransform(dpr,0,0,dpr,0,0);flat.fillStyle='#3A39FF';flat.fillRect(0,0,W,H);
 const visible=q=>q.w>.12&&q.x>=-100&&q.y>=-100&&q.x<=W+100&&q.y<=H+100;
 layers.forEach((points,k)=>{
  flat.beginPath();
  const stride=k===2?4:6,scale=k===2?.25:1;
  for(let j=0;j<points.length;j+=stride){
   const a=project(points[j]*scale,points[j+1]*scale);
   const b=project(points[j+2]*scale,points[j+3]*scale);
   if(k===2){
    if(a.w>.12&&b.w>.12&&(visible(a)||visible(b))){flat.moveTo(a.x,a.y);flat.lineTo(b.x,b.y)}
   }else{
    const c=project(points[j+4],points[j+5]);
    if(a.w>.12&&b.w>.12&&c.w>.12){flat.moveTo(a.x,a.y);flat.lineTo(b.x,b.y);flat.lineTo(c.x,c.y);flat.closePath()}
   }
  }
  if(k===2){flat.strokeStyle='#B9B8FFaa';flat.lineWidth=Math.max(.8,cam.s*3);flat.stroke()}
  else{flat.fillStyle=k?'#BBCF63':'#0D0A66';flat.fill()}
 });
 flat.strokeStyle='white';flat.lineWidth=5;flat.beginPath();
 let pen=false;
 for(let j=0;j<route.length&&cum[j]<=leadTo;j++){
  const q=project(...route[j]);if(!visible(q)){pen=false;continue}
  if(pen)flat.lineTo(q.x,q.y);else flat.moveTo(q.x,q.y);pen=true
 }
 flat.stroke()
}
function draw(){if(!G)return paintStill();const h=+cv.dataset.h;gl.viewport(0,(h-H)*dpr,W*dpr,H*dpr);gl.disable(gl.SCISSOR_TEST);gl.clearColor(...BLUE,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 const bindProgram=o=>{gl.useProgram(o.p);gl.uniform4f(o.u.uC,cam.x,cam.y,cam.s*dpr,cam.p);gl.uniform4f(o.u.uO,cam.b,cam.ox,cam.oy,0);gl.uniform2f(o.u.uR,W*dpr,H*dpr);gl.uniform1f(o.u.uD,D()*dpr);if(o.u.uQ)gl.uniform4f(o.u.uQ,o.lead?0:title,H*dpr,0,0);return o.u};
 let u=bindProgram(G.poly);gl.uniform3f(u.uF,...BLUE);for(const[o,c]of[[G.water,'#0D0A66'],[G.parks,'#BBCF63']]){gl.uniform4f(u.uK,...hex(c),1);gl.bindVertexArray(o.v);gl.drawArrays(gl.TRIANGLES,0,o.n)}
 u=bindProgram(G.line);gl.uniform1f(u.uS,.25);gl.uniform1f(u.uMin,(cam.s<.2?.8:1.1)*dpr);gl.uniform1f(u.uWid,3.2);gl.uniform1f(u.uLead,-1);gl.uniform4f(u.uG,...dogM,glow,reveal);gl.uniform3f(u.uRing,...ring);gl.uniform4f(u.uK,...hex('#B9B8FF'),cam.s<.2?.62:.75);gl.uniform3f(u.uHi,1,1,1);gl.bindVertexArray(G.lv);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,G.ln);
 u=bindProgram(G.tex);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(u.uA,inkA);if(cam.s>.3&&inkA>0.)for(const d of G.decals){if(d.from>leg)continue;if(d.phoneOnly!==undefined&&d.phoneOnly!==phone)continue;gl.bindTexture(gl.TEXTURE_2D,d.t);gl.bindVertexArray(d.v);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);u=bindProgram(G.line);gl.uniform1f(u.uS,1);gl.uniform1f(u.uMin,5*dpr);gl.uniform1f(u.uLead,leadTo);gl.uniform4f(u.uG,0,0,1,1e9);gl.uniform3f(u.uRing,0,0,0);gl.uniform4f(u.uK,1,1,1,1);gl.bindVertexArray(G.dv);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,G.dn)}

/* ---------- pins ---------- */
// A sixth place on the existing path between the southern pair.
const south=S.legs['3-4'],junction=24;
S.pins.push(south[junction]);
for(let j=0;j<6;j++){
 const via=j===3?[S.pins[3]]:j<3?S.legs[j+'-3']:S.legs['3-'+j].slice().reverse();
 S.legs[j+'-6']=j===4?south.slice(junction).reverse():via.concat(south.slice(1,junction+1))
}
const PINS=[null,
 {n:'Paper Kite Park',k:'Park',g:'DogPark',photo:'park.jpg',s:'Reported as dog-friendly',t:'Dogs on lead are welcome on the paths and the hill. There is a water tap beside the main path.'},
 {n:'Trellis & Pour Coffee',k:'Cafe',g:'Cafe',photo:'biscuit.webp',s:'Reported as dog-friendly',t:'Dogs on lead are welcome at the footpath tables and in the rear courtyard. Two water bowls are kept beside the front bench. You can order at the side window without going inside. Dogs are not allowed inside the café.'},
 {n:'Lantern & Crumb',k:'Cafe',g:'Cafe',photo:'courtyard.jpg',s:'Reported as dog-friendly',t:'Shaded courtyard seating for dogs on lead.'},
 {n:'Reedwing Reserve',k:'Park',g:'DogPark',s:'Reported as dog-friendly',t:'Take the canal path with your dog on lead. There’s a dog bowl under the bubbler.'},
 {n:'Alder & Oat Bakehouse',k:'Cafe',g:'Cafe',s:'Dogs not allowed',t:'Better to read it here than on the door.'},
 {n:'Wattle Finch Green',k:'Park',g:'DogPark',s:'Dog access isn’t confirmed',t:'Nobody has settled it, so the pin says so. No guessing.'}];
const layer=$('#pinlayer'),pinEls=[];let here=0,trip=null,dogAt=S.pins[0].slice();
PINS.forEach((p,i)=>{
 if(!p)return;
 const b=document.createElement('button');b.className='pin';b.type='button';
 b.setAttribute('aria-label',p.n+', '+p.k.toLowerCase()+', sample. '+p.s+'.');
 b.innerHTML=`<b><img src="/walk/assets/${p.g}.svg" alt=""></b><em>${p.n}</em>`;
 b.onclick=()=>fetchPin(i);layer.append(b);pinEls[i]=b
});
function show(i){
 const p=PINS[i];$('.ask').classList.toggle('long-card',i===2);pinEls.forEach((e,j)=>e.setAttribute('aria-pressed',j===i));
 $('#c-status').textContent=p.s;$('#c-name').textContent=p.n;$('#c-kind').textContent=p.k;
 $('#checked').hidden=i>2;$('#notice').hidden=i>3;
 $('#place-photo').hidden=!p.photo;
 if(p.photo)$('#place-photo').src='/walk/assets/'+p.photo;
 else $('#place-photo').removeAttribute('src');
 $('#place-photo').alt={'park.jpg':'A path and a water tap in a grassy park with gum trees. Sample photo.','courtyard.jpg':'A shaded café courtyard. Sample photo.','biscuit.webp':'A café bench with two water bowls. Sample photo.'}[p.photo];$('#c-text').textContent=p.t;dirty=true
}
function fetchPin(i){
 show(i);if(i===here&&!trip)return;
 if(still.matches){dirty=true;here=i;dogAt=S.pins[i].slice();return}
 if(trip){here=trip.to;dogAt=S.pins[here].slice();trip=null;if(here===i)return show(i)}
 const a=Math.min(here,i),b=Math.max(here,i);let P=(S.legs[a+'-'+b]||[S.pins[a],S.pins[b]]).slice();if(here>i)P.reverse();const C=[0];for(let k=1;k<P.length;k++)C.push(C[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));trip={P,C,to:i,t0:performance.now(),ms:clamp(C.at(-1)*1.5,700,1900)}}
const chips=$$('.chips button');
chips.forEach((b,i)=>b.onclick=()=>{
 chips.forEach(c=>c.setAttribute('aria-pressed',c===b));
 pinEls.forEach((el,j)=>el.hidden=i!==0&&PINS[j].k!==['','Park','Cafe'][i]);
 fetchPin(i===2?2:1)
});
/* Each stop along the hazard stretch owns one ground-art slot. */
const hazards=['Broken glass','Wasp or bee nest','Snake'].map((name,i)=>{
 const el=document.createElement('div');el.className='haz';
 el.innerHTML=`<span>${name}</span><svg width="32" height="32" viewBox="0 0 32 32">
 <path d="M16 2 L31 29 H1 Z" fill="#E53E3E" stroke="white" stroke-width="2" stroke-linejoin="round"/>
 <path d="M16 11 V19 M16 23 V24" stroke="white" stroke-width="3" stroke-linecap="round"/></svg>
 <img class="ground" src="/walk/assets/hazard-${['glass','nest','snake'][i]}.webp" alt="A red hazard pin on the map, above ${['broken glass on a path','a fallen nest and two bees','a yellow snake on a path'][i]}.">`;
 $('#hazlayer').append(el);return {name,el}
});
let activeHazard=-1;
/* ---------- the loop ---------- */
let dirty=true,sy=scrollY,lastMove=0,lastD=0,face=1,cur=-1,intro=performance.now();
function frame(now){
 const target=scrollY;const prev=sy;sy=still.matches||!G?target:Math.abs(target-sy)<.4?target:mix(sy,target,.16);if(sy!==prev)dirty=true;
 if(still.matches)reveal=1e6;
 if(reveal<14000){reveal=Math.min(14000,((now-intro)/1900)**1.6*9000+500);dirty=true}
 if(ring[2]>0){ring[2]+=still.matches?1e5:38;dirty=true;if(ring[2]>6500)ring[2]=0}
 if(trip)dirty=true;
 if(dirty||now-lastMove<420){dirty=false;step(now);draw()}
 requestAnimationFrame(frame)}
function pinPoint(k){
 const q=project(...S.pins[k]);
 if(!phone)return {x:clamp(q.x,Math.min(610,W*.63),W-90),y:q.y+(W<1200?(k===4?-14:k===6?19:k===5?-17:k===2?14:0):0)};
 // Offset the labels into two columns on narrow screens.
 const row=[0,1,0,2,1,0,2][k];
 return {x:W*([1,3,5].includes(k)?.25:.75),y:(W<381?125:132)+(V[2].bottom-(W<381?132:145))*row/2}
}
function step(now){
 // which stop, or how far between two
 let i=0;while(i<6&&sy>=tops[i+1][0])i++;let f=i<6?clamp((sy-tops[i][1])/(tops[i+1][0]-tops[i][1])):0;let rest=clamp((sy-tops[i][0])/Math.max(1,tops[i][1]-tops[i][0]));
 if(still.matches||!G)f=f>.5?1:0;
 const near=f<.045?i:f>.955?i+1:-1;if(near!==cur){cur=near;stops.forEach((s,k)=>s.classList.toggle('in',k===cur));if(cur!==2){here=0;trip=null;dogAt=S.pins[0].slice()}else {chips.forEach((c,j)=>c.setAttribute('aria-pressed',j===0));pinEls.forEach(el=>el.hidden=false);show(1)}}
 title=i===0?clamp(1-f*4):0;inkA=i===2||i===5?clamp((f-.1)*5):i===1||i===4?clamp((.95-f)*6):1;root.classList.toggle('at2',cur>=2&&cur<=5);root.classList.toggle('walking',i>0||f>.05);
 // Hold the camera until the foreground has cleared, then restore map detail.
 const footer=Math.max(0,scrollY-tops[6][1]-(phone?0:Math.max(0,H-$('.end .sign').offsetTop-$('.end .sign').offsetHeight-16)));
 if(phone)fitEnd(V[6],footer);
 root.style.setProperty('--footer',-footer+'px');
 frameMap(f<.5?i:i+1,ease(clamp((Math.min(f,1-f)-.045)/.21)),footer);
 f=clamp((f-.045)/.91);
 if(f===1){i++;f=0;rest=0}
 leg=i;
 const hub=S.pins[0];
 // route distance: hero 0, gamble 45% of leg one, then each mark
 const stage=i<4?0:i>4||f>0?2:Math.min(2,Math.floor(rest*3));
 const travel=still.matches?stage:clamp((rest-.22)*3.5,0,1)+clamp((rest-.55)*3.5,0,1);
 if(i===4)inkA*=clamp(1-travel*2);
 const dist=k=>[0,marks[1]*.45,marks[1],marks[2],marks[3]+(i===4?(f>0?2:travel):0)*240,marks[4],marks[5]][k];
 const a=V[i],b=V[Math.min(6,i+1)],e=ease(f),d=mix(dist(i),dist(Math.min(6,i+1)),e);
 let pos=at(route,cum,d);if(cur===2){if(trip){const t=clamp((now-trip.t0)/trip.ms),q=at(trip.P,trip.C,trip.C.at(-1)*ease(t));moved(now,q[0]-dogAt[0]);dogAt=q;if(t>=1){here=trip.to;trip=null}}pos=dogAt}else if(d!==lastD){const q=at(route,cum,d+(d>lastD?12:-12));const s0=project(...pos),s1=project(...q);if(!still.matches)moved(now,s1.x-s0.x)}
 lastD=d;dogM=pos;
 const look=v=>v.look==='hub'?hub:v.look||pos,la=look(a),lb=look(b);
 cam.x=mix(la[0],lb[0],e);cam.y=mix(la[1],lb[1],e);
 // between stops the camera comes down behind the dog
 const dive=Math.sin(Math.PI*f),low=phone?.75:1.25;cam.s=Math.exp(mix(mix(Math.log(a.s),Math.log(b.s),e),Math.log(low),i===0||i===5?dive*.35:dive*.55));cam.p=mix(mix(a.p,b.p,e),1.02,dive*.6);cam.b=mix(a.b,b.b,e);cam.ox=mix(mix(a.ox,b.ox,e),0,dive*.7);cam.oy=mix(mix(a.oy,b.oy,e),-.25,dive*.6);
 if(dive>0&&(a.look||b.look)){const k=dive*.8;cam.x=mix(cam.x,pos[0],k);cam.y=mix(cam.y,pos[1],k)}
 glow=mix(380,900,clamp(.2/cam.s-.4));
 leadTo=i===2&&f===0?marks[1]:d;
 dogEl.classList.toggle('ending',i===6);
 finish.style.display=i===6?'block':'none';
 if(i===6){
  const t=still.matches?1:clamp((now-(endT||(endT=now)))/1900);
  const origin=project(...E),unit=U*cam.s;
  $("line",finish).setAttribute("stroke-width",5/unit);
  finish.style.transform=`translate(${origin.x-62*unit}px,${origin.y-120*unit}px) scale(${unit})`;
  stroke.style.strokeDashoffset=1-ease(t);
  if(t<1)lastMove=now
 }else endT=0;
 // Banjo
 const p=project(...pos);
 // On the shortest phones Banjo would cover the small mark at full scroll.
 if(phone&&i===6)p.x+=clamp((.06-cam.s)/.03)*51;
 if(cur===2&&(here||trip)){
  // Ease from the projected path to the label offset, including on small screens.
  const offset=k=>{
   if(!k)return [0,0];
   const q=pinPoint(k),a=project(...S.pins[k]);
   return [(phone?W*.5:q.x+(q.x>W*.7?-1:1)*(k===4?W*.135:W<1200?85:98))-a.x,q.y-a.y+(phone?0:k===4?12:Math.min(90,H*.11))]
  };
  const start=offset(here),end=trip?offset(trip.to):start,t=trip?ease(clamp((now-trip.t0)/trip.ms)):1;
  p.x+=mix(start[0],end[0],t);p.y+=mix(start[1],end[1],t)
 }
 if(cur===2){
  // Keep the excursion to a pin on the map side of the card.
  if(phone){p.x=W*.5;p.y=clamp(p.y,120,V[2].bottom-12)}
  else p.x=clamp(p.x,framing[2][0]+V[2].h,W-V[2].h)
 }
 const h=mix(a.h,b.h,e)*mix(1,phone?1.1:1.15,dive),run=!still.matches&&(now-lastMove<260&&cur<0||trip);dogEl.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`;dogEl.style.setProperty('--h',h.toFixed(0)+'px');dogEl.style.setProperty('--f',face);dogEl.style.setProperty('--b',run?(-Math.abs(Math.sin(now/95))*h*.09).toFixed(1)+'px':'0px');dogEl.dataset.p=run?'run':(i===3&&f<.1)||i===6?'bow':'sit';if(run)dirty=true;
 $('#walked b').textContent=(d/1000).toFixed(1)+' km';
 if(cur===2)pinEls.forEach((el,k)=>{if(el){const q=pinPoint(k);el.style.transform=`translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`}});
 if(cur===4){
  if(activeHazard!==stage){
   activeHazard=stage;$('#haz-name').textContent=hazards[stage].name;
   hazards.forEach(({el},j)=>el.classList.toggle('visible',stage===j))
  }
  const q=project(...at(route,cum,marks[3]+stage*240));
  const x=phone?W*.74:W*.855;
  hazards[stage].el.style.transform=`translate(${x}px,${(phone?H*(1-cam.oy)/2:clamp(q.y,H*.52,H*.75))-(phone?Math.min(105,W*.195):65)}px)`
 }else activeHazard=-1
}
let endT=0;
function moved(now,dx){lastMove=now;if(Math.abs(dx)>.4)face=dx>0?1:-1}

document.addEventListener('waitlist-change',event=>{
 size();
 if(event.target.classList.contains('done')&&!still.matches)ring=[...dogM,1];
 dirty=true
});

for(const s of stops)s.addEventListener('focusin',e=>{const k=stops.indexOf(s);if(k!==cur&&e.target.matches(':focus-visible')){sy=tops[k][0]+(k&&k<6?80:0);scrollTo({top:sy,behavior:'instant'});dirty=true}});
addEventListener('resize',size);if(document.fonts)document.fonts.ready.then(()=>size());addEventListener('scroll',()=>dirty=true,{passive:true});still.addEventListener('change',()=>{size()});
if(G||flat)cv.classList.add('live');show(1);size();
(document.fonts?document.fonts.load('900 40px "DM Sans"'):Promise.resolve()).finally(()=>{decal('stop scrolling',marks[1]*.24,520,.1,[0,-120]);decal('start walking',marks[1]*.72,520,.1,[0,-120]);decal('sniff break',marks[1]*.88,420,-.1,[0,-120]);
 // Give the painted warning a clear patch of ground in each camera view.
 decal('mind your paws',marks[3],280,.1,[98,-244],false);
 decal('mind your paws',marks[3],246,.3,[54,310],true);
 decal('nearly there',mix(marks[4],marks[5],.45),460,-.1,[0,-120],undefined,5);dirty=true});
requestAnimationFrame(frame)})();
