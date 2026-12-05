import{a as h,j as b,C as ce,P as ve,u as N,b as E,E as fe,B as he,d as de,N as pe,e as xe,V as ge,f as ye}from"./r3f-DKR-R9cZ.js";import{c as _,p as R,a as O,s as U,b as Y,l as I,g as q,m as ae,d as Z,e as be,f as oe}from"./index-CebX3Zhy.js";import{c as z,R as Me,Q as we,d as K,t as Q,l as X,X as Pe,Y as Te,Z as J,H as me,I as ne,_ as Se,$ as Ae,a0 as ke,a1 as F,a2 as Re,a3 as je,U as ze,a4 as Ce,a5 as Be,a6 as De,a7 as Fe,k as Ie}from"./three-BuXs_IPy.js";const Le=`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`,He=`
mat3 axisAngle(vec3 axis, float a){
  axis = normalize(axis);
  float s = sin(a), c = cos(a), oc = 1.0 - c;
  return mat3(
    oc*axis.x*axis.x + c,        oc*axis.x*axis.y + axis.z*s, oc*axis.z*axis.x - axis.y*s,
    oc*axis.x*axis.y - axis.z*s, oc*axis.y*axis.y + c,        oc*axis.y*axis.z + axis.x*s,
    oc*axis.z*axis.x + axis.y*s, oc*axis.y*axis.z - axis.x*s, oc*axis.z*axis.z + c
  );
}
vec3 rotY(vec3 p, float a){ float s=sin(a), c=cos(a); return vec3(c*p.x + s*p.z, p.y, -s*p.x + c*p.z); }
`,k="#ffffff",W="#9a9a9a",H="#4a4a4a";function C(e,a,t,o,n,i){e.beginPath(),e.roundRect(a,t,o,n,i)}const Ge={med:(e,a,t)=>{const o=t*.86,n=o*.34,i=a/2,s=t/2;e.fillStyle=k,C(e,i-n/2,s-o/2,n,o,n*.18),e.fill(),C(e,i-o/2,s-n/2,o,n,n*.18),e.fill(),e.strokeStyle=H,e.lineWidth=t*.07,e.lineJoin="round",e.lineCap="round",e.beginPath();const r=s;e.moveTo(i-o*.46,r),e.lineTo(i-o*.16,r),e.lineTo(i-o*.06,r-o*.26),e.lineTo(i+o*.06,r+o*.26),e.lineTo(i+o*.16,r),e.lineTo(i+o*.46,r),e.stroke()},car:(e,a,t)=>{e.fillStyle=k,e.beginPath(),e.moveTo(a*.04,t*.66),e.quadraticCurveTo(a*.04,t*.5,a*.16,t*.47),e.lineTo(a*.34,t*.42),e.quadraticCurveTo(a*.46,t*.22,a*.6,t*.24),e.quadraticCurveTo(a*.76,t*.27,a*.86,t*.42),e.quadraticCurveTo(a*.97,t*.46,a*.97,t*.62),e.lineTo(a*.97,t*.7),e.lineTo(a*.04,t*.7),e.closePath(),e.fill(),e.fillStyle=W,e.beginPath(),e.moveTo(a*.42,t*.42),e.quadraticCurveTo(a*.5,t*.29,a*.6,t*.3),e.quadraticCurveTo(a*.72,t*.32,a*.79,t*.42),e.closePath(),e.fill();for(const o of[.24,.79])e.fillStyle=H,e.beginPath(),e.arc(a*o,t*.7,t*.15,0,Math.PI*2),e.fill(),e.fillStyle=k,e.beginPath(),e.arc(a*o,t*.7,t*.06,0,Math.PI*2),e.fill()},ar:(e,a,t)=>{const o=t*.5,n=t*.92,i=a/2-o/2,s=t/2-n/2;e.fillStyle=k,C(e,i,s,o,n,o*.16),e.fill(),e.fillStyle=H,C(e,i+o*.09,s+n*.07,o*.82,n*.84,o*.08),e.fill();const r=t*.24,u=a/2+o*.62,l=t*.42;e.fillStyle=k,e.beginPath(),e.moveTo(u,l-r),e.lineTo(u+r,l-r*.5),e.lineTo(u,l),e.lineTo(u-r,l-r*.5),e.closePath(),e.fill(),e.fillStyle=W,e.beginPath(),e.moveTo(u-r,l-r*.5),e.lineTo(u,l),e.lineTo(u,l+r),e.lineTo(u-r,l+r*.5),e.closePath(),e.fill(),e.fillStyle="#c8c8c8",e.beginPath(),e.moveTo(u+r,l-r*.5),e.lineTo(u,l),e.lineTo(u,l+r),e.lineTo(u+r,l+r*.5),e.closePath(),e.fill()},vr:(e,a,t)=>{const o=a*.74,n=t*.56,i=a/2-o/2,s=t/2-n/2;e.fillStyle=W,C(e,a*.04,t/2-t*.07,a*.92,t*.14,t*.07),e.fill(),e.fillStyle=k,C(e,i,s,o,n,n*.32),e.fill(),e.fillStyle=H;for(const r of[-1,1])e.beginPath(),e.arc(a/2+r*o*.23,t/2,n*.27,0,Math.PI*2),e.fill();e.fillStyle=k,e.beginPath(),e.moveTo(a/2-o*.07,s+n),e.quadraticCurveTo(a/2,s+n*.62,a/2+o*.07,s+n),e.closePath(),e.fillStyle="rgba(0,0,0,1)",e.globalCompositeOperation="destination-out",e.fill(),e.globalCompositeOperation="source-over"},net:(e,a,t)=>{const o=a/2,n=t/2,i=t*.4,s=Array.from({length:6},(r,u)=>{const l=u/6*Math.PI*2+Math.PI/6;return[o+Math.cos(l)*i*1.35,n+Math.sin(l)*i]});e.strokeStyle=W,e.lineWidth=t*.045;for(const[r,u]of s)e.beginPath(),e.moveTo(o,n),e.lineTo(r,u),e.stroke();e.fillStyle=k;for(const[r,u]of s)C(e,r-t*.1,u-t*.07,t*.2,t*.14,t*.02),e.fill();C(e,o-t*.22,n-t*.15,t*.44,t*.3,t*.03),e.fill(),e.fillStyle=H,C(e,o-t*.18,n-t*.11,t*.36,t*.22,t*.02),e.fill()},road:(e,a,t)=>{e.fillStyle=k,e.beginPath(),e.moveTo(a*.44,t*.04),e.lineTo(a*.56,t*.04),e.lineTo(a*.98,t*.96),e.lineTo(a*.02,t*.96),e.closePath(),e.fill(),e.fillStyle=H;for(let o=0;o<6;o++){const n=(o+.15)/6,i=(o+.6)/6,s=t*(.04+.92*n*n),r=t*(.04+.92*i*i),u=a*(.006+.02*n),l=a*(.006+.02*i);e.beginPath(),e.moveTo(a/2-u,s),e.lineTo(a/2+u,s),e.lineTo(a/2+l,r),e.lineTo(a/2-l,r),e.closePath(),e.fill()}},glasses:(e,a,t)=>{const o=a*.32,n=t*.42,i=t*.34;e.fillStyle=k,e.strokeStyle=k,e.lineWidth=t*.07,e.lineCap="round",e.beginPath(),e.moveTo(a*.04,i+n*.05),e.lineTo(a*.15,i),e.lineTo(a*.85,i),e.lineTo(a*.96,i+n*.05),e.stroke();for(const s of[a*.15,a*.53])C(e,s,i,o,n,n*.4),e.fill();e.fillStyle=W;for(const s of[a*.15,a*.53])C(e,s+o*.1,i+n*.14,o*.8,n*.72,n*.3),e.fill();e.fillStyle=k,C(e,a*.6,i+n*.36,o*.5,n*.12,n*.06),e.fill()},layers:(e,a,t)=>{const o=a/2,n=a*.36,i=t*.15,s=(r,u)=>{e.fillStyle=u,e.beginPath(),e.moveTo(o,r-i),e.lineTo(o+n,r),e.lineTo(o,r+i),e.lineTo(o-n,r),e.closePath(),e.fill()};s(t*.76,H),s(t*.52,W),s(t*.28,k)},browser:(e,a,t)=>{const o=a*.12,n=t*.1,i=a*.76,s=t*.8;e.fillStyle=k,C(e,o,n,i,s,t*.05),e.fill(),e.fillStyle=H,C(e,o+i*.04,n+s*.2,i*.92,s*.72,t*.02),e.fill(),e.fillStyle=W;for(let u=0;u<3;u++)e.beginPath(),e.arc(o+i*(.06+u*.05),n+s*.1,t*.025,0,Math.PI*2),e.fill();e.fillStyle=k,[.35,.55,.45,.75,.62,.9].forEach((u,l)=>{const d=o+i*(.12+l*.13),c=n+s*.86-s*.56*u;e.fillRect(d,c,i*.08,n+s*.86-c)})},pad:(e,a,t)=>{e.fillStyle=k,e.beginPath(),e.moveTo(a*.26,t*.26),e.lineTo(a*.74,t*.26),e.quadraticCurveTo(a*.92,t*.26,a*.95,t*.62),e.quadraticCurveTo(a*.97,t*.86,a*.84,t*.84),e.quadraticCurveTo(a*.76,t*.82,a*.68,t*.66),e.lineTo(a*.32,t*.66),e.quadraticCurveTo(a*.24,t*.82,a*.16,t*.84),e.quadraticCurveTo(a*.03,t*.86,a*.05,t*.62),e.quadraticCurveTo(a*.08,t*.26,a*.26,t*.26),e.fill(),e.fillStyle=H;const o=a*.27,n=t*.46,i=t*.17,s=t*.06;e.fillRect(o-i/2,n-s/2,i,s),e.fillRect(o-s/2,n-i/2,s,i);for(const[r,u]of[[.73,.38],[.79,.47],[.67,.47],[.73,.56]])e.beginPath(),e.arc(a*r,t*u,t*.035,0,Math.PI*2),e.fill()},lead:(e,a,t)=>{e.strokeStyle=k,e.lineWidth=t*.11,e.lineJoin="miter",e.lineCap="butt",[.32,.56,.8].forEach((o,n)=>{e.strokeStyle=n===0?k:n===1?"#c4c4c4":W,e.beginPath(),e.moveTo(a*.24,t*(o+.1)),e.lineTo(a*.5,t*(o-.12)),e.lineTo(a*.76,t*(o+.1)),e.stroke()})},code:(e,a,t)=>{e.fillStyle=k,e.textAlign="center",e.textBaseline="middle",e.font=`800 ${t*.8}px "Geist Mono", ui-monospace, monospace`,e.fillText("</>",a/2,t*.53)}},ie=new Map;function We(e){const a=ie.get(e);if(a)return a;const t=Ge[e];if(!t)return null;const o=document.createElement("canvas");o.width=360,o.height=240;const n=o.getContext("2d");t(n,o.width,o.height);const i=o.toDataURL("image/png");return ie.set(e,i),i}const B={mouse:new z(9999,9999,0),pulseO:new z(9999,9999,0),sphereW:1,time:0},j=e=>new X(e),G={bg:j("#0b0b0d"),base:j("#0e0e11"),lit:j("#6e7280"),rim:j("#8b94a6"),hot:j("#e11d48").multiplyScalar(2.1),dust:j("#e2e8f0"),line:j("#cbd5e1"),orbCore:j("#050506")},Oe={bg:j("#faf9f6"),base:j("#18181b"),lit:j("#5b5b63"),rim:j("#52525b"),hot:j("#b91c1c"),dust:j("#18181b"),line:j("#18181b"),orbCore:j("#18181b")},A={bg:G.bg.clone(),base:G.base.clone(),lit:G.lit.clone(),rim:G.rim.clone(),hot:G.hot.clone(),dust:G.dust.clone(),line:G.line.clone(),orbCore:G.orbCore.clone()};function Ee(e){Object.keys(A).forEach(a=>A[a].copy(G[a]).lerp(Oe[a],e))}const Ve=[[0,0,8.6],[0,.1,7.6],[0,3.4,6.4],[6.2,3,8],[0,.3,7.4],[0,0,11.5],[0,0,7.2]],qe=[[0,-.35,0],[0,.05,0],[0,-.8,0],[0,0,0],[0,-.45,0],[0,0,0],[0,0,0]],_e=[2.3,-.85,2.7,2.4,2.6,0,0];function re(e,a,t){const o=Math.min(Math.max(a,0),e.length-1),n=Math.floor(o),i=Math.min(n+1,e.length-1),s=o-n,r=s*s*(3-2*s);return t.set(e[n][0]+(e[i][0]-e[n][0])*r,e[n][1]+(e[i][1]-e[n][1])*r,e[n][2]+(e[i][2]-e[n][2])*r),t}function Ue(e,a){const t=Math.min(Math.max(a,0),e.length-1),o=Math.floor(t),n=Math.min(o+1,e.length-1),i=t-o,s=i*i*(3-2*i);return e[o]+(e[n]-e[o])*s}function Ye({group:e}){const{camera:a,size:t,scene:o}=N(),n=h.useMemo(()=>new z,[]),i=h.useMemo(()=>new z,[]),s=h.useMemo(()=>new z,[]),r=h.useMemo(()=>new Me,[]),u=h.useMemo(()=>new we(new z(0,0,1),0),[]),l=h.useMemo(()=>new K,[]);return E((d,c)=>{const m=U.value;B.time+=c*.7,Ee(I.light),o.background instanceof X&&o.background.copy(A.bg),B.sphereW=Math.max(0,1-Math.abs(m))+Math.max(0,1-Math.abs(m-6)),re(Ve,m,n),re(qe,m,i);const y=t.width/t.height>1.1,M=t.width/t.height<.8;n.x+=R.sx*.3,n.y+=R.sy*.2,M?n.z+=3.2:y||(n.z+=2.2),a.position.lerp(n,1-Math.exp(-c*2)),s.lerp(i,1-Math.exp(-c*2)),a.lookAt(s);const w=e.current;if(w){const S=y?Ue(_e,m):0;w.position.x+=(S-w.position.x)*(1-Math.exp(-c*3)),w.rotation.y+=(R.sx*.2-w.rotation.y)*(1-Math.exp(-c*2)),w.rotation.x+=(-R.sy*.12-w.rotation.x)*(1-Math.exp(-c*2))}R.active?(l.set(R.x,R.y),r.setFromCamera(l,a),r.ray.intersectPlane(u,B.mouse)):B.mouse.set(9999,9999,0),O.t<.02&&(l.set(O.x,O.y),r.setFromCamera(l,a),r.ray.intersectPlane(u,B.pulseO))}),null}const Xe=`
${He}
uniform float uTime, uStory, uSpin, uDown, uPulseT, uFaceTile, uLight, uCount;
uniform float uProjT, uProjTile, uProjX;
uniform float uCaret, uOffA, uOffB, uCodeLen, uScramble;
uniform sampler2D uCode;
uniform vec3 uMouse, uPulseO, uRed, uBlue;
attribute vec3 aSphere, aGrid, aStack, aAxis;
attribute vec4 aRand;   // x: rand, y: index / N, w: size
attribute vec4 aFace;   // xyz: mosaic cell of the portrait, w: shade (-1 none yet, -2 spare tile)
attribute vec4 aProjA;  // previous project mosaic
attribute vec4 aProjB;  // current project mosaic
attribute vec4 aHat;    // xyz: rest position, w: part (0 brim, 1 crown, 2 top, 3 band)
attribute vec4 aPurple; // xyz: unit point (orbs) or orbit params (sparks), w: 0 red, 1 blue, 2 spark
attribute vec4 aBurst;  // xyz: spike direction * reach, w: 1 for core tiles
varying vec3 vNormal;
varying vec3 vWorld;
varying float vHeat;
varying float vAccent;
varying float vShade;
varying float vMosaic;
varying float vGlyph;
varying float vFresh;
varying float vFaceN;
varying vec2 vUv;
varying vec4 vTint;

vec3 gProjPos; float gProjShade; float gProjValid;
vec3 gHatPos; vec3 gHatDir; vec3 gHatTint;
vec3 gPurPos; vec3 gPurDir; vec3 gPurTint; float gPurGlow;
vec3 gBurPos; vec3 gBurDir; vec3 gBurTint; float gBurGlow;

vec3 surface(vec3 g){
  float h = sin(g.x * 1.1 + uTime * 0.25) * 0.3 + cos(g.z * 1.3 + uTime * 0.2) * 0.22;
  return vec3(g.x, h - 0.4, g.z);
}
vec3 mosaicPos(vec4 m){
  if (m.w < -1.5) return m.xyz;
  if (m.w < -0.5) return rotY(aSphere, uSpin);
  return m.xyz + vec3(0.0, 0.0, 0.03 * sin(uTime * 0.8 + m.y * 3.0));
}
// the hovered project, rebuilt from tiles; cross-fades from the previous one
void projData(){
  float t = clamp((uProjT - aRand.x * 0.35) / 0.65, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  vec3 pa = mosaicPos(aProjA);
  vec3 pb = mosaicPos(aProjB);
  gProjValid = mix(step(-0.5, aProjA.w), step(-0.5, aProjB.w), t);
  gProjShade = mix(max(aProjA.w, 0.0), max(aProjB.w, 0.0), t);
  gProjPos = mix(pa, pb, t) + aAxis * sin(t * 3.14159) * 0.5 + vec3(uProjX * gProjValid, 0.0, 0.0);
}
// straw hat: brim, crown and the red band, slowly turning
void hatData(){
  mat3 R = axisAngle(vec3(1.0, 0.0, 0.0), -0.14 + 0.04 * sin(uTime * 0.31))
         * axisAngle(vec3(0.0, 0.0, 1.0), 0.22 + 0.05 * sin(uTime * 0.23))
         * axisAngle(vec3(0.0, 1.0, 0.0), uTime * 0.09);
  vec3 p = aHat.xyz;
  bool side = aHat.w > 0.5 && aHat.w < 1.5 || aHat.w > 2.5;
  vec3 n = side ? normalize(vec3(p.x, 0.12, p.z)) : vec3(0.0, 1.0, 0.0);
  gHatPos = R * p * 1.0 + vec3(0.0, -0.1 + 0.05 * sin(uTime * 0.4), 0.0);
  gHatDir = R * n;
  float weave = 0.9 + 0.2 * fract(aRand.x * 7.13);
  vec3 straw = mix(vec3(0.86, 0.68, 0.36), vec3(0.78, 0.58, 0.26), uLight) * weave;
  gHatTint = aHat.w > 2.5 ? uRed : straw;
}
// hollow purple: red (reversal) and blue (lapse) orbit, collide, fuse, release
void purpleData(){
  float ph = fract(uTime * 0.045 + 0.15);
  float m = smoothstep(0.32, 0.56, ph) * (1.0 - smoothstep(0.86, 1.0, ph));
  vec3 purple = vec3(0.6, 0.24, 1.0);
  if (aPurple.w > 1.5) {
    float a = aPurple.x + uTime * (0.32 + 0.18 * aRand.x);
    float r = aPurple.y * mix(1.0, 1.3, m);
    vec3 p = vec3(cos(a) * r, aPurple.z + 0.12 * sin(a * 3.0 + uTime), sin(a) * r);
    p = axisAngle(normalize(vec3(0.35, 0.0, 1.0)), 0.55) * p;
    gPurPos = p;
    gPurDir = normalize(p + 0.0001);
    gPurTint = mix(vec3(0.75, 0.8, 1.0), purple, m);
    gPurGlow = 0.25 + 0.5 * m;
    return;
  }
  float s = aPurple.w < 0.5 ? -1.0 : 1.0;
  float d = mix(1.6, 0.0, m);
  vec3 cen = rotY(vec3(d * s, 0.0, 0.0), uTime * 0.22);
  float R = mix(0.92, 1.36, m) * (aPurple.w < 0.5 ? 1.0 : 1.035);
  vec3 n = rotY(aPurple.xyz, uTime * 0.18 * s);
  gPurPos = cen + n * R;
  gPurDir = n;
  gPurTint = mix(aPurple.w < 0.5 ? uRed : uBlue, purple, m);
  gPurGlow = m * 0.35;
}
// detonation: a hot core, spikes blasting out, drifting, drawing back in
void burstData(){
  float det = fract(uTime * 0.05 + 0.55);
  float e = det < 0.24 ? 1.0 - pow(1.0 - det / 0.24, 3.0) : 1.0 - smoothstep(0.62, 1.0, det);
  float r = length(aBurst.xyz);
  vec3 dir = rotY(aBurst.xyz / max(r, 0.0001), uTime * 0.07);
  float reach = aBurst.w > 0.5 ? mix(0.62, 0.8, e) : mix(0.72 * r, 3.5 * r, e);
  gBurPos = dir * reach;
  gBurDir = dir;
  float heatR = aBurst.w > 0.5 ? 0.0 : r * e;
  gBurTint = mix(vec3(1.0, 0.94, 0.86), uRed, smoothstep(0.12, 0.75, heatR));
  gBurGlow = (aBurst.w > 0.5 ? 0.45 : 0.15) * (0.4 + 0.6 * (1.0 - e)) + (1.0 - smoothstep(0.0, 0.08, det)) * 0.6;
}
vec3 formation(float i){
  if (i < 0.5) return rotY(aSphere, uSpin);
  if (i < 1.5) return mosaicPos(aFace);
  if (i < 2.5) return gHatPos;
  if (i < 3.5) return aStack + vec3(0.0, 0.03 * sin(uTime * 0.4 + aStack.y * 2.0), 0.0);
  if (i < 4.5) return gPurPos;
  if (i < 5.5) return gProjPos;
  return gBurPos;
}
vec3 formDir(float i){
  if (i < 0.5) return normalize(rotY(aSphere, uSpin));
  if (i < 1.5) return aFace.w > -0.5 ? vec3(0.0, 0.0, 1.0) : normalize(rotY(aSphere, uSpin));
  if (i < 2.5) return gHatDir;
  if (i < 3.5) return vec3(0.0, 1.0, 0.0);
  if (i < 4.5) return gPurDir;
  if (i < 5.5) return vec3(0.0, 0.0, 1.0);
  return gBurDir;
}
vec4 formTint(float i){
  if (i > 1.5 && i < 2.5) return vec4(gHatTint, 0.0);
  if (i > 3.5 && i < 4.5) return vec4(gPurTint, gPurGlow);
  if (i > 5.5) return vec4(gBurTint, gBurGlow);
  return vec4(0.0, 0.0, 0.0, -1.0);
}
// tile basis: Y faces out, X runs "east" so every glyph reads left to right, upright
mat3 basis(vec3 d){
  float k = smoothstep(0.82, 0.97, abs(d.y));
  vec3 ref = normalize(mix(vec3(0.0, 1.0, 0.0), vec3(0.0, 0.0, -sign(d.y + 0.0001)), k));
  vec3 X = normalize(cross(ref, d) + vec3(0.0001, 0.0, 0.0));
  vec3 Z = cross(X, d);
  return mat3(X, d, Z);
}
float formScale(float i){
  if (i < 0.5) return 1.0;
  if (i < 1.5) return aFace.w < -1.5 ? 0.3 : 1.0;
  if (i < 2.5) return 1.0;
  if (i < 3.5) return 1.05;
  if (i < 4.5) return aPurple.w > 1.5 ? 0.55 : 0.8;
  if (i < 5.5) return gProjValid > 0.5 ? 1.0 : 0.3;
  return aBurst.w > 0.5 ? 0.75 : 0.62;
}
float wOf(float k, float i0, float i1, float st){
  return ((abs(i0 - k) < 0.5) ? 1.0 - st : 0.0) + ((abs(i1 - k) < 0.5) ? st : 0.0);
}
float hash(float n){ return fract(sin(n) * 43758.5453); }
float codeAt(float k){
  k = mod(k, uCodeLen);
  return texelFetch(uCode, ivec2(int(mod(k, 256.0)), int(floor(k / 256.0))), 0).r * 255.0;
}

void main(){
  projData();
  hatData();
  purpleData();
  burstData();
  float s = clamp(uStory, 0.0, 6.0);
  float i0 = floor(s);
  float i1 = min(i0 + 1.0, 6.0);
  float f = s - i0;
  float st = clamp((f - aRand.x * 0.4) / 0.6, 0.0, 1.0);
  st = st * st * (3.0 - 2.0 * st);

  vec3 c = mix(formation(i0), formation(i1), st);
  // in transit the tiles fly out along their own axis: exploded-view flair
  c += aAxis * sin(st * 3.14159) * (0.25 + 0.35 * aRand.x);
  float sc = mix(formScale(i0), formScale(i1), st);

  vec3 wc = (modelMatrix * vec4(c, 1.0)).xyz;

  // cursor: tiles scatter away from the pointer and light up
  vec3 d = wc - uMouse;
  float L = length(d.xy);
  float heat = smoothstep(1.25, 0.0, L);
  wc += normalize(vec3(d.xy, 0.0) + vec3(0.0, 0.0, 0.0001)) * heat * (0.35 + uDown * 1.0);
  wc.z += heat * (0.25 + uDown * 0.6);

  // click shockwave
  vec3 dp = wc - uPulseO;
  float pd = length(dp.xy);
  float wave = exp(-pow((pd - uPulseT * 4.0) * 1.6, 2.0)) * exp(-uPulseT * 1.1);
  wc += normalize(vec3(dp.xy, 0.4) + 0.0001) * wave * 0.9;
  heat = max(heat, wave);

  // mosaics: the portrait (1) and the hovered project (5)
  float faceW = wOf(1.0, i0, i1, st) * step(-0.5, aFace.w);
  float projW = wOf(5.0, i0, i1, st) * gProjValid;
  float mosaicW = clamp(faceW + projW, 0.0, 1.0);
  float shade = faceW >= projW ? clamp(aFace.w, 0.0, 1.0) : gProjShade;
  float tile = faceW >= projW ? uFaceTile : uProjTile;

  // colour of the anime formations
  vec4 t0 = formTint(i0);
  vec4 t1 = formTint(i1);
  float w0 = t0.w > -0.5 ? 1.0 - st : 0.0;
  float w1 = t1.w > -0.5 ? st : 0.0;
  vec3 tint = (t0.rgb * w0 + t1.rgb * w1) / max(w0 + w1, 0.0001);
  float glowT = max(t0.w, 0.0) * w0 + max(t1.w, 0.0) * w1;
  vTint = vec4(tint * (1.0 + glowT * 0.9), w0 + w1);

  vec3 dir = normalize(mix(formDir(i0), formDir(i1), st) + 0.0001);
  mat3 R = basis(dir);
  // the caret flips each tile like a card; the new glyph shows once it turns past edge-on
  float behind = uCaret - floor(aRand.y * uCount + 0.5);
  float flip = clamp(behind / 6.0, 0.0, 1.0);
  float flipA = flip < 0.5 ? flip * 3.14159 : (flip - 1.0) * 3.14159;
  R = axisAngle(R[2], flipA) * R;
  R = axisAngle(aAxis, heat * 1.6 + sin(st * 3.14159) * 1.5) * R;
  float size = mix(aRand.w * sc, tile * (0.8 + 0.2 * mix(shade, 1.0 - shade, uLight)), mosaicW);
  vec3 lp = R * (position * size * (1.0 - heat * 0.25));
  vec3 world = wc + lp;

  // glyphs: a caret types the listing tile by tile, overwriting the last page
  float idx = floor(aRand.y * uCount + 0.5);
  float caretTile = floor(uCaret);
  float g = codeAt((behind > 3.0 ? uOffB : uOffA) + idx);
  float fresh = idx < caretTile ? exp(-(caretTile - idx) * 0.12) : 0.0;
  if (abs(idx - caretTile) < 0.5) { g = step(0.5, fract(uTime * 1.4)) > 0.5 ? 95.0 : g; fresh = 1.0; }
  if (heat > 0.35 || uScramble > hash(idx * 1.37)) g = 1.0 + floor(hash(floor(uTime * 8.0) * 3.7 + aRand.x * 91.0) * 94.0);
  vGlyph = g;
  vFresh = fresh;

  vNormal = R * normal;
  vFaceN = normal.y;
  vUv = uv;
  vWorld = world;
  vHeat = heat;
  vAccent = step(0.985, aRand.x) * (1.0 - vTint.w) * (1.0 - mosaicW);
  vShade = shade;
  vMosaic = mosaicW;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,Ke=`
