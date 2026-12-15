import{l as we,d as ce,W as nt,L as ke,H as at,k as Ae,a$ as De,b0 as Ee,G as Ge,m as ae,J as rt,V as L,B as it,n as fe,b1 as st,c as ue,b2 as Fe,u as lt,aG as de,aE as ct,aF as ft,aL as Ze,S as Xe,P as Ie,M as Ne,z as We,aB as ut,aN as dt}from"./engine-_z7ZaoFX.js";function Ce(o){return o==="01_zarechnaya"?"./light/charts.json":`./light/${o}/charts.json`}function pt(o){if(!/^0[1-5]_[a-z0-9_]+$/.test(o?.id)||Number(o.id.slice(0,2))!==o.index||!o.displayName||!o.qaCameras?.hero||typeof o.build!="function"||!o.guardBandConfig||!o.spawnPoints?.players?.length||o.giManifestUrl!==Ce(o.id))throw new TypeError(`Invalid StationPackage: ${o?.id??"missing id"}`);return o}function At(o){const t={giManifestUrl:Ce(o.id),...o};return Object.freeze(pt(t))}function Dt(o,t){const s=new Set,a=new Set,r=new Set;o.removeFromParent(),o.traverse(e=>{if((e.isInstancedMesh||e.isLight)&&e.dispose?.(),e.geometry&&a.add(e.geometry),!e.material)return;const m=Array.isArray(e.material)?e.material:[e.material];for(const u of m)t.ownsMaterial(u)||s.add(u)});for(const e of s){for(const m of Object.values(e))m?.isTexture&&r.add(m);for(const m of Object.values(e.uniforms??{}))m.value?.isTexture&&r.add(m.value);e.dispose()}for(const e of r)t.ownsTexture(e)||e.dispose();for(const e of a)e.dispose();o.clear()}const mt=31,J=10,vt=32,ht=56,ye=.004,gt=new we().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function xt(o){let t=2166136261;for(let s=0;s<o.length;s++)t^=o.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}function Be(o){let t=o>>>0;return function(){t|=0,t=t+1831565813|0;let a=Math.imul(t^t>>>15,1|t);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function Ue(o,t){const{p1:s,p2:a,p3:r,p4:e}=t;return .84+.082*Math.sin(o*2+s)+.056*Math.cos(o*3+a)+.036*Math.sin(o*5+r)+.022*Math.cos(o*7+e)}function Se(o,t){const{lobeConfig:s,normScale:a,gratePinches:r}=t;let e=Ue(o,s)*a;if(r&&r.length>0)for(let m=0;m<r.length;m++){const u=r[m];let i=o-u.angle;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;const f=Math.exp(-(i*i)/(2*u.width*u.width)),g=u.maxR;f>.001&&(e=Math.min(e,e*(1-f)+Math.min(e,g)*f))}return Math.min(1,Math.max(.25,e))}function Me(o,t,s,a=[]){const r=o.name||`puddle_${t}`,e=Number(o.centerX),m=Number(o.centerZ),u=Math.max(.05,Number(o.radiusX)),i=Math.max(.05,Number(o.radiusZ)),f=Number.isFinite(o.y)?Number(o.y):s;let g=o.lobes;if(!g||typeof g.p1!="number"){const d=xt(r)^(t+1)*2654435761,M=Be(d);g={p1:M()*Math.PI*2,p2:M()*Math.PI*2,p3:M()*Math.PI*2,p4:M()*Math.PI*2}}let h=.001;for(let d=0;d<256;d++){const M=d/256*Math.PI*2,n=Ue(M,g);n>h&&(h=n)}const v=.992/h,w=[];if(a.length)for(const d of a){const M=[[d.minX,d.minZ],[d.maxX,d.minZ],[d.minX,d.maxZ],[d.maxX,d.maxZ],[.5*(d.minX+d.maxX),.5*(d.minZ+d.maxZ)]];let n=1/0,c=0;for(const[l,b]of M){const R=(l-e)/u,P=(b-m)/i,T=Math.hypot(R,P);T<n&&(n=T,c=Math.atan2(P,R))}n<1.03&&w.push({angle:c,width:.34,maxR:Math.max(.28,n-.045)})}return{name:r,centerX:e,centerZ:m,radiusX:u,radiusZ:i,y:f,lobes:{...g},lobeConfig:g,normScale:v,gratePinches:w}}function Oe(o,t,s){const a=(o-s.centerX)/s.radiusX,r=(t-s.centerZ)/s.radiusZ,e=Math.hypot(a,r);if(e>1)return-(e-1);if(e<1e-6)return 1;const m=Math.atan2(r,a),u=Se(m,s);return e<=u?1-e/u:-(e-u)}function Et(o,t=[]){const s=o.map((a,r)=>Me(a,r,0,t));return(a,r)=>{for(const e of s)if(Oe(a,r,e)>=0)return!0;return!1}}function ze(o){const t=vt,s=ht,a=1+t*s,r=new Float32Array(a*3),e=new Float32Array(a*3),m=new Float32Array(a*2),u=new Float32Array(a),i=[];r[0]=o.centerX,r[1]=o.y,r[2]=o.centerZ,e[0]=0,e[1]=1,e[2]=0,m[0]=.5,m[1]=.5,u[0]=1;let f=1;for(let h=1;h<=t;h++){const v=h/t,w=1-v;for(let d=0;d<s;d++){const M=d/s*Math.PI*2,n=Se(M,o),c=v*n,l=Math.cos(M),b=Math.sin(M),R=o.centerX+l*c*o.radiusX,P=o.centerZ+b*c*o.radiusZ;r[f*3]=R,r[f*3+1]=o.y,r[f*3+2]=P,e[f*3]=0,e[f*3+1]=1,e[f*3+2]=0,m[f*2]=.5+.5*l*c,m[f*2+1]=.5+.5*b*c,u[f]=w,f++}}for(let h=0;h<s;h++){const v=(h+1)%s;i.push(0,1+v,1+h)}for(let h=1;h<t;h++){const v=1+(h-1)*s,w=1+h*s;for(let d=0;d<s;d++){const M=(d+1)%s,n=v+d,c=v+M,l=w+d,b=w+M;i.push(n,c,b),i.push(n,b,l)}}const g=new it;return g.setAttribute("position",new fe(r,3)),g.setAttribute("normal",new fe(e,3)),g.setAttribute("uv",new fe(m,2)),g.setAttribute("aEdgeDist",new fe(u,1)),g.setIndex(i),g.computeBoundingBox(),g.computeBoundingSphere(),g}const bt=`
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
`,yt=`
#include <fog_pars_fragment>

uniform sampler2D tReflect;
uniform float uTime;
uniform float uReflectionsEnabled;
uniform vec2 uTexelSize;
uniform vec3 uWaterTint;
uniform float uOilSheen;
uniform vec2 uGlintCenter;
uniform vec3 uGlintColor;
uniform vec4 uRipples[${J}];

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
  for (int i = 0; i < ${J}; i++) {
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
`,wt=`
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
`,Mt=`
#include <fog_pars_fragment>

uniform float uTime;
uniform vec3 uWaterTint;
uniform float uOilSheen;
uniform vec2 uGlintCenter;
uniform vec3 uGlintColor;
uniform vec4 uRipples[${J}];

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

  for (int i = 0; i < ${J}; i++) {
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
`;function St(o,t,s,a,r,e){if(s.copy(t).applyMatrix4(o.matrixWorldInverse),e.set(s.normal.x,s.normal.y,s.normal.z,s.constant),e.w>=-1e-4)return!1;const m=o.projectionMatrix,u=o.projectionMatrixInverse;u.copy(m).invert(),a.set(e.x>0?1:e.x<0?-1:0,e.y>0?1:e.y<0?-1:0,1,1),r.copy(a).applyMatrix4(u);const i=e.dot(r);if(!(i>1e-4))return!1;const f=2/i,g=m.elements;return g[2]=e.x*f,g[6]=e.y*f,g[10]=e.z*f+1,g[14]=e.w*f,!0}function Ft(o,t,s={}){const{profile:a={},puddleZones:r=a.puddleZones??[],trackPuddles:e=a.trackPuddles??[],grates:m=a.grates??[],platformY:u=a.platformY??0,trackBedY:i=a.trackBedY??u,includeTrackPuddles:f=!0,reflectionsEnabled:g=!0,resolutionScale:h=.5}=s,v=new Set(a.reflectionSkipNames??[]);let w=null,d=null;const M=[],n=(r??[]).map((p,x)=>Me(p,x,u+ye,m)),c=f?e.map((p,x)=>Me(p,x,i+ye)):[],l=n[0]?.y??u+ye,b=new ce(1280,720);t&&typeof t.getDrawingBufferSize=="function"&&t.getDrawingBufferSize(b);const R=Math.max(.125,Math.min(1,Number(h)||.5));let P=Math.max(2,Math.floor((b.x||1280)*R)),T=Math.max(2,Math.floor((b.y||720)*R));const z=new nt(P,T,{type:at,minFilter:ke,magFilter:ke,depthBuffer:!0,generateMipmaps:!1});z.texture.name="PuddlePlanarReflection";const y=[];for(let p=0;p<J;p++)y.push(new ue(0,0,-100,0));let F=!!g,G=!!s.externalDripDriver,I=0,U=0,te=!1,Y=!1;const oe=(p,x,D)=>({uWaterTint:{value:new L(...p??[.018,.021,.024])},uOilSheen:{value:x??0},uGlintCenter:{value:new ce(...a.glint?.center??[0,0])},uGlintColor:{value:new L(...D??[0,0,0])}}),Z=new Ae({uniforms:De.merge([Ee.fog,{...oe(a.tint,a.oilSheen,a.glint?.platform),tReflect:{value:null},uTextureMatrix:{value:new we},uTime:{value:0},uReflectionsEnabled:{value:F?1:0},uTexelSize:{value:new ce(1/P,1/T)},uRipples:{value:null}}]),vertexShader:bt,fragmentShader:yt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!0,fog:!0});Z.uniforms.uRipples.value=y,Z.name="PlatformPuddleShader";const S=new Ae({uniforms:De.merge([Ee.fog,{...oe(a.trackTint,a.trackOilSheen,a.glint?.track),uTime:{value:0},uRipples:{value:null}}]),vertexShader:wt,fragmentShader:Mt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!0,fog:!0});S.uniforms.uRipples.value=y,S.name="TrackPuddleShader";const E=new Ge;E.name="StationPuddles";const $=[],Q=[],ee=new st,ne=new we;for(const p of n){const x=ze(p);$.push(x);const D=new ae(x,Z);D.name=`Puddle_${p.name}`,D.renderOrder=2,D.frustumCulled=!0,x.computeBoundingSphere(),Q.push(D),E.add(D)}for(const p of c){const x=ze(p);$.push(x);const D=new ae(x,S);D.name=`TrackPuddle_${p.name}`,D.renderOrder=2,D.frustumCulled=!0,E.add(D)}o&&o.add(E);const N=Be(1463899218),H=(a.dripEmitters??[]).filter(([p,x])=>se(p,x));if(!a.dripEmitters&&n.length>0)for(const p of n)H.push([p.centerX,p.centerZ,.9]);let re=.6;const W=new rt,C=new L,j=new L,k=new L,_=new L,B=new L,O=new L,Ve=new Fe(new L(0,1,0),-l),Le=new Fe,$e=new ue,Ye=new ue,He=new ue,me=new ce;let ie=!1;function se(p,x){for(let D=0;D<n.length;D++)if(Oe(p,x,n[D])>=0)return!0;return!1}function Pe(p,x,D=1){if(ie)return!1;const X=Number(p),V=Number(x),q=Number(D),ve=Number.isFinite(X)?X:0,he=Number.isFinite(V)?V:0,ge=Math.max(.05,Math.min(2.5,Number.isFinite(q)?q:1));return y[U].set(ve,he,I,ge),U=(U+1)%J,!0}function je(p){return F=!!p,Z.uniforms.uReflectionsEnabled.value=F?1:0,F}function qe(){return F}function Ke(p,x,D){if(ie)return;const X=Number.isFinite(p)?p:0;if(I=X,Z.uniforms.uTime.value=X,S.uniforms.uTime.value=X,!G&&H.length>0&&X>=re){const A=Math.floor(N()*H.length),[K,le,et]=H[A],xe=(N()-.5)*.35,be=(N()-.5)*.35,tt=se(K+xe,le+be)?K+xe:K,ot=se(K+xe,le+be)?le+be:le;Pe(tt,ot,et*(.8+N()*.35)),re=X+1.8+N()*1.6}if(!F||!t||!x||!Q.length)return;const V=D||o;if(!V)return;if(typeof t.getDrawingBufferSize=="function"){t.getDrawingBufferSize(me);const A=Math.max(2,Math.floor(me.x*R)),K=Math.max(2,Math.floor(me.y*R));(A!==P||K!==T)&&(P=A,T=K,z.setSize(P,T),Y=!1,Z.uniforms.tReflect.value=null,Z.uniforms.uTexelSize.value.set(1/P,1/T))}if(x.updateMatrixWorld(),ne.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),ee.setFromProjectionMatrix(ne),!Q.some(A=>ee.intersectsObject(A)))return;x.getWorldPosition(C),x.getWorldDirection(j),k.set(0,1,0).applyQuaternion(x.quaternion).normalize(),W.layers.mask=x.layers.mask,W.layers.disable(mt),W.fov=x.fov,W.zoom=x.zoom,W.aspect=x.aspect,W.near=x.near,W.far=x.far,W.updateProjectionMatrix(),_.set(C.x,2*l-C.y,C.z),B.set(C.x+j.x,2*l-(C.y+j.y),C.z+j.z),O.set(-k.x,k.y,-k.z).normalize(),W.position.copy(_),W.up.copy(O),W.lookAt(B),W.updateMatrixWorld(!0),C.y>l+.03&&St(W,Ve,Le,$e,Ye,He),Z.uniforms.uTextureMatrix.value.copy(gt).multiply(W.projectionMatrix).multiply(W.matrixWorldInverse);let q=te&&t.info.render.frame>0;q&&t.shadowMap&&t.shadowMap.enabled&&V.traverse(A=>{q&&A.isLight&&A.visible&&A.castShadow&&A.shadow&&!A.shadow.map&&(q=!1)});const ve=t.getRenderTarget(),he=t.shadowMap?t.shadowMap.autoUpdate:!0,ge=t.xr?t.xr.enabled:!1;t.shadowMap&&q&&(t.shadowMap.autoUpdate=!1),t.xr&&(t.xr.enabled=!1),d!==V&&(d=V,w=[],V.traverse(A=>{(A.userData.excludeFromReflections||v.has(A.name))&&w.push(A)}));const Qe=E.visible;E.visible=!1,M.length=w.length;for(let A=0;A<w.length;A++)M[A]=w[A].visible,w[A].visible=!1;try{t.setRenderTarget(z),t.state.buffers.depth.setMask(!0),t.autoClear===!1&&t.clear(),t.render(V,W),Z.uniforms.tReflect.value=z.texture,Y=!0}finally{E.visible=Qe;for(let A=0;A<w.length;A++)w[A].visible=M[A];t.shadowMap&&(t.shadowMap.autoUpdate=he,t.shadowMap.enabled&&(te=!0)),t.xr&&(t.xr.enabled=ge),t.setRenderTarget(ve)}}function Je(){let p=0;for(let x=0;x<J;x++){const D=y[x],X=I-D.z;D.w>0&&X>=0&&X<3.6&&p++}return{reflectionsEnabled:F,resolution:Y?[P,T]:null,puddleCount:n.length,trackPuddleCount:c.length,activeRipples:p}}function Re(){if(!ie){ie=!0;for(const p of $)p.dispose();w=null,d=null,Z.uniforms.tReflect.value=null,Y=!1,Z.dispose(),S.dispose(),z.dispose(),E.parent&&E.parent.remove(E)}}const Te=n.map(p=>({name:p.name,centerX:p.centerX,centerZ:p.centerZ,radiusX:p.radiusX,radiusZ:p.radiusZ,y:p.y,lobes:{...p.lobes},outline:Array.from({length:32},(x,D)=>Se(2*Math.PI*D/32,p))}));return{group:E,puddleZones:Te,platformPuddleZones:Te,isPointInPuddle:se,triggerDripRipple:Pe,setExternalDripDriver(p){G=!!p},update:Ke,setReflectionsEnabled:je,isReflectionsEnabled:qe,getStats:Je,getVramBytes:()=>Y?P*T*12:0,disposeStation:Re,dispose:Re}}function Pt(o,{station:t,props:s},a,r,e){const m=new Map;function u(n,c,l,b,R){c.translate(l,b,R);const{position:P,normal:T,uv:z}=c.attributes;for(let y=0;y<P.count;y++){const F=Math.abs(T.getX(y)),G=Math.abs(T.getY(y)),I=Math.abs(T.getZ(y)),U=F>G&&F>I;z.setXY(y,U?P.getZ(y):P.getX(y),G>F&&G>I?P.getZ(y):P.getY(y))}m.has(n)||m.set(n,[]),m.get(n).push(c)}const i=(n,c,l,b,R,P,T)=>u(n,new ut(c,l,b),R,P,T),f=e/2,g=t.blastDoorSteel,h=t.rustedIron;i(t.granitePlinth,a*2+.3,.2,e,0,-.1,f),i(t.vestibuleWall,a*2+.3,.25,e,0,r+.125,f),i(t.vestibuleWall,a*2+.3,r,.25,0,r/2,e+.125);for(const n of[-1,1]){const c=n*a;i(t.vestibuleWall,.2,r,e,c+n*.1,r/2,f),i(t.outerTiledWallProbe,.05,1.24,e,c-n*.025,.62,f),i(g,.08,.05,e,c-n*.04,1.25,f),i(h,.13,.16,e,c-n*.065,.08,f),i(h,.16,.15,e,c-n*.08,r-.075,f);for(let l=0;l<3;l++){const b=new de(.048,.048,e,10).rotateX(Math.PI/2);u(l===1?s.copperWire:h,b,c-n*.16,r-.29-l*.14,f)}for(const l of[.025,.49,.975])i(g,.18,r,.105,c-n*.074,r/2,e*l),i(h,.26,.52,.06,c-n*.122,r-.43,e*l),n===1&&i(g,a*2,.15,.115,0,r-.075,e*l);for(const l of[.24,.74]){i(h,.24,.115,1.45,n*.68,r-.06,e*l),i(t.sconceGlow,.13,.042,1.29,n*.68,r-.135,e*l);for(let b=-4;b<=4;b++)i(h,.19,.016,.015,n*.68,r-.16,e*l+b*.15)}}i(t.rubberGasket,2.25,2.68,.14,0,1.34,e-.07);for(const n of[-1,1]){i(g,.95,2.42,.16,n*.49,1.22,e-.19),i(h,.12,2.64,.26,n*1.045,1.32,e-.19),i(t.hazardStripe,.92,.15,.036,n*.49,.58,e-.289),i(t.bronzeTrim,.05,.51,.12,n*.16,1.28,e-.33);for(const c of[.21,.82,1.74,2.24]){i(h,.89,.09,.067,n*.49,c,e-.298);for(const l of[.13,.49,.86]){const b=new de(.028,.028,.041,6).rotateX(Math.PI/2);u(g,b,n*l,c,e-.345)}}}i(g,2.22,.18,.32,0,2.54,e-.16),i(t.redLampGlow,.2,.05,.04,0,2.54,e-.342);const v=-a+.4,w=e*.47;i(h,.08,2.08,1.38,-a+.14,1.04,w);for(const n of[-1,1]){i(s.cabinetSteel,.62,2.08,.055,v,1.04,w+n*.69);for(let c=0;c<9;c++)i(h,.38,.022,.023,v,.27+c*.06,w+n*.72);i(s.backpackFabric,.41,.26,.54,v,.97,w+n*.31),i(t.bronzeTrim,.42,.265,.045,v,.97,w+n*.31)}for(const n of[.1,.81,1.29,2.04])i(s.cabinetSteel,.64,.06,1.39,v,n,w);i(s.cabinetSteel,.52,.56,1.31,v,.41,w),i(t.hazardStripe,.036,.09,1.28,v+.27,.53,w);const d=(n,c,l,b,R,P,T,z)=>{const y=new dt(c,l,b,2,z);y.index||y.setIndex(Array.from({length:y.attributes.position.count},(F,G)=>G)),u(n,y,R,P,T)},M=w-.25;d(t.vestibuleWall,.32,.34,.5,v,1.49,M,.026),d(t.rubberGasket,.327,.018,.51,v,1.656,M,.007),d(t.vestibuleWall,.334,.056,.514,v,1.688,M,.017);for(const n of[-1,1]){const c=M+n*.198;d(h,.023,.081,.044,v+.165,1.649,c,.005),d(t.bronzeTrim,.018,.052,.027,v+.182,1.642,c,.005),d(g,.063,.07,.036,v,1.743,M+n*.1,.008);for(const l of[1.357,1.592])u(t.bronzeTrim,new de(.008,.008,.009,8).rotateZ(Math.PI/2),v+.16,l,c)}d(t.rubberGasket,.055,.032,.235,v,1.773,M,.012),Rt(o,v+.161,1.49,M);for(const[n,c,l,b]of[[v+.075,w+.3,.083,.272],[v-.093,w+.25,.073,.292]]){const R=1.32+l,P=(T,z,y,F)=>u(T,new de(z,z,y,32).rotateX(Math.PI/2),n,R,F);P(t.vestibuleWall,l,b,c),P(s.backpackFabric,l+.0016,b*.32,c);for(const T of[-1,1]){const z=c+T*b/2;P(t.bronzeTrim,l+.002,.006,c+T*b*.136),P(t.rubberGasket,l*.25,.002,z);for(let y=0;y<5;y++){const F=new ct(l*(.28+y*.17),.0021,5,28);u(y?t.vestibuleWall:t.bronzeTrim,F,n,R,z)}}}for(const[n,c]of m){const l=new ae(ft(c),n);l.name="AirlockFixtures",l.receiveShadow=!0,o.add(l);for(const b of c)b.dispose()}return{x:v,z:w}}function Rt(o,t,s,a){if(typeof document>"u")return;const r=document.createElement("canvas");r.width=512,r.height=336;const e=r.getContext("2d");e.fillStyle="#d1c7a6",e.fillRect(0,0,512,336),e.strokeStyle=e.fillStyle="#283831",e.lineWidth=5,e.strokeRect(10,10,492,316),e.textAlign="center",e.font="bold 43px Arial",e.fillText("А П Т Е Ч К А",256,66),e.font="bold 21px monospace",e.fillText("САНИТАРНАЯ СЛУЖБА   /   № 04-51",256,300),e.fillStyle="#96231c",e.fillRect(230,92,52,160),e.fillRect(176,146,160,52);let m=173;const u=()=>(m=m*16807%2147483647)/2147483647;for(let g=0;g<9e3;g++){const h=u()*512,v=u()*336;e.fillStyle=u()>.45?"#3d3125":"#f5eace",e.globalAlpha=u()*(Math.min(h,512-h,v,336-v)<22?.75:.33),e.fillRect(h,v,u()*4,u()*2)}const i=new Ze(r);i.colorSpace=Xe;const f=new ae(new Ie(.335,.22),new Ne({map:i,roughness:.81,metalness:.06}));f.rotation.y=Math.PI/2,f.position.set(t,s,a),f.name="FirstAidEnamel",o.add(f)}function Tt(o,t,s){if(typeof document>"u")return;const a=document.createElement("canvas");a.width=512,a.height=96;const r=a.getContext("2d");r.fillStyle="#203435",r.fillRect(0,0,512,96),r.strokeStyle=r.fillStyle="#e0cf9d",r.lineWidth=3,r.strokeRect(7,7,498,82),r.font="bold 46px Arial, sans-serif",r.textAlign="center",r.fillText(s,256,64,472);const e=new Ze(a);e.colorSpace=Xe;const m=new ae(new Ie(1.86,.35),new Ne({map:e,emissiveMap:e,emissive:16770998,emissiveIntensity:.68,roughness:.52}));m.name="SafeRoomSign",m.rotation.y=Math.PI,m.position.set(0,2.92,t-.045),o.add(m)}function _e(o){return Array.isArray(o)?[o[0],o[2]]:[o.x,o.z]}function Wt({root:o,portal:t,config:s,sharedMaterials:a,warningLight:r,events:e,navigation:m,mode:u}){const{id:i,centerX:f,floorY:g,entranceZ:h,endZ:v,nextStationId:w}=s,{doorZ:d,corridorEnd:M,width:n,height:c}=t,l=n/2,b=v-M,R=new Ge;R.name="SafeRoom:"+i,R.position.set(f,g,M),o.add(R);const P=Pt(R,a,l,c,b);Tt(R,b,s.sign??"СЛУЖЕБНЫЙ ШЛЮЗ");const T=new lt(16772296,0,5.9,1.8);T.position.set(f+.21,g+c-.52,M+b*.47),o.add(T);const z=r.intensity,{player:y,colliders:F}=m,G=[...F];for(const k of[-1,1]){const _=f+k*(l-.17);G.push({minX:k<0?y.bounds.minX-1:_,maxX:k>0?y.bounds.maxX+1:_,minZ:h-.34,maxZ:v,material:"concrete"})}const I=f+P.x,U=M+P.z;G.push({minX:I-.32,maxX:I+.32,minZ:U-.74,maxZ:U+.74,material:"metal"});const te={minX:f-l,maxX:f+l,minZ:d-.33,maxZ:d+.13,material:"metal"},Y=[...G,te],oe={...y.bounds,maxZ:v-y.radius-.41},Z={...oe,minZ:te.maxZ+y.radius};let S="locked",E=0,$=!1;const Q=()=>u==="solo"||u==="coop_host"||u==="coop_client",ee=k=>{const[_,B]=_e(k);return Math.abs(_-f)<l&&B>d+.88&&B<v},ne={player:y,floorAt:m.floorAt,get bounds(){return S==="open"?oe:S==="closing"||S==="sealed"?Z:y.bounds},get colliders(){return S==="open"?G:S==="locked"||S==="opening"?F:Y},constrain(k,_,B){if(_>h){const O=l-.17-B;k=We.clamp(k,f-O,f+O)}return{x:k,z:_}}};function N(){R.visible=S!=="locked";const k=E*E*(3-2*E);t.setOpening(k,R.visible),T.intensity=R.visible?11.6:0;const _=S==="opening"||S==="closing";r.intensity=z+(_?3.8*Math.sin(E*Math.PI*4)**2:0)}function pe(){return!Q()||S!=="locked"?!1:(S="opening",N(),e?.emit("saferoom:opening",{id:i}),!0)}function H(k){return S!=="open"||!k?.length||!k.every(ee)?!1:(S="closing",e?.emit("saferoom:closing",{id:i}),!0)}function re(k){if(S!=="opening"&&S!=="closing")return;const _=k/(s.travelSeconds??2.4);E=We.clamp(E+(S==="opening"?_:-_),0,1),E===1&&(S="open"),E===0&&(S="sealed"),N(),S==="open"&&e?.emit("saferoom:open",{id:i}),S==="sealed"&&e?.emit("saferoom:sealed",{id:i,nextStationId:w})}function W(k,_=[k]){if(!Q())return null;const[B,O]=_e(k);return S==="locked"&&Math.abs(B-f)<l&&O>=h-2.15&&O<d?pe()?"Opening service airlock":null:ee(k)?Math.hypot(B-I,O-U)<1.19?$?"Locker already checked":($=!0,e?.emit("saferoom:resupply",{id:i}),"Resupply locker checked"):S==="open"?H(_)?"Sealing airlock":"Waiting for team":null:null}function C(k){u!==k&&(u=k,j())}function j(){S="locked",E=0,$=!1,N()}return N(),{group:R,navigation:ne,open:pe,seal:H,inside:ee,interact:W,fixedUpdate:re,setMode:C,reset:j,getState:()=>({id:i,status:S,progress:E,open:S==="open",sealed:S==="sealed",lockerUsed:$,doorZ:d,endZ:v,maxZ:ne.bounds.maxZ})}}export{At as a,Ft as b,Et as c,Dt as d,Wt as e};
