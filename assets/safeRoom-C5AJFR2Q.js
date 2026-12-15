import{l as ze,d as Ae,W as mt,L as je,H as vt,k as Le,b0 as Ye,b1 as He,G as Qe,m as be,Y as ht,V as q,B as xt,n as De,b2 as gt,Q as bt,c as ge,b3 as $e,v as yt,aH as Ee,aF as Mt,aG as wt,aM as Je,S as et,P as tt,M as ot,t as qe,K as St,aO as Pt}from"./engine-3iYWbElK.js";function nt(o){return o==="01_zarechnaya"?"./light/charts.json":`./light/${o}/charts.json`}function Rt(o){if(!/^0[1-5]_[a-z0-9_]+$/.test(o?.id)||Number(o.id.slice(0,2))!==o.index||!o.displayName||!o.qaCameras?.hero||typeof o.build!="function"||!o.guardBandConfig||!o.spawnPoints?.players?.length||o.giManifestUrl!==nt(o.id))throw new TypeError(`Invalid StationPackage: ${o?.id??"missing id"}`);return o}function Nt(o){const t={giManifestUrl:nt(o.id),...o};return Object.freeze(Rt(t))}function Bt(o,t){const s=new Set,i=new Set,n=new Set;o.removeFromParent(),o.traverse(e=>{if((e.isInstancedMesh||e.isLight)&&e.dispose?.(),e.geometry&&i.add(e.geometry),!e.material)return;const v=Array.isArray(e.material)?e.material:[e.material];for(const d of v)t.ownsMaterial(d)||s.add(d)});for(const e of s){for(const v of Object.values(e))v?.isTexture&&n.add(v);for(const v of Object.values(e.uniforms??{}))v.value?.isTexture&&n.add(v.value);e.dispose()}for(const e of n)t.ownsTexture(e)||e.dispose();for(const e of i)e.dispose();o.clear()}const Tt=31,le=10,kt=32,At=56,Ge=.004,Dt=new ze().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Et(o){let t=2166136261;for(let s=0;s<o.length;s++)t^=o.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}function at(o){let t=o>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function it(o,t){const{p1:s,p2:i,p3:n,p4:e}=t;return .84+.082*Math.sin(o*2+s)+.056*Math.cos(o*3+i)+.036*Math.sin(o*5+n)+.022*Math.cos(o*7+e)}function Ze(o,t){const{lobeConfig:s,normScale:i,gratePinches:n}=t;let e=it(o,s)*i;if(n&&n.length>0)for(let v=0;v<n.length;v++){const d=n[v];let r=o-d.angle;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;const u=Math.exp(-(r*r)/(2*d.width*d.width)),x=d.maxR;u>.001&&(e=Math.min(e,e*(1-u)+Math.min(e,x)*u))}return Math.min(1,Math.max(.25,e))}function Ie(o,t,s,i=[]){const n=o.name||`puddle_${t}`,e=Number(o.centerX),v=Number(o.centerZ),d=Math.max(.05,Number(o.radiusX)),r=Math.max(.05,Number(o.radiusZ)),u=Number.isFinite(o.y)?Number(o.y):s;let x=o.lobes;if(!x||typeof x.p1!="number"){const p=Et(n)^(t+1)*2654435761,P=at(p);x={p1:P()*Math.PI*2,p2:P()*Math.PI*2,p3:P()*Math.PI*2,p4:P()*Math.PI*2}}let g=.001;for(let p=0;p<256;p++){const P=p/256*Math.PI*2,a=it(P,x);a>g&&(g=a)}const h=.992/g,S=[];if(i.length)for(const p of i){const P=[[p.minX,p.minZ],[p.maxX,p.minZ],[p.minX,p.maxZ],[p.maxX,p.maxZ],[.5*(p.minX+p.maxX),.5*(p.minZ+p.maxZ)]];let a=1/0,c=0;for(const[l,y]of P){const R=(l-e)/d,w=(y-v)/r,T=Math.hypot(R,w);T<a&&(a=T,c=Math.atan2(w,R))}a<1.03&&S.push({angle:c,width:.34,maxR:Math.max(.28,a-.045)})}return{name:n,centerX:e,centerZ:v,radiusX:d,radiusZ:r,y:u,lobes:{...x},lobeConfig:x,normScale:h,gratePinches:S}}function rt(o,t,s){const i=(o-s.centerX)/s.radiusX,n=(t-s.centerZ)/s.radiusZ,e=Math.hypot(i,n);if(e>1)return-(e-1);if(e<1e-6)return 1;const v=Math.atan2(n,i),d=Ze(v,s);return e<=d?1-e/d:-(e-d)}function Ut(o,t=[]){const s=o.map((i,n)=>Ie(i,n,0,t));return(i,n)=>{for(const e of s)if(rt(i,n,e)>=0)return!0;return!1}}function Ke(o){const t=kt,s=At,i=1+t*s,n=new Float32Array(i*3),e=new Float32Array(i*3),v=new Float32Array(i*2),d=new Float32Array(i),r=[];n[0]=o.centerX,n[1]=o.y,n[2]=o.centerZ,e[0]=0,e[1]=1,e[2]=0,v[0]=.5,v[1]=.5,d[0]=1;let u=1;for(let g=1;g<=t;g++){const h=g/t,S=1-h;for(let p=0;p<s;p++){const P=p/s*Math.PI*2,a=Ze(P,o),c=h*a,l=Math.cos(P),y=Math.sin(P),R=o.centerX+l*c*o.radiusX,w=o.centerZ+y*c*o.radiusZ;n[u*3]=R,n[u*3+1]=o.y,n[u*3+2]=w,e[u*3]=0,e[u*3+1]=1,e[u*3+2]=0,v[u*2]=.5+.5*l*c,v[u*2+1]=.5+.5*y*c,d[u]=S,u++}}for(let g=0;g<s;g++){const h=(g+1)%s;r.push(0,1+h,1+g)}for(let g=1;g<t;g++){const h=1+(g-1)*s,S=1+g*s;for(let p=0;p<s;p++){const P=(p+1)%s,a=h+p,c=h+P,l=S+p,y=S+P;r.push(a,c,y),r.push(a,y,l)}}const x=new xt;return x.setAttribute("position",new De(n,3)),x.setAttribute("normal",new De(e,3)),x.setAttribute("uv",new De(v,2)),x.setAttribute("aEdgeDist",new De(d,1)),x.setIndex(r),x.computeBoundingBox(),x.computeBoundingSphere(),x}const zt=`
#include <fog_pars_vertex>

attribute float aEdgeDist;
uniform mat4 uTextureMatrix;

varying float vEdgeDist;
varying vec3 vWorldPos;
varying vec4 vReflectCoord;

void main() {
  vEdgeDist = aEdgeDist;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  vReflectCoord = uTextureMatrix * worldPos;

  vec4 mvPosition = viewMatrix * worldPos;
  gl_Position = projectionMatrix * mvPosition;

  #include <fog_vertex>
}
`,Wt=`
#include <fog_pars_fragment>

uniform sampler2D tReflect;
uniform float uTime;
uniform float uReflectionsEnabled;
uniform vec2 uTexelSize;
uniform vec3 uWaterTint;
uniform float uOilSheen;
uniform vec2 uGlintCenter;
uniform vec3 uGlintColor;
uniform vec4 uRipples[${le}];

varying float vEdgeDist;
varying vec3 vWorldPos;
varying vec4 vReflectCoord;

void main() {
  vec2 p = vWorldPos.xz;

  // Subtle ambient micro-ripple shimmer from station air drafts
  float phaseA = p.x * 11.3 + uTime * 1.15;
  float phaseB = p.y * 9.7 - uTime * 0.92;
  float phaseC = (p.x + p.y) * 16.4 - uTime * 1.38;
  float phaseD = (p.x - p.y) * 13.1 + uTime * 1.04;

  vec2 rippleGrad = vec2(
    cos(phaseA) * cos(phaseB) * 11.3 + cos(phaseC) * 8.2 + cos(phaseD) * 6.5,
    -sin(phaseA) * sin(phaseB) * 9.7 + cos(phaseC) * 8.2 - cos(phaseD) * 6.5
  ) * 0.000045;

  // Expanding concentric drip ripples
  for (int i = 0; i < ${le}; i++) {
    vec4 rip = uRipples[i];
    float strength = rip.w;
    float age = uTime - rip.z;
    if (strength > 0.0 && age >= 0.0 && age < 3.6) {
      vec2 delta = p - rip.xy;
      float dist = length(delta);
      if (dist > 0.002 && dist < 2.2) {
        float waveFront = age * 0.50;
        float envelope = (1.0 - smoothstep(waveFront - 0.06, waveFront + 0.14, dist))
                       * exp(-dist * 1.8)
                       * exp(-age * 1.35);
        float phase = dist * 30.0 - age * 15.0;
        float ring = sin(phase) * envelope * strength;
        float dRing = cos(phase) * 30.0 * envelope * strength;
        rippleGrad += (delta / dist) * ((dRing - ring * 1.8) * 0.00062);
      }
    }
  }

  vec3 N = normalize(vec3(-rippleGrad.x * 2.4, 1.0, -rippleGrad.y * 2.4));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(dot(N, V), 0.0, 1.0);

  // Schlick Fresnel for water (F0 = 0.02)
  float F = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

  // Project onto planar reflection render target with 5-tap micro-roughness blur
  vec2 baseUV = vReflectCoord.xy / max(vReflectCoord.w, 1e-4);
  vec2 distortUV = baseUV + rippleGrad * (0.32 + 0.38 * (1.0 - NdotV));
  vec2 blurStep = uTexelSize * 0.85;

  vec3 refl = vec3(0.0);
  refl += texture2D(tReflect, clamp(distortUV, vec2(0.002), vec2(0.998))).rgb * 0.60;
  refl += texture2D(tReflect, clamp(distortUV + vec2(blurStep.x, 0.0), vec2(0.002), vec2(0.998))).rgb * 0.10;
  refl += texture2D(tReflect, clamp(distortUV - vec2(blurStep.x, 0.0), vec2(0.002), vec2(0.998))).rgb * 0.10;
  refl += texture2D(tReflect, clamp(distortUV + vec2(0.0, blurStep.y), vec2(0.002), vec2(0.998))).rgb * 0.10;
  refl += texture2D(tReflect, clamp(distortUV - vec2(0.0, blurStep.y), vec2(0.002), vec2(0.998))).rgb * 0.10;

  // Fallback reflected vault/breach sky gradient when reflections are toggled off
  vec3 R = reflect(-V, N);
  float upMix = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 fallbackRefl = mix(vec3(0.013, 0.017, 0.021), vec3(0.075, 0.090, 0.105), pow(upMix, 1.7));
  vec2 breachDelta = p - uGlintCenter;
  float breachGlow = exp(-0.16 * dot(breachDelta, breachDelta));
  fallbackRefl += uGlintColor * breachGlow * max(R.y, 0.0);

  vec3 reflectedColor = mix(fallbackRefl, refl, uReflectionsEnabled);

  // Submerged dark wet granite absorption tint + soft meniscus edge feathering
  vec3 baseWaterTint = uWaterTint;
  if (uOilSheen > 0.0) {
    float phase = p.x * 9.0 + p.y * 5.0 + uTime * 0.18 + NdotV * 5.0;
    baseWaterTint += (vec3(0.023) + 0.012 * cos(phase + vec3(0.0, 2.1, 4.2))) * uOilSheen;
  }
  float bankNoise = 0.055 * sin(p.x * 17.0 + p.y * 5.0) * sin(p.y * 22.0 - p.x * 7.0);
  float edgeMask = smoothstep(0.016, 0.23 + bankNoise, vEdgeDist);

  // Deepen the continuous water film without boosting its Fresnel reflectance.
  // Wet granite in the floor shader carries the transition outside this surface.
  float surfaceAlpha = mix(0.67, 0.97, F);
  vec3 col = mix(baseWaterTint, reflectedColor, clamp(F / surfaceAlpha, 0.0, 1.0));
  float alpha = edgeMask * surfaceAlpha;

  gl_FragColor = vec4(col, alpha);

  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ft=`
#include <fog_pars_vertex>

attribute float aEdgeDist;

varying float vEdgeDist;
varying vec3 vWorldPos;

void main() {
  vEdgeDist = aEdgeDist;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;

  vec4 mvPosition = viewMatrix * worldPos;
  gl_Position = projectionMatrix * mvPosition;

  #include <fog_vertex>
}
`,_t=`
#include <fog_pars_fragment>

uniform float uTime;
uniform vec3 uWaterTint;
uniform float uOilSheen;
uniform vec2 uGlintCenter;
uniform vec3 uGlintColor;
uniform vec4 uRipples[${le}];

varying float vEdgeDist;
varying vec3 vWorldPos;

void main() {
  vec2 p = vWorldPos.xz;

  float phaseA = p.x * 13.7 + uTime * 0.95;
  float phaseB = p.y * 10.3 - uTime * 0.80;
  vec2 rippleGrad = vec2(
    cos(phaseA) * cos(phaseB) * 13.7,
    -sin(phaseA) * sin(phaseB) * 10.3
  ) * 0.00038;

  for (int i = 0; i < ${le}; i++) {
    vec4 rip = uRipples[i];
    float strength = rip.w;
    float age = uTime - rip.z;
    if (strength > 0.0 && age >= 0.0 && age < 3.6) {
      vec2 delta = p - rip.xy;
      float dist = length(delta);
      if (dist > 0.002 && dist < 2.0) {
        float waveFront = age * 0.50;
        float envelope = (1.0 - smoothstep(waveFront - 0.06, waveFront + 0.14, dist))
                       * exp(-dist * 1.9)
                       * exp(-age * 1.4);
        float phase = dist * 30.0 - age * 15.0;
        float dRing = cos(phase) * 30.0 * envelope * strength;
        rippleGrad += (delta / dist) * (dRing * 0.0011);
      }
    }
  }

  vec3 N = normalize(vec3(-rippleGrad.x * 2.2, 1.0, -rippleGrad.y * 2.2));
  vec3 V = normalize(cameraPosition - vWorldPos);
  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  float F = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

  // Dark oily rainwater vault/breach tint (no second planar reflection pass)
  vec3 R = reflect(-V, N);
  float upMix = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 vaultTint = mix(vec3(0.014, 0.017, 0.020), vec3(0.062, 0.070, 0.075), pow(upMix, 1.6));

  vec2 breachDelta = p - uGlintCenter;
  float breachScatter = exp(-0.07 * dot(breachDelta, breachDelta));
  vaultTint += uGlintColor * breachScatter * max(R.y, 0.0);

  // Subtle thin-film oil sheen modulation in dark track trough
  float oilBand = sin(p.x * 9.0 + p.y * 5.0 + uTime * 0.18) * 0.5 + 0.5;
  vec3 oilSheen = mix(vec3(0.015, 0.022, 0.025), vec3(0.028, 0.020, 0.032), oilBand);

  vec3 baseOily = uWaterTint + oilSheen * uOilSheen;
  float edgeMask = smoothstep(0.0, 0.30, vEdgeDist);

  float surfaceAlpha = mix(0.55, 0.96, F);
  vec3 col = mix(baseOily, vaultTint, clamp(F / surfaceAlpha, 0.0, 1.0));
  float alpha = edgeMask * surfaceAlpha;

  gl_FragColor = vec4(col, alpha);

  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Gt(o,t,s,i,n,e){if(s.copy(t).applyMatrix4(o.matrixWorldInverse),e.set(s.normal.x,s.normal.y,s.normal.z,s.constant),e.w>=-1e-4)return!1;const v=o.projectionMatrix,d=o.projectionMatrixInverse;d.copy(v).invert(),i.set(e.x>0?1:e.x<0?-1:0,e.y>0?1:e.y<0?-1:0,1,1),n.copy(i).applyMatrix4(d);const r=e.dot(n);if(!(r>1e-4))return!1;const u=2/r,x=v.elements;return x[2]=e.x*u,x[6]=e.y*u,x[10]=e.z*u+1,x[14]=e.w*u,!0}function Ot(o,t,s={}){const{profile:i={},puddleZones:n=i.puddleZones??[],trackPuddles:e=i.trackPuddles??[],grates:v=i.grates??[],platformY:d=i.platformY??0,trackBedY:r=i.trackBedY??d,includeTrackPuddles:u=!0,reflectionsEnabled:x=!0,resolutionScale:g=.5}=s,h=new Set(i.reflectionSkipNames??[]);let S=null,p=null;const P=[],a=(n??[]).map((f,m)=>Ie(f,m,d+Ge,v)),c=u?e.map((f,m)=>Ie(f,m,r+Ge)):[],l=a[0]?.y??d+Ge,y=new Ae(1280,720);t&&typeof t.getDrawingBufferSize=="function"&&t.getDrawingBufferSize(y);const R=Math.max(.125,Math.min(1,Number(g)||.5));let w=Math.max(2,Math.floor((y.x||1280)*R)),T=Math.max(2,Math.floor((y.y||720)*R));const W=new mt(w,T,{type:vt,minFilter:je,magFilter:je,depthBuffer:!0,generateMipmaps:!1});W.texture.name="PuddlePlanarReflection";const k=[];for(let f=0;f<le;f++)k.push(new ge(0,0,-100,0));let F=!!x,B=!!s.externalDripDriver,Y=0,V=0,H=!1,K=!1;const te=(f,m,D)=>({uWaterTint:{value:new q(...f??[.018,.021,.024])},uOilSheen:{value:m??0},uGlintCenter:{value:new Ae(...i.glint?.center??[0,0])},uGlintColor:{value:new q(...D??[0,0,0])}}),C=new Le({uniforms:Ye.merge([He.fog,{...te(i.tint,i.oilSheen,i.glint?.platform),tReflect:{value:null},uTextureMatrix:{value:new ze},uTime:{value:0},uReflectionsEnabled:{value:F?1:0},uTexelSize:{value:new Ae(1/w,1/T)},uRipples:{value:null}}]),vertexShader:zt,fragmentShader:Wt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!0,fog:!0});C.uniforms.uRipples.value=k,C.name="PlatformPuddleShader";const j=new Le({uniforms:Ye.merge([He.fog,{...te(i.trackTint,i.trackOilSheen,i.glint?.track),uTime:{value:0},uRipples:{value:null}}]),vertexShader:Ft,fragmentShader:_t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!0,fog:!0});j.uniforms.uRipples.value=k,j.name="TrackPuddleShader";const U=new Qe;U.name="StationPuddles";const me=[],oe=[],ye=new gt,M=new ze;for(const f of a){const m=Ke(f);me.push(m);const D=new be(m,C);D.name=`Puddle_${f.name}`,D.renderOrder=2,D.frustumCulled=!0,m.computeBoundingSphere(),m.computeBoundingBox(),oe.push(D),U.add(D)}for(const f of c){const m=Ke(f);me.push(m);const D=new be(m,j);D.name=`TrackPuddle_${f.name}`,D.renderOrder=2,D.frustumCulled=!0,U.add(D)}o&&o.add(U);const z=at(1463899218),ne=(i.dripEmitters??[]).filter(([f,m])=>Re(f,m));if(!i.dripEmitters&&a.length>0)for(const f of a)ne.push([f.centerX,f.centerZ,.9]);let ae=.6;const _=new ht,X=new q,ie=new q,re=new q,Me=new q,he=new q,we=new q,We=new $e(new q(0,1,0),-l),Se=new $e,ce=new ge,Fe=new ge,b=new ge,E=new Ae,I=new q,G=new bt;let ee=-1/0,ue=0,Xe=0,Ne=0;const Be=new ze,fe=new ge;function st(f){let m=1,D=1,O=0,Z=0;for(const J of oe){const{min:xe,max:A}=J.geometry.boundingBox;Be.multiplyMatrices(C.uniforms.uTextureMatrix.value,J.matrixWorld);let L=0;for(let $=0;$<8;$++){if(fe.set($&1?A.x:xe.x,$&2?A.y:xe.y,$&4?A.z:xe.z,1).applyMatrix4(Be),fe.w<=1e-4){L++;continue}const ke=fe.x/fe.w,pe=fe.y/fe.w;m=Math.min(m,ke),O=Math.max(O,ke),D=Math.min(D,pe),Z=Math.max(Z,pe)}if(L&&L!==8)return!1}if(m>O||D>Z)return!1;let N=.005;for(const J of k)J.w>0&&f-J.z<3.6&&(N+=.014*J.w*Math.exp(-1.35*Math.max(0,f-J.z)));const se=Math.max(0,Math.floor((m-N)*w)-2),Q=Math.max(0,Math.floor((D-N)*T)-2),de=Math.min(w,Math.ceil((O+N)*w)+2)-se,Te=Math.min(T,Math.ceil((Z+N)*T)+2)-Q;return de<=0||Te<=0?!1:(W.scissor.set(se,Q,de,Te),!0)}let Pe=!1;function Re(f,m){for(let D=0;D<a.length;D++)if(rt(f,m,a[D])>=0)return!0;return!1}function Ue(f,m,D=1){if(Pe)return!1;const O=Number(f),Z=Number(m),N=Number(D),se=Number.isFinite(O)?O:0,Q=Number.isFinite(Z)?Z:0,de=Math.max(.05,Math.min(2.5,Number.isFinite(N)?N:1));return k[V].set(se,Q,Y,de),ee=-1/0,V=(V+1)%le,!0}function lt(f){return F!==!!f&&(ee=-1/0),F=!!f,C.uniforms.uReflectionsEnabled.value=F?1:0,F}function ct(){return F}function ut(f,m,D,O=!1){if(Pe)return;const Z=Number.isFinite(f)?f:0;if(Y=Z,C.uniforms.uTime.value=Z,j.uniforms.uTime.value=Z,!B&&ne.length>0&&Z>=ae){const A=Math.floor(z()*ne.length),[L,$,ke]=ne[A],pe=(z()-.5)*.35,_e=(z()-.5)*.35,dt=Re(L+pe,$+_e)?L+pe:L,pt=Re(L+pe,$+_e)?$+_e:$;Ue(dt,pt,ke*(.8+z()*.35)),ae=Z+1.8+z()*1.6}if(!F||!t||!m||!oe.length)return;const N=D||o;if(!N)return;if(typeof t.getDrawingBufferSize=="function"){t.getDrawingBufferSize(E);const A=Math.max(2,Math.floor(E.x*R)),L=Math.max(2,Math.floor(E.y*R));(A!==w||L!==T)&&(w=A,T=L,W.setSize(w,T),K=!1,C.uniforms.tReflect.value=null,C.uniforms.uTexelSize.value.set(1/w,1/T))}if(m.updateMatrixWorld(),M.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),ye.setFromProjectionMatrix(M),!oe.some(A=>ye.intersectsObject(A)))return;m.getWorldPosition(X);const se=m.projectionMatrix.elements[5];if(O&&K&&Z>=ee&&Z-ee<1/30-1e-7&&X.distanceToSquared(I)<.04&&Math.abs(m.quaternion.dot(G))>.993&&Math.abs(se-ue)<.025*ue){Ne++;return}m.getWorldDirection(ie),re.set(0,1,0).applyQuaternion(m.quaternion).normalize(),_.layers.mask=m.layers.mask,_.layers.disable(Tt),_.fov=m.fov,_.zoom=m.zoom,_.aspect=m.aspect,_.near=m.near,_.far=m.far,_.updateProjectionMatrix(),Me.set(X.x,2*l-X.y,X.z),he.set(X.x+ie.x,2*l-(X.y+ie.y),X.z+ie.z),we.set(-re.x,re.y,-re.z).normalize(),_.position.copy(Me),_.up.copy(we),_.lookAt(he),_.updateMatrixWorld(!0),X.y>l+.03&&Gt(_,We,Se,ce,Fe,b),C.uniforms.uTextureMatrix.value.copy(Dt).multiply(_.projectionMatrix).multiply(_.matrixWorldInverse);let Q=H&&t.info.render.frame>0;Q&&t.shadowMap&&t.shadowMap.enabled&&N.traverse(A=>{Q&&A.isLight&&A.visible&&A.castShadow&&A.shadow&&!A.shadow.map&&(Q=!1)});const de=t.getRenderTarget(),Te=t.shadowMap?t.shadowMap.autoUpdate:!0,J=t.xr?t.xr.enabled:!1;t.shadowMap&&Q&&(t.shadowMap.autoUpdate=!1),t.xr&&(t.xr.enabled=!1),p!==N&&(p=N,S=[],N.traverse(A=>{(A.userData.excludeFromReflections||h.has(A.name))&&S.push(A)}));const xe=U.visible;U.visible=!1,P.length=S.length;for(let A=0;A<S.length;A++)P[A]=S[A].visible,S[A].visible=!1;try{W.scissorTest=O&&X.y>l+.03&&st(Z),t.setRenderTarget(W),t.state.buffers.depth.setMask(!0),t.autoClear===!1&&t.clear(),t.render(N,_),O&&t.getContext().flush(),C.uniforms.tReflect.value=W.texture,K=!0,ee=Z,I.copy(X),G.copy(m.quaternion),ue=se,Xe++}finally{U.visible=xe;for(let A=0;A<S.length;A++)S[A].visible=P[A];t.shadowMap&&(t.shadowMap.autoUpdate=Te,t.shadowMap.enabled&&(H=!0)),t.xr&&(t.xr.enabled=J),t.setRenderTarget(de)}}function ft(){let f=0;for(let m=0;m<le;m++){const D=k[m],O=Y-D.z;D.w>0&&O>=0&&O<3.6&&f++}return{reflectionsEnabled:F,resolution:K?[w,T]:null,captureCount:Xe,reuseCount:Ne,puddleCount:a.length,trackPuddleCount:c.length,activeRipples:f}}function Oe(){if(!Pe){Pe=!0;for(const f of me)f.dispose();S=null,p=null,C.uniforms.tReflect.value=null,K=!1,C.dispose(),j.dispose(),W.dispose(),U.parent&&U.parent.remove(U)}}const Ve=a.map(f=>({name:f.name,centerX:f.centerX,centerZ:f.centerZ,radiusX:f.radiusX,radiusZ:f.radiusZ,y:f.y,lobes:{...f.lobes},outline:Array.from({length:32},(m,D)=>Ze(2*Math.PI*D/32,f))}));return{group:U,puddleZones:Ve,platformPuddleZones:Ve,isPointInPuddle:Re,triggerDripRipple:Ue,setExternalDripDriver(f){B=!!f},update:ut,setReflectionsEnabled:lt,isReflectionsEnabled:ct,getStats:ft,getVramBytes:()=>K?w*T*12:0,disposeStation:Oe,dispose:Oe}}function Ct(o,{station:t,props:s},i,n,e){const v=new Map;function d(a,c,l,y,R){c.translate(l,y,R);const{position:w,normal:T,uv:W}=c.attributes;for(let k=0;k<w.count;k++){const F=Math.abs(T.getX(k)),B=Math.abs(T.getY(k)),Y=Math.abs(T.getZ(k)),V=F>B&&F>Y;W.setXY(k,V?w.getZ(k):w.getX(k),B>F&&B>Y?w.getZ(k):w.getY(k))}v.has(a)||v.set(a,[]),v.get(a).push(c)}const r=(a,c,l,y,R,w,T)=>d(a,new St(c,l,y),R,w,T),u=e/2,x=t.blastDoorSteel,g=t.rustedIron;r(t.granitePlinth,i*2+.3,.2,e,0,-.1,u),r(t.vestibuleWall,i*2+.3,.25,e,0,n+.125,u),r(t.vestibuleWall,i*2+.3,n,.25,0,n/2,e+.125);for(const a of[-1,1]){const c=a*i;r(t.vestibuleWall,.2,n,e,c+a*.1,n/2,u),r(t.outerTiledWallProbe,.05,1.24,e,c-a*.025,.62,u),r(x,.08,.05,e,c-a*.04,1.25,u),r(g,.13,.16,e,c-a*.065,.08,u),r(g,.16,.15,e,c-a*.08,n-.075,u);for(let l=0;l<3;l++){const y=new Ee(.048,.048,e,10).rotateX(Math.PI/2);d(l===1?s.copperWire:g,y,c-a*.16,n-.29-l*.14,u)}for(const l of[.025,.49,.975])r(x,.18,n,.105,c-a*.074,n/2,e*l),r(g,.26,.52,.06,c-a*.122,n-.43,e*l),a===1&&r(x,i*2,.15,.115,0,n-.075,e*l);for(const l of[.24,.74]){r(g,.24,.115,1.45,a*.68,n-.06,e*l),r(t.sconceGlow,.13,.042,1.29,a*.68,n-.135,e*l);for(let y=-4;y<=4;y++)r(g,.19,.016,.015,a*.68,n-.16,e*l+y*.15)}}r(t.rubberGasket,2.25,2.68,.14,0,1.34,e-.07);for(const a of[-1,1]){r(x,.95,2.42,.16,a*.49,1.22,e-.19),r(g,.12,2.64,.26,a*1.045,1.32,e-.19),r(t.hazardStripe,.92,.15,.036,a*.49,.58,e-.289),r(t.bronzeTrim,.05,.51,.12,a*.16,1.28,e-.33);for(const c of[.21,.82,1.74,2.24]){r(g,.89,.09,.067,a*.49,c,e-.298);for(const l of[.13,.49,.86]){const y=new Ee(.028,.028,.041,6).rotateX(Math.PI/2);d(x,y,a*l,c,e-.345)}}}r(x,2.22,.18,.32,0,2.54,e-.16),r(t.redLampGlow,.2,.05,.04,0,2.54,e-.342);const h=-i+.4,S=e*.47;r(g,.08,2.08,1.38,-i+.14,1.04,S);for(const a of[-1,1]){r(s.cabinetSteel,.62,2.08,.055,h,1.04,S+a*.69);for(let c=0;c<9;c++)r(g,.38,.022,.023,h,.27+c*.06,S+a*.72);r(s.backpackFabric,.41,.26,.54,h,.97,S+a*.31),r(t.bronzeTrim,.42,.265,.045,h,.97,S+a*.31)}for(const a of[.1,.81,1.29,2.04])r(s.cabinetSteel,.64,.06,1.39,h,a,S);r(s.cabinetSteel,.52,.56,1.31,h,.41,S),r(t.hazardStripe,.036,.09,1.28,h+.27,.53,S);const p=(a,c,l,y,R,w,T,W)=>{const k=new Pt(c,l,y,2,W);k.index||k.setIndex(Array.from({length:k.attributes.position.count},(F,B)=>B)),d(a,k,R,w,T)},P=S-.25;p(t.vestibuleWall,.32,.34,.5,h,1.49,P,.026),p(t.rubberGasket,.327,.018,.51,h,1.656,P,.007),p(t.vestibuleWall,.334,.056,.514,h,1.688,P,.017);for(const a of[-1,1]){const c=P+a*.198;p(g,.023,.081,.044,h+.165,1.649,c,.005),p(t.bronzeTrim,.018,.052,.027,h+.182,1.642,c,.005),p(x,.063,.07,.036,h,1.743,P+a*.1,.008);for(const l of[1.357,1.592])d(t.bronzeTrim,new Ee(.008,.008,.009,8).rotateZ(Math.PI/2),h+.16,l,c)}p(t.rubberGasket,.055,.032,.235,h,1.773,P,.012),It(o,h+.161,1.49,P);for(const[a,c,l,y]of[[h+.075,S+.3,.083,.272],[h-.093,S+.25,.073,.292]]){const R=1.32+l,w=(T,W,k,F)=>d(T,new Ee(W,W,k,32).rotateX(Math.PI/2),a,R,F);w(t.vestibuleWall,l,y,c),w(s.backpackFabric,l+.0016,y*.32,c);for(const T of[-1,1]){const W=c+T*y/2;w(t.bronzeTrim,l+.002,.006,c+T*y*.136),w(t.rubberGasket,l*.25,.002,W);for(let k=0;k<5;k++){const F=new Mt(l*(.28+k*.17),.0021,5,28);d(k?t.vestibuleWall:t.bronzeTrim,F,a,R,W)}}}for(const[a,c]of v){const l=new be(wt(c),a);l.name="AirlockFixtures",l.receiveShadow=!0,o.add(l);for(const y of c)y.dispose()}return{x:h,z:S}}function It(o,t,s,i){if(typeof document>"u")return;const n=document.createElement("canvas");n.width=512,n.height=336;const e=n.getContext("2d");e.fillStyle="#d1c7a6",e.fillRect(0,0,512,336),e.strokeStyle=e.fillStyle="#283831",e.lineWidth=5,e.strokeRect(10,10,492,316),e.textAlign="center",e.font="bold 43px Arial",e.fillText("А П Т Е Ч К А",256,66),e.font="bold 21px monospace",e.fillText("САНИТАРНАЯ СЛУЖБА   /   № 04-51",256,300),e.fillStyle="#96231c",e.fillRect(230,92,52,160),e.fillRect(176,146,160,52);let v=173;const d=()=>(v=v*16807%2147483647)/2147483647;for(let x=0;x<9e3;x++){const g=d()*512,h=d()*336;e.fillStyle=d()>.45?"#3d3125":"#f5eace",e.globalAlpha=d()*(Math.min(g,512-g,h,336-h)<22?.75:.33),e.fillRect(g,h,d()*4,d()*2)}const r=new Je(n);r.colorSpace=et;const u=new be(new tt(.335,.22),new ot({map:r,roughness:.81,metalness:.06}));u.rotation.y=Math.PI/2,u.position.set(t,s,i),u.name="FirstAidEnamel",o.add(u)}function Zt(o,t,s){if(typeof document>"u")return;const i=document.createElement("canvas");i.width=512,i.height=96;const n=i.getContext("2d");n.fillStyle="#203435",n.fillRect(0,0,512,96),n.strokeStyle=n.fillStyle="#e0cf9d",n.lineWidth=3,n.strokeRect(7,7,498,82),n.font="bold 46px Arial, sans-serif",n.textAlign="center",n.fillText(s,256,64,472);const e=new Je(i);e.colorSpace=et;const v=new be(new tt(1.86,.35),new ot({map:e,emissiveMap:e,emissive:16770998,emissiveIntensity:.68,roughness:.52}));v.name="SafeRoomSign",v.rotation.y=Math.PI,v.position.set(0,2.92,t-.045),o.add(v)}function Ce(o){return Array.isArray(o)?[o[0],o[2]]:[o.x,o.z]}function Vt({root:o,portal:t,config:s,sharedMaterials:i,warningLight:n,events:e,navigation:v,mode:d}){const{id:r,centerX:u,floorY:x,entranceZ:g,endZ:h,nextStationId:S}=s,{doorZ:p,corridorEnd:P,width:a,height:c}=t,l=a/2,y=h-P,R=new Qe;R.name="SafeRoom:"+r,R.position.set(u,x,P),o.add(R);const w=Ct(R,i,l,c,y);Zt(R,y,s.sign??"СЛУЖЕБНЫЙ ШЛЮЗ");const T=new yt(16772296,0,5.9,1.8);T.position.set(u+.21,x+c-.52,P+y*.47),o.add(T);const W=n.intensity,k=n.position.clone(),F=n.distance;let B=s.travelSeconds??2.4,Y=B,V=!1;const{player:H,colliders:K}=v,te=[...K];for(const b of[-1,1]){const E=u+b*(l-.17);te.push({minX:b<0?H.bounds.minX-1:E,maxX:b>0?H.bounds.maxX+1:E,minZ:g-.34,maxZ:h,material:"concrete"})}const C=u+w.x,j=P+w.z;te.push({minX:C-.32,maxX:C+.32,minZ:j-.74,maxZ:j+.74,material:"metal"});const U={minX:u-l,maxX:u+l,minZ:p-.33,maxZ:p+.13,material:"metal"},me=[...te,U],oe={...H.bounds,maxZ:h-H.radius-.41},ye={...oe,minZ:U.maxZ+H.radius};let M="locked",z=0,ve=!1;const ne=()=>d==="solo"||d==="coop_host"||d==="coop_client",ae=b=>{const[E,I]=Ce(b);return Math.abs(E-u)<l&&I>p+.88&&I<h},_={player:H,floorAt:v.floorAt,get bounds(){return M==="open"?oe:M==="closing"||M==="sealed"?ye:H.bounds},get colliders(){return M==="open"?te:M==="locked"||M==="opening"?K:me},constrain(b,E,I){if(E>g){const G=l-.17-I;b=qe.clamp(b,u-G,u+G)}return{x:b,z:E}}};function X(){R.visible=M!=="locked";const b=V&&M==="opening"?.17*z+.83*z**5:z,E=b*b*(3-2*b);t.setOpening(E,R.visible),T.intensity=R.visible?11.6:0;const I=M==="opening"||M==="closing";if(n.position.copy(k),n.distance=F,n.intensity=W,I&&V){const ee=(M==="opening"?z*B:(1-z)*Y)*8.45,ue=((1+Math.cos(ee))*.5)**3;n.position.x+=.68*Math.sin(ee),n.position.z-=.42*ue,n.intensity+=1.7+16*ue,n.distance=7}else I&&(n.intensity+=3.8*Math.sin(z*Math.PI*4)**2)}function ie(b){return!ne()||M!=="locked"?!1:(V=Number.isFinite(b)&&b>0,B=V?b:s.travelSeconds??2.4,Y=V?.84:B,M="opening",X(),e?.emit("saferoom:opening",{id:r}),!0)}function re(b){return M!=="open"||!b?.length||!b.every(ae)?!1:(M="closing",e?.emit("saferoom:closing",{id:r}),!0)}function Me(b){if(M!=="opening"&&M!=="closing"||!(b>0))return;const E=b/(M==="opening"?B:Y);z=qe.clamp(z+(M==="opening"?E:-E),0,1),M==="opening"&&z>=1-1e-9&&(z=1,M="open"),M==="closing"&&z<=1e-9&&(z=0,M="sealed"),X(),M==="open"&&e?.emit("saferoom:open",{id:r}),M==="sealed"&&e?.emit("saferoom:sealed",{id:r,nextStationId:S})}function he(b,E){if(ve||M!=="open"||!ae(b))return!1;const[I,G]=Ce(b);return Math.hypot(I-C,G-j)>1.94||E&&!E("resupply",1)?!1:(ve=!0,e?.emit("saferoom:resupply",{id:r}),!0)}function we(b,E=[b]){if(!ne())return null;const[I,G]=Ce(b);return M==="locked"&&Math.abs(I-u)<l&&G>=g-2.15&&G<p?ie()?"Opening service airlock":null:ae(b)?Math.hypot(I-C,G-j)<1.19?he(b)?"Resupply locker checked":"Locker already checked":M==="open"?re(E)?"Sealing airlock":"Waiting for team":null:null}function We(b){d!==b&&(d=b,Se())}function Se(){M="locked",z=0,ve=!1,V=!1,X()}let ce;function Fe(b){if(!b)ce?.(),ce=null;else if(!ce){const E=R.visible,I=[];R.visible=!0,R.traverse(G=>{G.isMesh&&G.frustumCulled&&(I.push(G),G.frustumCulled=!1)}),ce=()=>{for(const G of I)G.frustumCulled=!0;R.visible=E}}}return X(),{group:R,navigation:_,open:ie,seal:re,inside:ae,interact:we,resupply:he,fixedUpdate:Me,setMode:We,reset:Se,prewarm:Fe,lockerPosition:[C+.29,x+1.45,j],get status(){return M},get progress(){return z},getState:()=>({id:r,status:M,progress:z,open:M==="open",sealed:M==="sealed",lockerUsed:ve,doorZ:p,endZ:h,maxZ:_.bounds.maxZ})}}export{Nt as a,Ot as b,Ut as c,Bt as d,Vt as e};