uniform vec3 uCam, uBase, uLit, uRim, uHot, uBg;
uniform float uDim, uTime, uLight, uGlyphOn;
uniform sampler2D uGlyphs;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vHeat;
varying float vAccent;
varying float vShade;
varying float vMosaic;
varying float vGlyph;
varying float vFresh;
varying float vFaceN;
varying vec2 vUv;
varying vec4 vTint;
void main(){
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCam - vWorld);
  if (dot(N, V) < 0.0) N = -N;
  vec3 Lk = normalize(vec3(0.6, 0.9, 0.7));
  float lam = max(dot(N, Lk), 0.0);
  float back = max(dot(N, normalize(vec3(-0.7, -0.2, -0.5))), 0.0);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 col = uBase + lam * uLit + back * uRim * 0.25;
  col += fres * uRim * mix(0.9, 0.55, uLight);

  // anime formations: the tile takes the colour (straw, red, blue, purple, fire)
  vec3 tinted = vTint.rgb * (0.55 + 0.55 * lam) + fres * vTint.rgb * 0.4;
  col = mix(col, tinted, vTint.w * 0.9);

  // mosaic tiles: the tile shade carries the image, the code rides on top
  vec3 tileDark = mix(uBg * 1.2 + vec3(0.01, 0.012, 0.02), vec3(0.42, 0.46, 0.58), vShade);
  vec3 tileLight = mix(vec3(0.3, 0.32, 0.38), vec3(0.95, 0.94, 0.91), vShade);
  col = mix(col, mix(tileDark, tileLight, uLight) * (0.92 + 0.08 * lam), vMosaic);

  float glow = max(vAccent, vHeat * 0.85);
  col = mix(col, uHot, glow);
  col = mix(col, uHot, vFresh * 0.35 * (1.0 - vMosaic));

  if (vGlyph > 95.5 && vGlyph < 96.5) col = mix(col, uHot * (0.85 + 0.25 * lam), 0.95);

  if (abs(vFaceN) > 0.5 && uGlyphOn > 0.5 && vGlyph > 0.5) {
    float gx = mod(vGlyph, 16.0);
    float gy = floor(vGlyph / 16.0);
    vec2 guv = vec2((gx + vUv.x) / 16.0, (7.0 - gy + vUv.y) / 8.0);
    float a = texture2D(uGlyphs, guv).a;
    // plain tiles: pale code on dark, dark code on light
    vec3 ink = mix(vec3(0.7, 0.76, 0.92), vec3(0.95, 0.94, 0.9), uLight);
    // tinted tiles: dark ink on bright colour, white ink on deep colour
    float lum = dot(vTint.rgb, vec3(0.3, 0.55, 0.15));
    ink = mix(ink, mix(vec3(1.0), vec3(0.05, 0.06, 0.12), step(0.62, lum)), vTint.w);
    // mosaics: ink contrasts with its own tile so code stays legible and the image holds
    vec3 inkM = mix(vec3(0.62, 0.68, 0.84), vec3(0.04, 0.06, 0.14), smoothstep(0.45, 0.7, vShade));
    inkM = mix(inkM, mix(vec3(0.9, 0.9, 0.92), vec3(0.05, 0.08, 0.2), smoothstep(0.35, 0.6, vShade)), uLight);
    ink = mix(ink, inkM, vMosaic);
    ink = mix(ink, vec3(1.0), max(glow, vFresh * (1.0 - uLight)));
    col = mix(col, ink, a * mix(0.75, 1.0, max(vMosaic, glow)));
  }

  col = mix(col, uBg, uDim * 0.72);
  gl_FragColor = vec4(col, 1.0);
}
`;function $(e,a,t,o=0,n=0){const i=a.reduce((u,l)=>u+l.len,0);let s=0,r=0;a.forEach((u,l)=>{r+=u.len;const d=l===a.length-1?e:Math.round(r/i*e),c=Math.max(0,d-s);for(let m=0;m<c;m++){const y=u.at((m+n)/c);t.set([y[0],y[1],y[2],u.tag],(o+s+m)*4)}s+=c})}function ee(e,a,t=0){const o=Math.max(3,Math.round(Math.sqrt(e*Math.PI/4))),n=[];for(let i=0;i<o;i++){const s=(i+.5)/o*Math.PI,r=Math.cos(s)*a,u=Math.sin(s)*a;n.push({len:u,tag:t,at:l=>[Math.cos(Math.PI/2-l*Math.PI*2)*u,r,Math.sin(Math.PI/2-l*Math.PI*2)*u]})}return n}function $e(e){const a=new Ae(1,.07,1),t=new ke;t.setIndex(a.getIndex()),t.setAttribute("position",a.getAttribute("position")),t.setAttribute("normal",a.getAttribute("normal")),t.setAttribute("uv",a.getAttribute("uv")),t.instanceCount=e;const o=new Float32Array(e*3),n=new Float32Array(e*3),i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*4),u=new Float32Array(e*4),l=new Float32Array(e*4),d=new Float32Array(e*4),c=new Float32Array(e*4);$(e,ee(e,1.75),c);const m=Math.ceil(Math.sqrt(e)),y=12.5/m,M=5,w=[2.5,2.1,2.8,1.9,2.4];for(let f=0;f<e;f++){const P=.99+Math.random()*.02;o.set([c[f*4]*P,c[f*4+1]*P,c[f*4+2]*P],f*3);const D=f%m,p=Math.floor(f/m);n.set([(D-m/2)*y,0,(p-m/2)*y*.6],f*3);const x=f%M,v=w[x];let g,T;if(x===2){const V=Math.random()*Math.PI*2,te=v*(.82+Math.random()*.18);g=Math.cos(V)*te*.75,T=Math.sin(V)*te*.75}else g=Math.round((Math.random()*2-1)*v/.22)*.22*.75,T=Math.round((Math.random()*2-1)*v/.22)*.22*.75;i.set([g,(x-2)*.95,T],f*3);const L=new z(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize();s.set([L.x,L.y,L.z],f*3),r.set([Math.random(),f/e,0,.115+Math.random()*.045],f*4)}{const f=[];for(let p=.13*.5;p<.86;p+=.13){const x=.86+.12*(1-(p/.86)**2);f.push({len:p,tag:2,at:v=>[Math.cos(Math.PI/2-v*Math.PI*2)*p,x,Math.sin(Math.PI/2-v*Math.PI*2)*p]})}for(let p=.8;p>=0;p-=.13){const x=.95-.09*(p/.85),v=p<.3?3:1;f.push({len:x*1.05,tag:v,at:g=>[Math.cos(Math.PI/2-g*Math.PI*2)*x,p,Math.sin(Math.PI/2-g*Math.PI*2)*x]})}for(let p=1.02;p<2.4;p+=.13){const x=(p-.95)/1.45,v=-.16*x*x+.02;f.push({len:p,tag:0,at:g=>[Math.cos(Math.PI/2-g*Math.PI*2)*p,v,Math.sin(Math.PI/2-g*Math.PI*2)*p]})}$(e,f,u)}{const f=Math.round(e*.12),P=Math.floor((e-f)/2),D=(p,x,v,g)=>{const T=new Float32Array(p*4);$(p,ee(p,1,v),T,0,x),l.set(T,g*4)};D(P,0,0,0),D(e-f-P,.5,1,P);for(let p=e-f;p<e;p++)l.set([Math.random()*Math.PI*2,2+Math.random()*.7,(Math.random()*2-1)*.15,2],p*4)}{const P=Math.PI*(3-Math.sqrt(5)),D=[];for(let v=0;v<36;v++){const g=1-(v+.5)/36*2,T=Math.sqrt(1-g*g);D.push(new z(Math.cos(P*v)*T,g,Math.sin(P*v)*T))}const p=Math.round(e*.22),x=new Float32Array(p*4);$(p,ee(p,1),x);for(let v=0;v<e;v++)if(v<p)d.set([x[v*4],x[v*4+1],x[v*4+2],1],v*4);else{const g=D[v%36].clone(),T=.28+.72*Math.pow(Math.random(),.75),L=.045*(1-T*.5);g.x+=(Math.random()*2-1)*L,g.y+=(Math.random()*2-1)*L,g.z+=(Math.random()*2-1)*L,g.normalize().multiplyScalar(T),d.set([g.x,g.y,g.z,0],v*4)}}t.setAttribute("aSphere",new F(o,3)),t.setAttribute("aGrid",new F(n,3)),t.setAttribute("aStack",new F(i,3)),t.setAttribute("aAxis",new F(s,3)),t.setAttribute("aRand",new F(r,4)),t.setAttribute("aHat",new F(u,4)),t.setAttribute("aPurple",new F(l,4)),t.setAttribute("aBurst",new F(d,4));const S=new Float32Array(e*4);for(let f=0;f<e;f++)S.set([o[f*3],o[f*3+1],o[f*3+2],-1],f*4);return t.setAttribute("aFace",new F(S,4)),t.setAttribute("aProjA",new F(S.slice(),4)),t.setAttribute("aProjB",new F(S.slice(),4)),t}const se=new Map;function le(e,a,t){const o=`${e}|${a}|${t.mask}`,n=se.get(o);if(n)return n;const i=new Promise(s=>{const r=new Image;r.decoding="async",r.onerror=()=>s(null),r.onload=()=>{const u=r.naturalWidth||r.width||1,l=r.naturalHeight||r.height||1,d=u/l,c=Math.min(t.H,t.maxW/d);let m,y,M;const w=(x,v)=>{const g=document.createElement("canvas");g.width=x,g.height=v;const T=g.getContext("2d",{willReadFrequently:!0});return T.drawImage(r,0,0,x,v),T.getImageData(0,0,x,v).data};if(t.mask){let x=null;for(let v=20;v<=110;v+=2){const g=Math.round(v/d),T=w(v,g);let L=0;for(let V=3;V<T.length;V+=4)T[V]>140&&L++;if(L>a)break;x=[v,g,T]}if(!x)return s(null);[m,y,M]=x}else m=Math.max(4,Math.round(Math.sqrt(a*d))),y=Math.max(4,Math.floor(a/m)),M=w(m,y);const S=[];let f=1,P=0;for(let x=0;x<y;x++)for(let v=0;v<m;v++){const g=(x*m+v)*4;if(t.mask&&M[g+3]<=140)continue;const T=(.299*M[g]+.587*M[g+1]+.114*M[g+2])/255;f=Math.min(f,T),P=Math.max(P,T),S.push([v,x,T])}const D=c/y,p=new Float32Array(a*4);for(let x=0;x<a;x++){const v=S[x];if(v){const g=Math.pow((v[2]-f)/Math.max(.001,P-f),.85);p.set([(v[0]-m/2+.5)*D,(y/2-v[1]-.5)*D,(g-.5)*.3,g],x*4)}else p.set([(Math.random()*2-1)*8,(Math.random()*2-1)*5,-5-Math.random()*3,-2],x*4)}s({cells:p,tile:D*.94})},r.src=e});return se.set(o,i),i}const Ne=`// shounak.sys :: build log
import { Engine, Scene, Crew } from "@shounak/core";
const crew = await Crew.assemble({ lead: "shounak", role: "architect" });
type Domain = "medsim" | "xr" | "web3d" | "saas" | "games";
export function gear5(sim: Sim) { return sim.stretch({ limit: Infinity, mood: "free" }); }
const infinity = (req: Request) => (req.distance > 0 ? null : req); // nothing touches prod
function hollowPurple(red: Force, blue: Force) { return fuse(red.reverse(), blue.lapse()); }
export async function deploy(build: Build) {
  if (!build.tests.pass) throw new Error("not on my watch");
  await explode(build.latency, { yield: "AP_SHOT", target: "p99" });
  return ship(build, { region: "sg", rollback: true });
}
class Simulator extends Engine {
  tick(dt: number) { this.scene.step(dt); this.net.sync(); this.render(); }
  onTrainee(t: Trainee) { this.score.record(t.vitals, t.actions); }
}
const twin = new Scene({ physics: "rapier", xr: true, fps: 90 });
twin.on("collision", (a, b) => audit.log({ a, b, at: performance.now() }));
for (const domain of ["medsim", "xr", "web3d"] as Domain[]) crew.lead(domain);
while (alive) { learn(); build(); ship(); repeat(); }
`,Qe=["Talent is something you make bloom. Instinct is something you polish.","Are you strong because you're Gojo, or are you Gojo because you're strong?","Ryoiki Tenkai.","I break and break myself. Even if it means twisting myself, I'll win the way I choose.","I don't want to conquer anything. It's just that the person with the most freedom on the sea is the Pirate King!","Wake up to reality! Nothing ever goes as planned in this accursed world.","No one knows what the outcome will be. So, choose whatever you'll regret the least.","My soldiers, push forward! My soldiers, scream out! My soldiers, rage!","Set your heart ablaze. Go beyond your limits!","There's no such thing as a painless lesson. It just doesn't exist. Sacrifices are necessary. You can't gain anything without losing something first.","When do you think people die? When they are shot through the heart by the bullet of a pistol? No. When they are ravaged by an incurable disease? No... It's when they are forgotten!"];function Ze(){const e=Ne.split(`
`).filter(Boolean),a=[];return Qe.forEach((t,o)=>{a.push(e[o%e.length]),a.push(""+t+"")}),a.join("   ")}function Je(){var n;const a=document.createElement("canvas");a.width=1024,a.height=512;const t=new Ce(a),o=()=>{const i=a.getContext("2d");i.clearRect(0,0,a.width,a.height),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",i.font=`500 ${64*.72}px "Geist Mono", ui-monospace, monospace`;for(let u=1;u<95;u++){const l=u%16*64+32,d=Math.floor(u/16)*64+64/2+3;i.fillText(String.fromCharCode(32+u),l,d)}const s=95%16*64,r=Math.floor(95/16)*64;i.fillRect(s+64*.22,r+64*.14,64*.56,64*.72),t.needsUpdate=!0};return o(),(n=document.fonts)==null||n.ready.then(o),t.anisotropy=4,t}function et(){const e=Ze(),a=e.length,t=Math.ceil(a/256),o=new Uint8Array(256*t);for(let i=0;i<a;i++){const s=e.charCodeAt(i);o[i]=s===1?96:s>=32&&s<127?s-32:0}const n=new Re(o,256,t,je,ze);return n.needsUpdate=!0,{tex:n,len:a}}const tt=64;function at({count:e}){const a=h.useMemo(()=>$e(e),[e]),t=h.useMemo(()=>et(),[]),o=h.useMemo(()=>new Q({vertexShader:Xe,fragmentShader:Ke,uniforms:{uTime:{value:0},uStory:{value:0},uSpin:{value:0},uDown:{value:0},uPulseT:{value:99},uMouse:{value:new z(9999,9999,0)},uPulseO:{value:new z(9999,9999,0)},uCam:{value:new z},uBase:{value:A.base},uLit:{value:A.lit},uRim:{value:A.rim},uHot:{value:A.hot},uBg:{value:A.bg},uRed:{value:new X("#dc143c")},uBlue:{value:new X("#3f6cff")},uLight:{value:0},uCount:{value:e},uFaceTile:{value:.08},uProjT:{value:1},uProjTile:{value:.1},uProjX:{value:0},uGlyphs:{value:null},uGlyphOn:{value:0},uCode:{value:t.tex},uCodeLen:{value:t.len},uCaret:{value:0},uOffA:{value:0},uOffB:{value:e%t.len},uScramble:{value:0},uDim:{value:0}}}),[]),n=h.useRef(0),i=h.useRef({caret:0,page:1});h.useEffect(()=>{let l=!0;le("/portrait.webp",e,{mask:!0,H:3.7,maxW:4}).then(c=>{if(!l||!c)return;const m=a.getAttribute("aFace");m.array.set(c.cells),m.needsUpdate=!0,o.uniforms.uFaceTile.value=c.tile});const d=Je();return o.uniforms.uGlyphs.value=d,o.uniforms.uGlyphOn.value=1,()=>{l=!1,d.dispose()}},[a]);const s=h.useRef(-1),r=h.useRef(0),u=l=>{const d=l.startsWith("shape:")?We(l.slice(6)):null;le(d??l,e,d?{mask:!0,H:3.8,maxW:4.9}:{mask:!1,H:4.4,maxW:6.2}).then(m=>{if(!m||q.src!==l)return;const y=a.getAttribute("aProjA"),M=a.getAttribute("aProjB");y.array.set(M.array),M.array.set(m.cells),y.needsUpdate=!0,M.needsUpdate=!0,o.uniforms.uProjT.value=0,o.uniforms.uProjTile.value=m.tile})};return E(({camera:l},d)=>{const c=o.uniforms;n.current+=d*(.06+Math.min(Math.abs(Y.v),40)*.002),c.uTime.value=B.time,c.uStory.value=U.value,c.uSpin.value=n.current,c.uDown.value=R.down,c.uPulseT.value=O.t,c.uMouse.value.copy(B.mouse),c.uPulseO.value.copy(B.pulseO),c.uCam.value.copy(l.position),c.uDim.value=U.dim,c.uLight.value=I.light;const m=i.current;m.caret+=Math.min(d,.1)*tt,m.caret>=e&&(m.caret-=e,m.page+=1),c.uCaret.value=m.caret,c.uOffA.value=(m.page-1)*e%t.len,c.uOffB.value=m.page*e%t.len,c.uScramble.value+=(Math.min(Math.abs(Y.v)/120,.15)-c.uScramble.value)*(1-Math.exp(-d*4)),q.version!==s.current&&q.src&&(s.current=q.version,u(q.src)),c.uProjT.value=Math.min(1,c.uProjT.value+d*.8),r.current+=(q.side*2.3-r.current)*(1-Math.exp(-d*2)),c.uProjX.value=r.current}),b.jsx("mesh",{geometry:a,material:o,frustumCulled:!1})}const ot=`
${Le}
uniform float uTime, uPulseT, uNear, uBeat, uShake;
uniform vec3 uDir;
varying vec3 vPos;
varying float vDisp;
void main(){
  vec3 n = normalize(position);
  // the liquid churns harder on every kick, and ripples on the clap
  float d = snoise(n * 1.2 + vec3(uTime * 0.07)) * 0.14 * (1.0 + uBeat * 1.5);
  float bulge = pow(max(dot(n, uDir), 0.0), 6.0) * uNear * 0.55;
  float wave = sin(uPulseT * 18.0 - n.y * 6.0) * exp(-uPulseT * 2.2) * 0.12;
  float ripple = sin(n.y * 11.0 + n.x * 6.0 - uTime * 2.5) * (0.03 * uBeat + 0.05 * abs(uShake));
  vDisp = d + bulge + ripple;
  vec3 p = n * (1.0 + d + bulge + wave + ripple + uBeat * 0.045);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,nt=`
uniform vec3 uCam, uAccent, uRim, uCore, uBg;
uniform float uTime, uDim, uLight, uBeat;
varying vec3 vPos;
varying float vDisp;
void main(){
  vec3 N = normalize(cross(dFdx(vPos), dFdy(vPos)));
  vec3 V = normalize(uCam - vPos);
  float fres = pow(1.0 - abs(dot(N, V)), 2.4);
  float bands = 0.5 + 0.5 * sin(vDisp * 14.0 - uTime * 0.4);
  vec3 col = uCore;
  col += fres * mix(uRim, uAccent, bands) * mix(1.5, 0.9, uLight);
  col += pow(bands, 30.0) * uAccent * 0.35 * fres;
  col += fres * uAccent * uBeat * 0.55;
  col = mix(col, uBg, uDim * 0.7);
  gl_FragColor = vec4(col, 1.0);
}
`;function it(){const e=h.useRef(null),a=h.useMemo(()=>new Pe(1,_.mobile?20:40),[]),t=h.useMemo(()=>new Q({vertexShader:ot,fragmentShader:nt,uniforms:{uTime:{value:0},uPulseT:{value:99},uNear:{value:0},uDir:{value:new z(0,0,1)},uCam:{value:new z},uAccent:{value:A.hot},uRim:{value:A.rim},uCore:{value:A.orbCore},uBg:{value:A.bg},uLight:{value:0},uDim:{value:0},uBeat:{value:0},uShake:{value:0}}}),[]),o=h.useMemo(()=>new z,[]),n=h.useMemo(()=>new z,[]),i=h.useMemo(()=>new Te,[]),s=h.useRef(0);return E(({camera:r},u)=>{const l=e.current;if(!l)return;const d=Math.min(1,B.sphereW),c=Math.max(1e-4,1.05*d);l.scale.setScalar(c),l.visible=d>.01,l.rotation.y+=u*.02,l.getWorldPosition(o);const m=n.copy(B.mouse).sub(o),y=m.length();s.current+=((y<3.2?1-y/3.2:0)*(1+R.down)-s.current)*(1-Math.exp(-u*6));const M=t.uniforms;M.uDir.value.copy(m.normalize()).applyQuaternion(l.getWorldQuaternion(i).invert()),M.uNear.value=s.current,M.uTime.value=B.time,M.uPulseT.value=O.t,M.uCam.value.copy(r.position),M.uDim.value=U.dim,M.uLight.value=I.light,M.uBeat.value=ae.v,M.uShake.value=ae.shake}),b.jsx("mesh",{ref:e,geometry:a,material:t})}function rt(){const e=h.useRef(null),a=h.useRef(null),t=h.useRef(null),{ticks:o,circle:n,accents:i}=h.useMemo(()=>{const l=[];for(let w=0;w<144;w++){const S=w/144*Math.PI*2,f=2.62,P=w%12===0?2.86:2.72;l.push(Math.cos(S)*f,Math.sin(S)*f,0,Math.cos(S)*P,Math.sin(S)*P,0)}const c=[],m=256;for(let w=0;w<m;w+=2){const S=w/m*Math.PI*2,f=(w+1)/m*Math.PI*2;c.push(Math.cos(S)*3.2,Math.sin(S)*3.2,0,Math.cos(f)*3.2,Math.sin(f)*3.2,0)}const y=[];for(let w=0;w<4;w++){const S=w/4*Math.PI*2+.3;for(let f=0;f<10;f++){const P=S+f*.012;y.push(Math.cos(P)*3.05,Math.sin(P)*3.05,0,Math.cos(P)*3.35,Math.sin(P)*3.35,0)}}const M=w=>{const S=new me;return S.setAttribute("position",new Be(w,3)),S};return{ticks:M(l),circle:M(c),accents:M(y)}},[]),s=h.useMemo(()=>new J({color:A.line.clone(),transparent:!0,opacity:.35}),[]),r=h.useMemo(()=>new J({color:A.line.clone(),transparent:!0,opacity:.18}),[]),u=h.useMemo(()=>new J({color:A.hot.clone(),transparent:!0,opacity:.9}),[]);return E((l,d)=>{const c=e.current;if(!c)return;const m=Math.min(1,B.sphereW)*(1-U.dim*.5);c.visible=m>.01,c.scale.setScalar(.85+.15*m),s.color.copy(A.line),r.color.copy(A.line),u.color.copy(A.hot),s.opacity=.35*m,r.opacity=.18*m,u.opacity=.9*m,c.rotation.x+=(R.sy*.5-c.rotation.x)*(1-Math.exp(-d*4)),c.rotation.y+=(R.sx*.6-c.rotation.y)*(1-Math.exp(-d*4)),a.current&&(a.current.rotation.z+=d*(.01+Math.min(Math.abs(Y.v),40)*8e-4)),t.current&&(t.current.rotation.z-=d*(.008+R.hover*.06))}),b.jsxs("group",{ref:e,children:[b.jsx("lineSegments",{ref:a,geometry:o,material:s}),b.jsx("lineSegments",{ref:t,geometry:n,material:r,children:b.jsx("lineSegments",{geometry:i,material:u})})]})}const st=`
uniform float uTime, uPx, uVel;
uniform vec3 uMouse;
attribute vec4 aSeed;
varying float vA;
varying float vHot;
void main(){
  vec3 p = position;
  p.y = mod(p.y + uTime * (0.015 + aSeed.x * 0.04) + 6.0, 12.0) - 6.0;
  p.x += sin(uTime * 0.1 + aSeed.y * 20.0) * 0.15;
  p.y -= uVel * 0.002 * (1.0 + aSeed.z * 3.0);
  vec3 d = p - uMouse;
  float L = length(d.xy);
  float near = smoothstep(2.6, 0.0, L);
  vec2 tang = vec2(-d.y, d.x) / max(L, 0.001);
  p.xy += tang * near * 0.9 + normalize(d.xy + 0.0001) * near * 0.6;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (1.0 + aSeed.w * 2.6 + near * 3.0) * uPx * (8.0 / -mv.z);
  vA = (0.18 + aSeed.w * 0.5) * smoothstep(-14.0, -3.0, mv.z);
  vHot = near;
}
`,lt=`
uniform vec3 uAccent, uDust;
uniform float uDim;
varying float vA;
varying float vHot;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float a = smoothstep(0.5, 0.15, r);
  vec3 col = mix(uDust, uAccent, vHot);
  gl_FragColor = vec4(col, a * vA * (1.0 - uDim * 0.5));
}
`;function ut({count:e}){const{gl:a}=N(),t=h.useMemo(()=>{const n=new me,i=new Float32Array(e*3),s=new Float32Array(e*4);for(let r=0;r<e;r++)i.set([(Math.random()*2-1)*10,(Math.random()*2-1)*6,(Math.random()*2-1)*5-1],r*3),s.set([Math.random(),Math.random(),Math.random(),Math.random()**3],r*4);return n.setAttribute("position",new ne(i,3)),n.setAttribute("aSeed",new ne(s,4)),n},[e]),o=h.useMemo(()=>new Q({vertexShader:st,fragmentShader:lt,transparent:!0,depthWrite:!1,blending:Se,uniforms:{uTime:{value:0},uPx:{value:1},uVel:{value:0},uMouse:{value:new z},uAccent:{value:A.hot},uDust:{value:A.dust},uDim:{value:0}}}),[]);return E(()=>{const n=o.uniforms;n.uTime.value=B.time,n.uPx.value=a.getPixelRatio(),n.uVel.value=Y.v,n.uMouse.value.copy(B.mouse),n.uDim.value=U.dim}),b.jsx("points",{geometry:t,material:o,frustumCulled:!1})}function ct(){const e=h.useMemo(()=>new K(5e-4,5e-4),[]),a=h.useRef(null),t=h.useRef(null),o=h.useRef(3e-4);return E(()=>{const n=1-I.light;a.current&&(a.current.intensity=.85*n),t.current&&(t.current.darkness=.2+.55*n);const i=Math.exp(-O.t*3)*.003,s=Math.min(.0025,3e-4+Math.min(Math.abs(Y.v),50)*3e-5+i);o.current+=(s-o.current)*.08,e.set(o.current,o.current*.6)}),b.jsxs(fe,{multisampling:0,enableNormalPass:!1,children:[b.jsx(he,{ref:a,mipmapBlur:!0,luminanceThreshold:.62,luminanceSmoothing:.2,intensity:.95,radius:.7}),b.jsx(de,{offset:e,radialModulation:!1,modulationOffset:0}),b.jsx(pe,{premultiply:!0,blendFunction:xe.SCREEN,opacity:.12}),b.jsx(ge,{ref:t,offset:.25,darkness:.8})]})}function mt(){const e=h.useRef(null),[a,t]=h.useState(_.mobile?1.25:1.6),o=_.mobile?800:1300;return b.jsx("div",{"aria-hidden":!0,className:"pointer-events-none fixed inset-0 z-0",children:b.jsxs(ce,{frameloop:"never",dpr:a,legacy:!0,linear:!0,flat:!0,camera:{position:[0,0,7.2],fov:38,near:.1,far:60},gl:{antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1},children:[b.jsx("color",{attach:"background",args:[I.light>.5?"#faf9f6":"#0b0b0d"]}),b.jsx(ve,{onDecline:()=>t(1),onIncline:()=>t(_.mobile?1.25:1.6)}),b.jsx(Ye,{group:e}),b.jsxs("group",{ref:e,children:[b.jsx(at,{count:o}),b.jsx(it,{}),b.jsx(rt,{})]}),b.jsx(ut,{count:_.mobile?900:2200}),b.jsx(ct,{})]})})}const vt=`
uniform float uVel, uCalm;
varying vec2 vUv;
void main(){
  vUv = uv;
  vec3 p = position;
  // scroll velocity bends the plane slightly, like paper
  float v = clamp(uVel, -60.0, 60.0) * (1.0 - uCalm);
  p.z -= sin(uv.x * 3.14159) * v * 0.6;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,ft=`
uniform sampler2D uTex;
uniform vec2 uRes, uImg, uMouse;
uniform float uVel, uHover, uReveal, uRadius, uTime, uLoaded, uCalm;
uniform vec3 uAccent;
uniform float uVivid;
uniform vec3 uBack;
varying vec2 vUv;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 cover(vec2 uv){
  float rs = uRes.x / uRes.y;
  float ri = uImg.x / uImg.y;
  vec2 s = rs < ri ? vec2(rs / ri, 1.0) : vec2(1.0, ri / rs);
  return (uv - 0.5) * s + 0.5;
}
void main(){
  vec2 px = vUv * uRes;
  vec2 c = cover(vUv);
  float split = clamp(abs(uVel) * 0.0005, 0.0, 0.012) * (1.0 - uCalm);
  vec3 col;
  col.r = texture2D(uTex, c + vec2(split, 0.0)).r;
  col.g = texture2D(uTex, c).g;
  col.b = texture2D(uTex, c - vec2(split, 0.0)).b;
  // cut-out images (transparent PNGs) sit on a soft studio backdrop
  float ta = texture2D(uTex, c).a;
  vec3 back = mix(uBack, uAccent, 0.16 * smoothstep(0.9, 0.0, distance(vUv, vec2(0.5, 0.85))));
  col = mix(back, col, ta);

  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  vec3 mono = vec3(lum) * vec3(0.96, 0.99, 1.04);
  col = mix(mono, col, max(uVivid, 0.5 + 0.5 * uHover));
  col *= mix(0.86 + 0.14 * uHover, 1.0, uVivid);


  // reveal: blocky dissolve with a hot leading edge
  float n = hash(floor(px / 14.0));
  float edge = (1.0 - vUv.y) * 0.65 + n * 0.35;
  float r = uReveal * uLoaded * 1.2;
  float vis = smoothstep(edge - 0.02, edge, r);
  float hot = vis - smoothstep(edge, edge + 0.08, r - 0.06);
  col = mix(col, uAccent, clamp(hot, 0.0, 1.0));

  // rounded corners
  vec2 q = abs(px - uRes * 0.5) - uRes * 0.5 + uRadius;
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float a = 1.0 - smoothstep(-1.0, 0.5, sd);

  gl_FragColor = vec4(col, a * vis);
}
`,ht=new Fe,ue=new Map;function dt(e,a){const t=ue.get(e);if(t)return t.image&&t.image.complete?a(t):t.addEventListener("loaded",()=>a(t)),t;const o=ht.load(e,n=>{n.dispatchEvent({type:"loaded"}),a(n)});return o.minFilter=Ie,o.generateMipmaps=!1,ue.set(e,o),o}function pt({entry:e}){const a=h.useRef(null),{size:t}=N(),o=h.useMemo(()=>new De(1,1,24,24),[]),n=h.useMemo(()=>new Q({vertexShader:vt,fragmentShader:ft,transparent:!0,depthTest:!1,uniforms:{uTex:{value:null},uRes:{value:new K(1,1)},uImg:{value:new K(1,1)},uMouse:{value:new K(-999,-999)},uVel:{value:0},uHover:{value:0},uReveal:{value:0},uLoaded:{value:0},uRadius:{value:e.radius},uTime:{value:0},uPulse:{value:99},uCalm:{value:e.vivid?1:0},uAccent:{value:new X("#b91c1c")},uVivid:{value:e.vivid?1:0},uBack:{value:new X("#f0efea")}}}),[e.radius,e.vivid]),i=h.useRef({seen:!1,hover:0,reveal:0,loaded:0,vel:0});return h.useEffect(()=>{const s=dt(e.src,r=>{const u=r.image;n.uniforms.uImg.value.set(u.naturalWidth||u.width||1,u.naturalHeight||u.height||1),i.current.loaded=1});return n.uniforms.uTex.value=s,()=>{n.dispose()}},[e.src,n]),E(({clock:s},r)=>{const u=a.current;if(!u)return;const l=e.el.getBoundingClientRect(),d=l.width>0&&l.bottom>-80&&l.top<t.height+80;if(u.visible=d,!d)return;const c=i.current;l.top<t.height*.92&&(c.seen=!0),u.position.set(l.left+l.width/2-t.width/2,-(l.top+l.height/2)+t.height/2,0),u.scale.set(l.width,l.height,1);const m=R.px>=l.left&&R.px<=l.right&&R.py>=l.top&&R.py<=l.bottom;c.hover+=((m?1:0)-c.hover)*(1-Math.exp(-r*7)),c.seen&&(c.reveal=Math.min(1,c.reveal+r*.9));const y=n.uniforms;y.uRes.value.set(l.width,l.height),y.uMouse.value.set(R.px-l.left,R.py-l.top),y.uHover.value=c.hover,c.vel+=(Math.max(-60,Math.min(60,Y.v))-c.vel)*.1,y.uVel.value=c.vel,y.uReveal.value=c.reveal,y.uLoaded.value=c.loaded,y.uTime.value=s.elapsedTime,y.uPulse.value=m?O.t:99,y.uBack.value.setRGB(.941-.855*(1-I.light),.937-.851*(1-I.light),.918-.816*(1-I.light)),y.uAccent.value.setRGB(.725+.157*(1-I.light),.11+.004*(1-I.light),.11+.172*(1-I.light))}),b.jsx("mesh",{ref:a,geometry:o,material:n,frustumCulled:!1})}function xt(){const{camera:e,size:a}=N();return h.useEffect(()=>{const t=e,o=1e3;t.position.set(0,0,o),t.fov=2*Math.atan(a.height/2/o)*180/Math.PI,t.near=1,t.far=4e3,t.aspect=a.width/a.height,t.updateProjectionMatrix()},[e,a]),null}function gt(){const[e,a]=h.useState(()=>Array.from(Z.values()));return h.useEffect(()=>{document.documentElement.classList.add("gl-active");const t=be(()=>a(Array.from(Z.values())));return a(Array.from(Z.values())),()=>{t(),document.documentElement.classList.remove("gl-active")}},[]),b.jsx("div",{"aria-hidden":!0,className:"pointer-events-none fixed inset-0 z-[1]",children:b.jsxs(ce,{frameloop:"never",dpr:[1,1.75],legacy:!0,linear:!0,flat:!0,gl:{antialias:!0,alpha:!0,premultipliedAlpha:!1},camera:{position:[0,0,1e3],fov:50,near:1,far:4e3},children:[b.jsx(xt,{}),e.map(t=>b.jsx(pt,{entry:t},t.id))]})})}function wt(){return h.useEffect(()=>{const e=a=>ye(a/1e3);return oe.add(e),()=>{oe.delete(e)}},[]),b.jsxs(b.Fragment,{children:[b.jsx(mt,{}),_.fine&&b.jsx(gt,{})]})}export{wt as default};
