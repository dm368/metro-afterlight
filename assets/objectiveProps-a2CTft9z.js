import{S as Z}from"./index-C8O2cue2.js";import{G as se,M as Y,I as Bt,b2 as je,x as Ct,i as Dt,aH as V,P as nt,t as $e,n as L,aD as st,aE as rt,aR as kt,d as he,W as Et,L as qe,H as Gt,k as Ke,b3 as Qe,b4 as Je,l as ge,m as Ae,_ as _t,V as _,B as it,b5 as zt,Q as Wt,c as ne,b6 as et,w as Te,X as xe,aF as lt,al as ct,aT as Xt,ap as It,ak as Ft,A as Zt,aM as Ut,S as Nt,aG as Lt,aO as Ot,f as Vt}from"./engine-CAhYQjJk.js";import{L as tt}from"./navGraph-DhsmGIzN.js";import{e as ut}from"./rendering-BKMzDTF4.js";import{a as Yt}from"./combat-BDUqr8P0.js";function ft(a){return a==="01_zarechnaya"?"./light/charts.json":`./light/${a}/charts.json`}function Ht(a){if(!/^0[1-5]_[a-z0-9_]+$/.test(a?.id)||Number(a.id.slice(0,2))!==a.index||!a.displayName||!a.qaCameras?.hero||typeof a.build!="function"||!a.guardBandConfig||!a.spawnPoints?.players?.length||a.giManifestUrl!==ft(a.id))throw new TypeError(`Invalid StationPackage: ${a?.id??"missing id"}`);return a}function Sa(a){const e={giManifestUrl:ft(a.id),...a};return Object.freeze(Ht(e))}function Ra(a,e){const o=new Set,t=new Set,s=new Set;a.removeFromParent(),a.traverse(n=>{if((n.isInstancedMesh||n.isLight)&&n.dispose?.(),n.geometry&&t.add(n.geometry),!n.material)return;const l=Array.isArray(n.material)?n.material:[n.material];for(const r of l)e.ownsMaterial(r)||o.add(r)});for(const n of o){for(const l of Object.values(n))l?.isTexture&&s.add(l);for(const l of Object.values(n.uniforms??{}))l.value?.isTexture&&s.add(l.value);n.dispose()}for(const n of s)e.ownsTexture(n)||n.dispose();for(const n of t)n.dispose();a.clear()}function re(a,e){const o=a.index?a.toNonIndexed():a;a.index&&a.dispose(),o.computeBoundingBox();const t=o.boundingBox,s=.5*(t.min.x+t.max.x),n=.5*(t.min.y+t.max.y),l=.5*(t.min.z+t.max.z),r=Math.max(1e-5,.5*(t.max.x-t.min.x)),f=Math.max(1e-5,.5*(t.max.y-t.min.y)),i=Math.max(1e-5,.5*(t.max.z-t.min.z));return o.translate(-s,-n,-l),o.scale(e[0]/r,e[1]/f,e[2]/i),o.computeVertexNormals(),o.computeBoundingBox(),o.computeBoundingSphere(),o}function jt(a){const e=new kt(.06,0),o=e.getAttribute("position");for(let t=0;t<o.count;t++){const s=o.getX(t),n=o.getY(t),l=o.getZ(t),r=Math.sin(s*73.1+n*41.7+l*29.3),f=1+r*.22;o.setXYZ(t,s*f,n*(.72+r*.16),l*(1.05-r*.18))}return o.needsUpdate=!0,re(e,a)}function $t(a){const e=new st;e.moveTo(-.065,-.052),e.lineTo(.062,-.056),e.lineTo(.068,.018),e.lineTo(.022,.056),e.lineTo(-.064,.048),e.closePath();const o=new rt(e,{depth:.014,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1});return o.rotateX(-Math.PI*.5),re(o,a)}function qt(a){const e=new st;e.moveTo(-.045,-.026),e.lineTo(.048,-.012),e.lineTo(.012,.032),e.lineTo(-.034,.018),e.closePath();const o=new rt(e,{depth:.006,bevelEnabled:!1});return o.rotateX(-Math.PI*.5),re(o,a)}function Kt(a){const e=new nt(.17,.12,5,4);e.rotateX(-Math.PI*.5);const{position:o,uv:t}=e.attributes,s=new Float32Array(o.count*3);for(let n=0;n<o.count;n++){const l=t.getX(n),r=t.getY(n),f=Math.min(l,1-l,r,1-r),i=Math.abs(l+.27*r-.61),v=Math.pow(Math.max(0,r-.56),2)*.082*(.25+.75*l)+.008*i+.0026*Math.sin(l*11.4-r*3.8),c=l<.01?.009*Math.sin(17*r+.1):0;o.setXYZ(n,o.getX(n)+c,v,o.getZ(n)+.002*Math.sin(17*l));const d=(.55+.41*$e.smoothstep(f,0,.21)+.05*Math.cos(r*18))*(.72+.27*$e.smoothstep(v,0,.005));s.set([d,d*(.9+f*.2),d*(.78+f*.38)],n*3)}return e.setAttribute("color",new L(s,3)),re(e,a)}function Qt(a){const e=new V(.022,.028,.032,6),o=e.getAttribute("position");for(let t=0;t<o.count;t++){const s=o.getX(t),n=o.getY(t),l=o.getZ(t),r=Math.cos(s*91-l*57);o.setXYZ(t,s*(1+r*.18),n,l*(1-r*.15))}return o.needsUpdate=!0,re(e,a)}const Jt={concrete_chunks:{baseHalfExtents:[.065,.042,.058],buildGeometry:jt,material:()=>new Y({color:16777215,roughness:.92,metalness:.02})},wall_tiles:{baseHalfExtents:[.07,.009,.058],buildGeometry:$t,material:()=>new Y({color:16777215,roughness:.48,metalness:.06})},glass_shards:{baseHalfExtents:[.048,.004,.032],buildGeometry:qt,material:()=>new Y({color:16777215,roughness:.1,metalness:.16,transparent:!0,opacity:.72})},paper_leaves:{baseHalfExtents:[.085,.013,.06],buildGeometry:Kt,material:()=>new Y({color:16777215,roughness:.88,metalness:0,side:Dt})},bolts_gravel:{baseHalfExtents:[.026,.016,.026],buildGeometry:Qt,material:()=>new Y({color:16777215,roughness:.76,metalness:.24})}};function Aa(a,e={}){const o=new se;o.name="MicroDebris",a.add(o);const t=new Map,s=[],n=[],l=e.materials||{},r=new Map;for(const[u,g]of Object.entries(Jt)){const P=g.buildGeometry(g.baseHalfExtents),M=l[u]||g.material();P.hasAttribute("color")&&(M.vertexColors=!0),l[u]||n.push(M),r.set(u,{geom:P,mat:M}),s.push(P)}let f=!1,i=!1,p=0;const v={},c=new Worker(new URL(""+new URL("scree.worker-DFBXJx-J.js",import.meta.url).href,import.meta.url),{type:"module"}),m={seed:typeof e.seed=="number"?e.seed:1515340616,station:{platformLength:(e.station??Z).platformLength,platformWidth:(e.station??Z).platformWidth,platformY:(e.station??Z).platformY,trackBedY:(e.station??Z).trackBedY,railTopY:(e.station??Z).railTopY,railGauge:(e.station??Z).railGauge,trackCenterX:(e.station??Z).trackCenterX,outerWallX:(e.station??Z).outerWallX,breach:{...(e.station??Z).breach},northEnd:{...(e.station??Z).northEnd,stepCount:12,stepRun:.35}},supportPoints:Object.fromEntries([...r].map(([u,{geom:g}])=>[u,g.attributes.position.array])),layout:e.layout,columnAABBs:e.columnAABBs||[],benchAABBs:e.benchAABBs||[],exclusionAABBs:e.exclusionAABBs||[],rubbleMoundAABB:e.rubbleMoundAABB||null,rubbleMoundProfile:e.rubbleMoundProfile||null,brokenWindowZones:e.brokenWindowZones||[],mapDisplayPos:e.mapDisplayPos||null,puddleZones:e.puddleZones||[]};let d;const w=new Promise((u,g)=>{d=()=>u({cancelled:!0,totalCount:0,classes:[]}),c.onmessage=P=>{if(i){u({totalCount:0,classes:[]});return}const M=P.data||{totalCount:0,classes:[]};p=M.totalCount||0;const A=[];for(const B of M.classes||[]){const C=r.get(B.name);if(!C||!B.count)continue;const T=new Bt(C.geom,C.mat,B.count);T.name=`Debris_${B.name}`,T.receiveShadow=!0,T.castShadow=!1,T.instanceMatrix.array.set(B.matrices),T.instanceMatrix.setUsage(je),T.instanceMatrix.needsUpdate=!0;const J=new Ct(B.colors,3);J.setUsage(je),T.instanceColor=J,T.instanceColor.needsUpdate=!0,T.count=B.count,T.computeBoundingBox(),T.computeBoundingSphere(),T.frustumCulled=!0,o.add(T),t.set(B.name,T),v[B.name]=B.count,A.push({name:B.name,count:B.count})}f=!0,c.terminate(),u({totalCount:p,classes:A})},c.onmessageerror=c.onerror=P=>{c.terminate(),g(P instanceof Error?P:new Error(P?.message||"scree.worker.js failed"))}});c.postMessage(m);function y(){return{ready:f,totalCount:p,drawCalls:f?t.size:0,classCounts:{...v}}}function h(){if(!i){i=!0,c.onmessage=c.onerror=c.onmessageerror=null,c.terminate(),d();for(const u of t.values())u.dispose();t.clear(),o.clear();for(const u of s)u.dispose();for(const u of n)u.dispose();a.remove(o)}}return{group:o,ready:w,getStats:y,dispose:h}}const ea=31,H=10,ta=32,aa=56,Re=.004,oa=new ge().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function na(a){let e=2166136261;for(let o=0;o<a.length;o++)e^=a.charCodeAt(o),e=Math.imul(e,16777619);return e>>>0}function dt(a){let e=a>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function pt(a,e){const{p1:o,p2:t,p3:s,p4:n}=e;return .84+.082*Math.sin(a*2+o)+.056*Math.cos(a*3+t)+.036*Math.sin(a*5+s)+.022*Math.cos(a*7+n)}function ke(a,e){const{lobeConfig:o,normScale:t,gratePinches:s}=e;let n=pt(a,o)*t;if(s&&s.length>0)for(let l=0;l<s.length;l++){const r=s[l];let f=a-r.angle;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;const i=Math.exp(-(f*f)/(2*r.width*r.width)),p=r.maxR;i>.001&&(n=Math.min(n,n*(1-i)+Math.min(n,p)*i))}return Math.min(1,Math.max(.25,n))}function Be(a,e,o,t=[]){const s=a.name||`puddle_${e}`,n=Number(a.centerX),l=Number(a.centerZ),r=Math.max(.05,Number(a.radiusX)),f=Math.max(.05,Number(a.radiusZ)),i=Number.isFinite(a.y)?Number(a.y):o;let p=a.lobes;if(!p||typeof p.p1!="number"){const d=na(s)^(e+1)*2654435761,w=dt(d);p={p1:w()*Math.PI*2,p2:w()*Math.PI*2,p3:w()*Math.PI*2,p4:w()*Math.PI*2}}let v=.001;for(let d=0;d<256;d++){const w=d/256*Math.PI*2,y=pt(w,p);y>v&&(v=y)}const c=.992/v,m=[];if(t.length)for(const d of t){const w=[[d.minX,d.minZ],[d.maxX,d.minZ],[d.minX,d.maxZ],[d.maxX,d.maxZ],[.5*(d.minX+d.maxX),.5*(d.minZ+d.maxZ)]];let y=1/0,h=0;for(const[u,g]of w){const P=(u-n)/r,M=(g-l)/f,A=Math.hypot(P,M);A<y&&(y=A,h=Math.atan2(M,P))}y<1.03&&m.push({angle:h,width:.34,maxR:Math.max(.28,y-.045)})}return{name:s,centerX:n,centerZ:l,radiusX:r,radiusZ:f,y:i,lobes:{...p},lobeConfig:p,normScale:c,gratePinches:m}}function mt(a,e,o){const t=(a-o.centerX)/o.radiusX,s=(e-o.centerZ)/o.radiusZ,n=Math.hypot(t,s);if(n>1)return-(n-1);if(n<1e-6)return 1;const l=Math.atan2(s,t),r=ke(l,o);return n<=r?1-n/r:-(n-r)}function Ta(a,e=[]){const o=a.map((t,s)=>Be(t,s,0,e));return(t,s)=>{for(const n of o)if(mt(t,s,n)>=0)return!0;return!1}}function at(a){const e=ta,o=aa,t=1+e*o,s=new Float32Array(t*3),n=new Float32Array(t*3),l=new Float32Array(t*2),r=new Float32Array(t),f=[];s[0]=a.centerX,s[1]=a.y,s[2]=a.centerZ,n[0]=0,n[1]=1,n[2]=0,l[0]=.5,l[1]=.5,r[0]=1;let i=1;for(let v=1;v<=e;v++){const c=v/e,m=1-c;for(let d=0;d<o;d++){const w=d/o*Math.PI*2,y=ke(w,a),h=c*y,u=Math.cos(w),g=Math.sin(w),P=a.centerX+u*h*a.radiusX,M=a.centerZ+g*h*a.radiusZ;s[i*3]=P,s[i*3+1]=a.y,s[i*3+2]=M,n[i*3]=0,n[i*3+1]=1,n[i*3+2]=0,l[i*2]=.5+.5*u*h,l[i*2+1]=.5+.5*g*h,r[i]=m,i++}}for(let v=0;v<o;v++){const c=(v+1)%o;f.push(0,1+c,1+v)}for(let v=1;v<e;v++){const c=1+(v-1)*o,m=1+v*o;for(let d=0;d<o;d++){const w=(d+1)%o,y=c+d,h=c+w,u=m+d,g=m+w;f.push(y,h,g),f.push(y,g,u)}}const p=new it;return p.setAttribute("position",new L(s,3)),p.setAttribute("normal",new L(n,3)),p.setAttribute("uv",new L(l,2)),p.setAttribute("aEdgeDist",new L(r,1)),p.setIndex(f),p.computeBoundingBox(),p.computeBoundingSphere(),p}const sa=`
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
`,ra=`
#include <fog_pars_fragment>

uniform sampler2D tReflect;
uniform float uTime;
uniform float uReflectionsEnabled;
uniform vec2 uTexelSize;
uniform vec3 uWaterTint;
uniform float uOilSheen;
uniform vec2 uGlintCenter;
uniform vec3 uGlintColor;
uniform vec4 uRipples[${H}];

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
  for (int i = 0; i < ${H}; i++) {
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
`,ia=`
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
`,la=`
#include <fog_pars_fragment>

uniform float uTime;
uniform vec3 uWaterTint;
uniform float uOilSheen;
uniform vec2 uGlintCenter;
uniform vec3 uGlintColor;
uniform vec4 uRipples[${H}];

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

  for (int i = 0; i < ${H}; i++) {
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
`;function ca(a,e,o,t,s,n){if(o.copy(e).applyMatrix4(a.matrixWorldInverse),n.set(o.normal.x,o.normal.y,o.normal.z,o.constant),n.w>=-1e-4)return!1;const l=a.projectionMatrix,r=a.projectionMatrixInverse;r.copy(l).invert(),t.set(n.x>0?1:n.x<0?-1:0,n.y>0?1:n.y<0?-1:0,1,1),s.copy(t).applyMatrix4(r);const f=n.dot(s);if(!(f>1e-4))return!1;const i=2/f,p=l.elements;return p[2]=n.x*i,p[6]=n.y*i,p[10]=n.z*i+1,p[14]=n.w*i,!0}function Ba(a,e,o={}){const{profile:t={},puddleZones:s=t.puddleZones??[],trackPuddles:n=t.trackPuddles??[],grates:l=t.grates??[],platformY:r=t.platformY??0,trackBedY:f=t.trackBedY??r,includeTrackPuddles:i=!0,reflectionsEnabled:p=!0,resolutionScale:v=.5}=o,c=new Set(t.reflectionSkipNames??[]);let m=null,d=null;const w=[],y=(s??[]).map((x,b)=>Be(x,b,r+Re,l)),h=i?n.map((x,b)=>Be(x,b,f+Re)):[],u=y[0]?.y??r+Re,g=new he(1280,720);e&&typeof e.getDrawingBufferSize=="function"&&e.getDrawingBufferSize(g);const P=Math.max(.125,Math.min(1,Number(v)||.5));let M=Math.max(2,Math.floor((g.x||1280)*P)),A=Math.max(2,Math.floor((g.y||720)*P));const B=new Et(M,A,{type:Gt,minFilter:qe,magFilter:qe,depthBuffer:!0,generateMipmaps:!1});B.texture.name="PuddlePlanarReflection";const C=[];for(let x=0;x<H;x++)C.push(new ne(0,0,-100,0));let T=!!p,J=!!o.externalDripDriver,be=0,ye=0,Ee=!1,$=!1;const Ge=(x,b,R)=>({uWaterTint:{value:new _(...x??[.018,.021,.024])},uOilSheen:{value:b??0},uGlintCenter:{value:new he(...t.glint?.center??[0,0])},uGlintColor:{value:new _(...R??[0,0,0])}}),z=new Ke({uniforms:Qe.merge([Je.fog,{...Ge(t.tint,t.oilSheen,t.glint?.platform),tReflect:{value:null},uTextureMatrix:{value:new ge},uTime:{value:0},uReflectionsEnabled:{value:T?1:0},uTexelSize:{value:new he(1/M,1/A)},uRipples:{value:null}}]),vertexShader:sa,fragmentShader:ra,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!0,fog:!0});z.uniforms.uRipples.value=C,z.name="PlatformPuddleShader";const ee=new Ke({uniforms:Qe.merge([Je.fog,{...Ge(t.trackTint,t.trackOilSheen,t.glint?.track),uTime:{value:0},uRipples:{value:null}}]),vertexShader:ia,fragmentShader:la,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!0,fog:!0});ee.uniforms.uRipples.value=C,ee.name="TrackPuddleShader";const W=new se;W.name="StationPuddles";const we=[],ie=[],_e=new zt,ze=new ge;for(const x of y){const b=at(x);we.push(b);const R=new Ae(b,z);R.name=`Puddle_${x.name}`,R.renderOrder=2,R.frustumCulled=!0,b.computeBoundingSphere(),b.computeBoundingBox(),ie.push(R),W.add(R)}for(const x of h){const b=at(x);we.push(b);const R=new Ae(b,ee);R.name=`TrackPuddle_${x.name}`,R.renderOrder=2,R.frustumCulled=!0,W.add(R)}a&&a.add(W);const te=dt(1463899218),le=(t.dripEmitters??[]).filter(([x,b])=>de(x,b));if(!t.dripEmitters&&y.length>0)for(const x of y)le.push([x.centerX,x.centerZ,.9]);let We=.6;const k=new _t,X=new _,ce=new _,ue=new _,Xe=new _,Ie=new _,Fe=new _,gt=new et(new _(0,1,0),-u),xt=new et,vt=new ne,bt=new ne,yt=new ne,Me=new he,Ze=new _,Ue=new Wt;let ae=-1/0,Pe=0,Ne=0,Le=0;const Oe=new ge,q=new ne;function wt(x){let b=1,R=1,G=0,D=0;for(const N of ie){const{min:oe,max:S}=N.geometry.boundingBox;Oe.multiplyMatrices(z.uniforms.uTextureMatrix.value,N.matrixWorld);let I=0;for(let F=0;F<8;F++){if(q.set(F&1?S.x:oe.x,F&2?S.y:oe.y,F&4?S.z:oe.z,1).applyMatrix4(Oe),q.w<=1e-4){I++;continue}const me=q.x/q.w,Q=q.y/q.w;b=Math.min(b,me),G=Math.max(G,me),R=Math.min(R,Q),D=Math.max(D,Q)}if(I&&I!==8)return!1}if(b>G||R>D)return!1;let E=.005;for(const N of C)N.w>0&&x-N.z<3.6&&(E+=.014*N.w*Math.exp(-1.35*Math.max(0,x-N.z)));const O=Math.max(0,Math.floor((b-E)*M)-2),U=Math.max(0,Math.floor((R-E)*A)-2),K=Math.min(M,Math.ceil((G+E)*M)+2)-O,pe=Math.min(A,Math.ceil((D+E)*A)+2)-U;return K<=0||pe<=0?!1:(B.scissor.set(O,U,K,pe),!0)}let fe=!1;function de(x,b){for(let R=0;R<y.length;R++)if(mt(x,b,y[R])>=0)return!0;return!1}function Ve(x,b,R=1){if(fe)return!1;const G=Number(x),D=Number(b),E=Number(R),O=Number.isFinite(G)?G:0,U=Number.isFinite(D)?D:0,K=Math.max(.05,Math.min(2.5,Number.isFinite(E)?E:1));return C[ye].set(O,U,be,K),ae=-1/0,ye=(ye+1)%H,!0}function Mt(x){return T!==!!x&&(ae=-1/0),T=!!x,z.uniforms.uReflectionsEnabled.value=T?1:0,T}function Pt(){return T}function St(x,b,R,G=!1){if(fe)return;const D=Number.isFinite(x)?x:0;if(be=D,z.uniforms.uTime.value=D,ee.uniforms.uTime.value=D,!J&&le.length>0&&D>=We){const S=Math.floor(te()*le.length),[I,F,me]=le[S],Q=(te()-.5)*.35,Se=(te()-.5)*.35,At=de(I+Q,F+Se)?I+Q:I,Tt=de(I+Q,F+Se)?F+Se:F;Ve(At,Tt,me*(.8+te()*.35)),We=D+1.8+te()*1.6}if(!T||!e||!b||!ie.length)return;const E=R||a;if(!E)return;if(typeof e.getDrawingBufferSize=="function"){e.getDrawingBufferSize(Me);const S=Math.max(2,Math.floor(Me.x*P)),I=Math.max(2,Math.floor(Me.y*P));(S!==M||I!==A)&&(M=S,A=I,B.setSize(M,A),$=!1,z.uniforms.tReflect.value=null,z.uniforms.uTexelSize.value.set(1/M,1/A))}if(b.updateMatrixWorld(),ze.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),_e.setFromProjectionMatrix(ze),!ie.some(S=>_e.intersectsObject(S)))return;b.getWorldPosition(X);const O=b.projectionMatrix.elements[5];if(G&&$&&D>=ae&&D-ae<1/30-1e-7&&X.distanceToSquared(Ze)<.04&&Math.abs(b.quaternion.dot(Ue))>.993&&Math.abs(O-Pe)<.025*Pe){Le++;return}b.getWorldDirection(ce),ue.set(0,1,0).applyQuaternion(b.quaternion).normalize(),k.layers.mask=b.layers.mask,k.layers.disable(ea),k.fov=b.fov,k.zoom=b.zoom,k.aspect=b.aspect,k.near=b.near,k.far=b.far,k.updateProjectionMatrix(),Xe.set(X.x,2*u-X.y,X.z),Ie.set(X.x+ce.x,2*u-(X.y+ce.y),X.z+ce.z),Fe.set(-ue.x,ue.y,-ue.z).normalize(),k.position.copy(Xe),k.up.copy(Fe),k.lookAt(Ie),k.updateMatrixWorld(!0),X.y>u+.03&&ca(k,gt,xt,vt,bt,yt),z.uniforms.uTextureMatrix.value.copy(oa).multiply(k.projectionMatrix).multiply(k.matrixWorldInverse);let U=Ee&&e.info.render.frame>0;U&&e.shadowMap&&e.shadowMap.enabled&&E.traverse(S=>{U&&S.isLight&&S.visible&&S.castShadow&&S.shadow&&!S.shadow.map&&(U=!1)});const K=e.getRenderTarget(),pe=e.shadowMap?e.shadowMap.autoUpdate:!0,N=e.xr?e.xr.enabled:!1;e.shadowMap&&U&&(e.shadowMap.autoUpdate=!1),e.xr&&(e.xr.enabled=!1),d!==E&&(d=E,m=[],E.traverse(S=>{(S.userData.excludeFromReflections||c.has(S.name))&&m.push(S)}));const oe=W.visible;W.visible=!1,w.length=m.length;for(let S=0;S<m.length;S++)w[S]=m[S].visible,m[S].visible=!1;try{B.scissorTest=G&&X.y>u+.03&&wt(D),e.setRenderTarget(B),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(E,k),G&&e.getContext().flush(),z.uniforms.tReflect.value=B.texture,$=!0,ae=D,Ze.copy(X),Ue.copy(b.quaternion),Pe=O,Ne++}finally{W.visible=oe;for(let S=0;S<m.length;S++)m[S].visible=w[S];e.shadowMap&&(e.shadowMap.autoUpdate=pe,e.shadowMap.enabled&&(Ee=!0)),e.xr&&(e.xr.enabled=N),e.setRenderTarget(K)}}function Rt(){let x=0;for(let b=0;b<H;b++){const R=C[b],G=be-R.z;R.w>0&&G>=0&&G<3.6&&x++}return{reflectionsEnabled:T,resolution:$?[M,A]:null,captureCount:Ne,reuseCount:Le,puddleCount:y.length,trackPuddleCount:h.length,activeRipples:x}}function Ye(){if(!fe){fe=!0;for(const x of we)x.dispose();m=null,d=null,z.uniforms.tReflect.value=null,$=!1,z.dispose(),ee.dispose(),B.dispose(),W.parent&&W.parent.remove(W)}}const He=y.map(x=>({name:x.name,centerX:x.centerX,centerZ:x.centerZ,radiusX:x.radiusX,radiusZ:x.radiusZ,y:x.y,lobes:{...x.lobes},outline:Array.from({length:32},(b,R)=>ke(2*Math.PI*R/32,x))}));return{group:W,puddleZones:He,platformPuddleZones:He,isPointInPuddle:de,triggerDripRipple:Ve,setExternalDripDriver(x){J=!!x},update:St,setReflectionsEnabled:Mt,isReflectionsEnabled:Pt,getStats:Rt,getVramBytes:()=>$?M*A*12:0,disposeStation:Ye,dispose:Ye}}const ua={x:0,y:-1,z:0},fa={predicate:(a,e)=>e.walkable===!0},da={predicate:(a,e)=>e.blocksPlayer===!0,stopAtPenetration:!1,targetDistance:.002};function Ca(a,e){const{radius:o,eyeHeightStand:t,eyeHeightCrouch:s}=e,n=c=>new a.RAPIER.Capsule((c+.12)/2-o,o),l=n(t),r=n(s),f=new _,i=new _;function p(c,m,d){f.set(c,d+.38,m);const w=a.raycast(f,ua,.93,tt.WORLD,fa);return!w.hit||w.normal.y<.55?null:a.metadata(w.colliderHandle).walkHeight?.(c,m,w.point.y)??w.point.y}function v(c,m,d){const w=d?r:l,y=(d?s:t)+.12;f.set(c.x,c.y+y/2+.012,c.z),i.set(m.x-c.x,0,m.z-c.z);for(let h=0;h<3;h++){const u=i.length();if(u<1e-6)break;const g=a.shapecast(f,i,u,w,tt.WORLD,da);if(!g.hit){f.add(i);break}const P=Math.max(0,g.distance-5e-4)/u;f.addScaledVector(i,P),i.multiplyScalar(1-P);const{x:M,z:A}=g.normal,B=i.x*M+i.z*A;if(B>=0||M*M+A*A<1e-6)break;const C=B/(M*M+A*A);i.x-=M*C,i.z-=A*C}m.x=f.x,m.z=f.z}return{floor:p,sweep:v}}function ht(a,e){ut(a,e);const o=a.onBeforeCompile,t=a.customProgramCacheKey();a.customProgramCacheKey=()=>t+":satin-enamel",a.onBeforeCompile=(s,n)=>{o(s,n),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      float press = dot(reflectedLight.directDiffuse, vec3(.2126,.7152,.0722))
                  / max(.009, dot(diffuseColor.rgb, vec3(.2126,.7152,.0722)));
      float beam = (1.0 - smoothstep(1.45, 3.6, length(vViewPosition)))
                   * smoothstep(0.7, 3.0, press);
      reflectedLight.directDiffuse *= 1.0 - .865 * beam;
      reflectedLight.directSpecular *= 1.0 - .958 * beam;`)}}function Ce(a,e=!1){const o=new Y({vertexColors:!0,roughness:e?.72:.83,metalness:e?.24:.13});if(!a)return o;e?ut(o,a):ht(o,a);const t=o.onBeforeCompile,s=o.customProgramCacheKey();return o.customProgramCacheKey=()=>s+":line4-hardware-"+Number(e),o.onBeforeCompile=(n,l)=>{t(n,l),n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      // World-locked broken enamel and a thin grazing glint on supplies.
      vec3 patina = floor(vMetroWorldPos * 520.0);
      float grain = fract(dot(fract(patina * vec3(.1031,.11369,.13787)),
                              vec3(21.1,15.9,28.2)));
      outgoingLight *= 0.915 + 0.14 * grain;
      ${e?`
      float glint = 1.0 - abs(dot(normalize(vViewPosition), normal));
      float falloff = 1.0 - smoothstep(2.0, 8.0, length(vViewPosition));
      outgoingLight += vec3(.37,.29,.16) * falloff * glint * glint;
      outgoingLight += .16 * diffuseColor.rgb * falloff;
      `:""}
      #include <opaque_fragment>`)},o}function j(a,e,o,t){const s=new Ae(o,t);return s.name=e,s.receiveShadow=!0,a.add(s),s}function ve(){const a=[];function e(t,s,n,l,r){t.translate(n,l,r);const f=t.attributes.position,i=new Vt(s),p=new Float32Array(3*f.count);for(let v=0;v<f.count;v++)i.toArray(p,3*v);t.setAttribute("color",new L(p,3)),t.index||t.setIndex(Array.from({length:f.count},(v,c)=>c)),a.push(t)}return{add:e,box:(t,s,n,l,r,f,i,p=0)=>e(p?new Ot(s,n,l,1,p):new xe(s,n,l),t,r,f,i),finish:()=>De(a)}}function De(a){const e=Lt(a);for(const o of a)o.dispose();return e}function pa(a){const{box:e,finish:o}=ve(),t=a?9126704:5331786;e(t,.177,.097,.248,0,.052,0,.012),e(2170395,.179,.009,.251,0,.092,0,.004),e(t,.184,.028,.255,0,.11,0,.007),e(13877914,.116,.002,.143,0,.125,0);for(let s=0;s<6;s++)e(4603182,s%3?.082:.051,.002,.006,0,.1265,-.046+s*.015);for(const s of[-1,1])e(11706747,.013,.084,.038,.091*s,.071,0,.003),e(3222049,.015,.009,.024,.094*s,.083,0),e(11245402,.177,.013,.011,0,.12,s*.091),e(3488307,.172,.01,.015,0,.005,s*.096);return o()}function ma(a,e,o){const t=[],s=[],n=[];let l=0;for(const[c,,[m,d,w],,y]of o){let h;if(c.startsWith("ammo-"))h=pa(c==="ammo-mp133");else{const P=Yt(c);t.push(P);const{root:M,parts:A}=P;A.leftHand.visible=A.rightHand.visible=!1,A.glow&&(A.glow.visible=!1),M.updateMatrixWorld(!0);const B=[];M.traverseVisible(T=>{T.isMesh&&B.push(T.geometry.clone().applyMatrix4(T.matrixWorld))}),h=De(B),["mp133","aks74u","pb","saiga12","ak74m","vss","axe"].includes(c)&&h.rotateZ(Math.PI/2),c==="medkit"&&h.rotateX(-Math.PI/2),c==="adrenaline"&&h.rotateX(Math.PI/2);const C=c==="mp133"?1.16:c==="adrenaline"?1.52:1.25;h.scale(C,C,C)}h.rotateY(y),h.computeBoundingBox();const u=h.boundingBox.getCenter(new _);h.translate(m-u.x,d-h.boundingBox.min.y-6e-4,w-u.z);const g=h.index.count;n.push({id:c,start:l,count:g}),l+=g,s.push(h)}for(const c of t)c.dispose();const r=De(s),f=j(a,"ScavengedSupplies",r,Ce(e,!0)),i=r.index,p=i.array.slice();i.setUsage(Te);function v(c){let m=0;for(const d of n)c.has(d.id)||(i.array.set(p.subarray(d.start,d.start+d.count),m),m+=d.count);r.setDrawRange(0,m),f.visible=m>0,i.needsUpdate=!0}return v}function ha(a,e,o,t){if(!globalThis.document?.createElement)return;const s=document.createElement("canvas");s.width=512,s.height=144;const n=s.getContext("2d");n.fillStyle="#d3bd8a",n.fillRect(0,0,512,144),n.fillStyle=n.strokeStyle="#151a16",n.lineWidth=5,n.strokeRect(6,6,500,132),n.textAlign="center",n.font="bold 69px Arial",n.fillText(t?.[0]??(e?"ЩИТ  •  0"+e:"ШЛЮЗ  01"),256,76,472),n.font="bold 32px Arial",n.fillText(t?.[1]??(e?"РЕЗЕРВНОЕ ПИТАНИЕ":"ГЕРМЕТИЗАЦИЯ"),256,119,472),n.fillStyle="#58432d";let l=16504+e;const r=()=>(l=l*16807%2147483647)/2147483647;for(let p=0;p<2500;p++)n.globalAlpha=r()*.56,n.fillRect(r()*512,r()*144,1+r()*5,1+r()*2);const f=new Ut(s);f.colorSpace=Nt,f.anisotropy=4;const i=new Y({map:f,emissiveMap:f,emissive:16770997,emissiveIntensity:.28,roughness:.91});o&&ht(i,o),j(a,"EnamelPlate",new nt(.416,.117),i).position.set(0,.246,.004)}function ot(a,e,o,t,s,n,l){const r=new se;r.name=e?"AuxiliaryPanel0"+e:"ChamberSealControl",r.position.fromArray(o),r.rotation.y=l??(e?Math.PI/2:-Math.PI/2),a.add(r);const f=5134930,i=10003350,p=2303526,v=13604696,{box:c,add:m,finish:d}=ve();if(c(f,.55,.84,.218,0,-.018,-.144,.022),!e)for(const u of[-.29,.23])c(p,.466,.071,.14,0,u,-.301,.008);c(p,.517,.796,.022,0,-.017,-.036,.008),c(5203291,.493,.765,.036,0,-.017,-.017,.009),c(3290681,.202,.355,.032,0,-.067,.013,.01),c(1514266,.094,.29,.025,0,-.07,.027,.006);for(const u of[-1,1]){c(p,.019,.36,.02,.223*u,-.05,.004);for(const g of[-.36,.32]){m(new V(.019,.017,.003,9).rotateX(Math.PI/2),7357741,.217*u,g,.003),m(new V(.012,.012,.013,6).rotateX(Math.PI/2),i,.217*u,g,.009),m(new xe(.017,.002,.002).rotateZ(.53*u+g),p,.217*u,g,.0155);const P=g>0?u>0?.058:.035:.017;c(5785143,.004,P,.001,.214*u,g-P*.5,.002),c(7362114,.002,P*.7,.001,.221*u,g-P*.35,.002)}for(let g=0;g<8;g++)c(1251351,.102,.011,.007,.16*u,-.095-g*.019,.005);for(let g=0;g<2;g++)c(v,.022,.043,.011,u*(.121+g*.039),.079,.011);c(f,.055,.1,.082,.26*u,.1,-.043,.012)}for(const u of[-.057,.057])m(new V(.022,.022,.37,10),p,u,-.605,-.201),c(i,.058,.033,.057,u,-.702,-.204,.004);c(15315783,.339,.045,.006,0,-.322,.006);for(let u=-4;u<=4;u++)m(new xe(.019,.05,.008).rotateZ(-.39),p,u*.036,-.322,.011);m(new V(.058,.062,.036,18).rotateX(Math.PI/2),p,0,.152,.021),m(new lt(.047,.007,6,24),i,0,.152,.046),j(r,"PanelMetal",d(),t);const w=ve();for(const u of[-1,1])w.box(11705204,.022,.028,.127,.038*u,0,.062,.005);w.add(new V(.034,.034,.236,16).rotateZ(Math.PI/2),12338728,0,0,.135);for(const u of[-.113,.113])w.add(new V(.035,.035,.014,16).rotateZ(Math.PI/2),p,u,0,.135);const y=j(r,"BakeliteSwitch",w.finish(),t);y.position.set(0,-.073,.043);const h=j(r,"RelayGlass",new Xt(.042,18,10),new ct({color:16721417,toneMapped:!1}));return h.position.set(0,.152,.045),h.scale.z=.69,ha(r,e,s,n),(u,g)=>{y.rotation.x=.94-u*1.88,u>.93?h.material.color.setRGB(.21,3.8,.85):u>0?h.material.color.setRGB(4,1.85,.08):h.material.color.setRGB(3.7+.84*Math.sin(g*5),.084,.015)}}function ga(a,e){const t=new L(new Float32Array(264),3),s=new L(new Float32Array(264),3),n=new it;n.setAttribute("position",t.setUsage(Te)),n.setAttribute("color",s.setUsage(Te));const l=new It(n,new Ft({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Zt}));l.name="RelayArcsAndLintelDust",l.frustumCulled=!1,a.add(l);const r=new _;let f=-1;function i(p,v,c=!1){const m=p-f;if(l.visible=c||m<.5||v,!l.visible)return;let d=0;for(let w=0;w<44;w++){const y=w*17.345;if(m<.5){const h=Math.max(0,1-m*(1.9+.85*Math.sin(y*5))),u=r.x+.1+(.95+.8*Math.cos(y))*m,g=r.y+1.84*Math.sin(y)*m-4.91*m*m,P=r.z+1.5*Math.cos(11*y)*m;t.setXYZ(d,u,g,P),s.setXYZ(d++,7*h,4*h,1.7*h),t.setXYZ(d,u-.022,g+m*.16-.04*Math.sin(y),P-.03*Math.cos(11*y)),s.setXYZ(d++,2*h,.4*h,0)}else{const h=(w*.791+p*(.39+.15*Math.cos(y)))%1,u=1.59*Math.sin(y)+h*.14*Math.sin(y+p),g=3.09-h*h*2.85,P=e-.4-h*(.52+.4*Math.cos(y)),M=.48*h*(1-h);t.setXYZ(d,u,g,P),s.setXYZ(d++,M,.63*M,.35*M),t.setXYZ(d,u+.003,g-.009-.025*h,P),s.setXYZ(d++,0,0,0)}}t.needsUpdate=s.needsUpdate=!0}return{update:i,spark(p,v){r.copy(p),f=v},clear(){f=-1}}}function xa(a,e,o){const t=new se;t.name="QuarantinePass",t.position.fromArray(e),t.rotation.y=-.28,a.add(t);const{box:s,add:n,finish:l}=ve();s(4547161,.162,.013,.235,0,.006,0,.006),s(14143915,.15,.002,.216,0,.013,0),s(11876385,.147,.002,.029,0,.015,-.091),s(2442299,.051,.002,.063,-.041,.015,-.034);for(let i=0;i<5;i++)s(5919809,i%2?.041:.067,.002,.004,.028,.015,-.061+.012*i);for(let i=0;i<23;i++)s(3159860,i%3?.002:.004,.002,.022,-.064+.0057*i,.015,.083);s(11569747,.044,.005,.034,0,.017,-.115),n(new lt(.027,.005,6,20).rotateX(Math.PI/2),14002002,0,.009,-.148),j(t,"WornBadge",l(),o);const f=j(t,"AccessStrip",new xe(.143,.003,.023),new ct({toneMapped:!1}));return f.position.set(0,.016,.039),(i,p)=>{t.visible=i;const v=1.25+.35*Math.sin(p*5);f.material.color.setRGB(.1*v,2.2*v,1.45*v)}}function Da(a,e,o,t){const s=new se;s.name=o.name??"ZarechnayaCircuit",s.visible=!1,a.add(s);const n=Ce(e),l=ma(s,e,o.pickups),r=o.cabinets.map((v,c)=>ot(s,c+1,v,n,e,o.labels?.[c],o.yaws?.[c])),f=ot(s,0,o.seal,n,e,o.sealLabel),i=ga(s,t),p=o.badge?xa(s,o.badge,Ce(e,!0)):null;return{root:s,refresh:l,breakers:r,seal:f,dust:i,badge:p}}export{Ca as a,Da as b,Ta as c,Ra as d,Sa as e,Ba as f,Aa as g,j as h,ve as i,Ce as m,ot as p,ha as s};
