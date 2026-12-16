import{S as Z}from"./index-BoqkmbK-.js";import{G as re,M as $,I as Dt,b4 as qe,x as Et,i as zt,a1 as j,P as rt,t as Ke,n as Y,aJ as it,aK as lt,aV as Gt,d as ge,W as _t,L as Qe,H as It,k as Je,b5 as et,b6 as tt,l as xe,m as De,a7 as Wt,V as G,B as ct,b7 as Xt,Q as Nt,c as se,b8 as ot,w as Ee,X as ve,aL as ft,a3 as ut,a2 as Ft,av as Zt,ar as Ut,A as Lt,aQ as Ot,S as Vt,a0 as Yt,aS as Ht,f as jt}from"./engine-S-oJPog5.js";import{L as at}from"./navGraph-CfHVv6Wl.js";import{e as dt,f as $t}from"./rendering-BYFJdonG.js";import{a as qt}from"./combat-vuj2DtZv.js";function pt(t){return t==="01_zarechnaya"?"./light/charts.json":`./light/${t}/charts.json`}function Kt(t){if(!/^0[1-5]_[a-z0-9_]+$/.test(t?.id)||Number(t.id.slice(0,2))!==t.index||!t.displayName||!t.qaCameras?.hero||typeof t.build!="function"||!t.guardBandConfig||!t.spawnPoints?.players?.length||t.giManifestUrl!==pt(t.id))throw new TypeError(`Invalid StationPackage: ${t?.id??"missing id"}`);return t}function Co(t){const e={giManifestUrl:pt(t.id),...t};return Object.freeze(Kt(e))}function Do(t,e){const n=new Set,o=new Set,s=new Set;t.removeFromParent(),t.traverse(a=>{if((a.isInstancedMesh||a.isLight)&&a.dispose?.(),a.geometry&&o.add(a.geometry),!a.material)return;const l=Array.isArray(a.material)?a.material:[a.material];for(const r of l)e.ownsMaterial(r)||n.add(r)});for(const a of n){for(const l of Object.values(a))l?.isTexture&&s.add(l);for(const l of Object.values(a.uniforms??{}))l.value?.isTexture&&s.add(l.value);a.dispose()}for(const a of s)e.ownsTexture(a)||a.dispose();for(const a of o)a.dispose();t.clear()}function ie(t,e){const n=t.index?t.toNonIndexed():t;t.index&&t.dispose(),n.computeBoundingBox();const o=n.boundingBox,s=.5*(o.min.x+o.max.x),a=.5*(o.min.y+o.max.y),l=.5*(o.min.z+o.max.z),r=Math.max(1e-5,.5*(o.max.x-o.min.x)),c=Math.max(1e-5,.5*(o.max.y-o.min.y)),i=Math.max(1e-5,.5*(o.max.z-o.min.z));return n.translate(-s,-a,-l),n.scale(e[0]/r,e[1]/c,e[2]/i),n.computeVertexNormals(),n.computeBoundingBox(),n.computeBoundingSphere(),n}function Qt(t){const e=new Gt(.06,0),n=e.getAttribute("position");for(let o=0;o<n.count;o++){const s=n.getX(o),a=n.getY(o),l=n.getZ(o),r=Math.sin(s*73.1+a*41.7+l*29.3),c=1+r*.22;n.setXYZ(o,s*c,a*(.72+r*.16),l*(1.05-r*.18))}return n.needsUpdate=!0,ie(e,t)}function Jt(t){const e=new it;e.moveTo(-.065,-.052),e.lineTo(.062,-.056),e.lineTo(.068,.018),e.lineTo(.022,.056),e.lineTo(-.064,.048),e.closePath();const n=new lt(e,{depth:.014,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:1});return n.rotateX(-Math.PI*.5),ie(n,t)}function eo(t){const e=new it;e.moveTo(-.045,-.026),e.lineTo(.048,-.012),e.lineTo(.012,.032),e.lineTo(-.034,.018),e.closePath();const n=new lt(e,{depth:.006,bevelEnabled:!1});return n.rotateX(-Math.PI*.5),ie(n,t)}function to(t){const e=new rt(.17,.12,5,4);e.rotateX(-Math.PI*.5);const{position:n,uv:o}=e.attributes,s=new Float32Array(n.count*3);for(let a=0;a<n.count;a++){const l=o.getX(a),r=o.getY(a),c=Math.min(l,1-l,r,1-r),i=Math.abs(l+.27*r-.61),m=Math.pow(Math.max(0,r-.56),2)*.082*(.25+.75*l)+.008*i+.0026*Math.sin(l*11.4-r*3.8),f=l<.01?.009*Math.sin(17*r+.1):0;n.setXYZ(a,n.getX(a)+f,m,n.getZ(a)+.002*Math.sin(17*l));const p=(.55+.41*Ke.smoothstep(c,0,.21)+.05*Math.cos(r*18))*(.72+.27*Ke.smoothstep(m,0,.005));s.set([p,p*(.9+c*.2),p*(.78+c*.38)],a*3)}return e.setAttribute("color",new Y(s,3)),ie(e,t)}function oo(t){const e=new j(.022,.028,.032,6),n=e.getAttribute("position");for(let o=0;o<n.count;o++){const s=n.getX(o),a=n.getY(o),l=n.getZ(o),r=Math.cos(s*91-l*57);n.setXYZ(o,s*(1+r*.18),a,l*(1-r*.15))}return n.needsUpdate=!0,ie(e,t)}const ao={concrete_chunks:{baseHalfExtents:[.065,.042,.058],buildGeometry:Qt,material:()=>new $({color:16777215,roughness:.92,metalness:.02})},wall_tiles:{baseHalfExtents:[.07,.009,.058],buildGeometry:Jt,material:()=>new $({color:16777215,roughness:.48,metalness:.06})},glass_shards:{baseHalfExtents:[.048,.004,.032],buildGeometry:eo,material:()=>new $({color:16777215,roughness:.1,metalness:.16,transparent:!0,opacity:.72})},paper_leaves:{baseHalfExtents:[.085,.013,.06],buildGeometry:to,material:()=>new $({color:16777215,roughness:.88,metalness:0,side:zt})},bolts_gravel:{baseHalfExtents:[.026,.016,.026],buildGeometry:oo,material:()=>new $({color:16777215,roughness:.76,metalness:.24})}};function Eo(t,e={}){const n=new re;n.name="MicroDebris",t.add(n);const o=new Map,s=[],a=[],l=e.materials||{},r=new Map;for(const[d,x]of Object.entries(ao)){const M=x.buildGeometry(x.baseHalfExtents),A=l[d]||x.material();M.hasAttribute("color")&&(A.vertexColors=!0),l[d]||a.push(A),r.set(d,{geom:M,mat:A}),s.push(M)}let c=!1,i=!1,u=0;const m={},f=new Worker(new URL(""+new URL("scree.worker-DFBXJx-J.js",import.meta.url).href,import.meta.url),{type:"module"}),g={seed:typeof e.seed=="number"?e.seed:1515340616,station:{platformLength:(e.station??Z).platformLength,platformWidth:(e.station??Z).platformWidth,platformY:(e.station??Z).platformY,trackBedY:(e.station??Z).trackBedY,railTopY:(e.station??Z).railTopY,railGauge:(e.station??Z).railGauge,trackCenterX:(e.station??Z).trackCenterX,outerWallX:(e.station??Z).outerWallX,breach:{...(e.station??Z).breach},northEnd:{...(e.station??Z).northEnd,stepCount:12,stepRun:.35}},supportPoints:Object.fromEntries([...r].map(([d,{geom:x}])=>[d,x.attributes.position.array])),layout:e.layout,columnAABBs:e.columnAABBs||[],benchAABBs:e.benchAABBs||[],exclusionAABBs:e.exclusionAABBs||[],rubbleMoundAABB:e.rubbleMoundAABB||null,rubbleMoundProfile:e.rubbleMoundProfile||null,brokenWindowZones:e.brokenWindowZones||[],mapDisplayPos:e.mapDisplayPos||null,puddleZones:e.puddleZones||[]};let p;const y=new Promise((d,x)=>{p=()=>d({cancelled:!0,totalCount:0,classes:[]}),f.onmessage=M=>{if(i){d({totalCount:0,classes:[]});return}const A=M.data||{totalCount:0,classes:[]};u=A.totalCount||0;const R=[];for(const P of A.classes||[]){const B=r.get(P.name);if(!B||!P.count)continue;const T=new Dt(B.geom,B.mat,P.count);T.name=`Debris_${P.name}`,T.receiveShadow=!0,T.castShadow=!1,T.instanceMatrix.array.set(P.matrices),T.instanceMatrix.setUsage(qe),T.instanceMatrix.needsUpdate=!0;const W=new Et(P.colors,3);W.setUsage(qe),T.instanceColor=W,T.instanceColor.needsUpdate=!0,T.count=P.count,T.computeBoundingBox(),T.computeBoundingSphere(),T.frustumCulled=!0,n.add(T),o.set(P.name,T),m[P.name]=P.count,R.push({name:P.name,count:P.count})}c=!0,f.terminate(),d({totalCount:u,classes:R})},f.onmessageerror=f.onerror=M=>{f.terminate(),x(M instanceof Error?M:new Error(M?.message||"scree.worker.js failed"))}});f.postMessage(g);function w(){return{ready:c,totalCount:u,drawCalls:c?o.size:0,classCounts:{...m}}}function h(){if(!i){i=!0,f.onmessage=f.onerror=f.onmessageerror=null,f.terminate(),p();for(const d of o.values())d.dispose();o.clear(),n.clear();for(const d of s)d.dispose();for(const d of a)d.dispose();t.remove(n)}}return{group:n,ready:y,getStats:w,dispose:h}}const no=31,q=10,so=32,ro=56,Ce=.004,io=new xe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function lo(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function mt(t){let e=t>>>0;return function(){e|=0,e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function ht(t,e){const{p1:n,p2:o,p3:s,p4:a}=e;return .84+.082*Math.sin(t*2+n)+.056*Math.cos(t*3+o)+.036*Math.sin(t*5+s)+.022*Math.cos(t*7+a)}function Ie(t,e){const{lobeConfig:n,normScale:o,gratePinches:s}=e;let a=ht(t,n)*o;if(s&&s.length>0)for(let l=0;l<s.length;l++){const r=s[l];let c=t-r.angle;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;const i=Math.exp(-(c*c)/(2*r.width*r.width)),u=r.maxR;i>.001&&(a=Math.min(a,a*(1-i)+Math.min(a,u)*i))}return Math.min(1,Math.max(.25,a))}function ze(t,e,n,o=[]){const s=t.name||`puddle_${e}`,a=Number(t.centerX),l=Number(t.centerZ),r=Math.max(.05,Number(t.radiusX)),c=Math.max(.05,Number(t.radiusZ)),i=Number.isFinite(t.y)?Number(t.y):n;let u=t.lobes;if(!u||typeof u.p1!="number"){const p=lo(s)^(e+1)*2654435761,y=mt(p);u={p1:y()*Math.PI*2,p2:y()*Math.PI*2,p3:y()*Math.PI*2,p4:y()*Math.PI*2}}let m=.001;for(let p=0;p<256;p++){const y=p/256*Math.PI*2,w=ht(y,u);w>m&&(m=w)}const f=.992/m,g=[];if(o.length)for(const p of o){const y=[[p.minX,p.minZ],[p.maxX,p.minZ],[p.minX,p.maxZ],[p.maxX,p.maxZ],[.5*(p.minX+p.maxX),.5*(p.minZ+p.maxZ)]];let w=1/0,h=0;for(const[d,x]of y){const M=(d-a)/r,A=(x-l)/c,R=Math.hypot(M,A);R<w&&(w=R,h=Math.atan2(A,M))}w<1.03&&g.push({angle:h,width:.34,maxR:Math.max(.28,w-.045)})}return{name:s,centerX:a,centerZ:l,radiusX:r,radiusZ:c,y:i,lobes:{...u},lobeConfig:u,normScale:f,gratePinches:g}}function gt(t,e,n){const o=(t-n.centerX)/n.radiusX,s=(e-n.centerZ)/n.radiusZ,a=Math.hypot(o,s);if(a>1)return-(a-1);if(a<1e-6)return 1;const l=Math.atan2(s,o),r=Ie(l,n);return a<=r?1-a/r:-(a-r)}function zo(t,e=[]){const n=t.map((o,s)=>ze(o,s,0,e));return(o,s)=>{for(const a of n)if(gt(o,s,a)>=0)return!0;return!1}}function nt(t){const e=so,n=ro,o=1+e*n,s=new Float32Array(o*3),a=new Float32Array(o*3),l=new Float32Array(o*2),r=new Float32Array(o),c=[];s[0]=t.centerX,s[1]=t.y,s[2]=t.centerZ,a[0]=0,a[1]=1,a[2]=0,l[0]=.5,l[1]=.5,r[0]=1;let i=1;for(let m=1;m<=e;m++){const f=m/e,g=1-f;for(let p=0;p<n;p++){const y=p/n*Math.PI*2,w=Ie(y,t),h=f*w,d=Math.cos(y),x=Math.sin(y),M=t.centerX+d*h*t.radiusX,A=t.centerZ+x*h*t.radiusZ;s[i*3]=M,s[i*3+1]=t.y,s[i*3+2]=A,a[i*3]=0,a[i*3+1]=1,a[i*3+2]=0,l[i*2]=.5+.5*d*h,l[i*2+1]=.5+.5*x*h,r[i]=g,i++}}for(let m=0;m<n;m++){const f=(m+1)%n;c.push(0,1+f,1+m)}for(let m=1;m<e;m++){const f=1+(m-1)*n,g=1+m*n;for(let p=0;p<n;p++){const y=(p+1)%n,w=f+p,h=f+y,d=g+p,x=g+y;c.push(w,h,x),c.push(w,x,d)}}const u=new ct;return u.setAttribute("position",new Y(s,3)),u.setAttribute("normal",new Y(a,3)),u.setAttribute("uv",new Y(l,2)),u.setAttribute("aEdgeDist",new Y(r,1)),u.setIndex(c),u.computeBoundingBox(),u.computeBoundingSphere(),u}const co=`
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
`,xt=`
float filmHash(vec2 c) {
  vec3 a = fract(c.xyx * vec3(0.1031,0.1030,0.0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}
float filmNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(filmHash(i),filmHash(i+vec2(1.,0.)),f.x),
             mix(filmHash(i+vec2(0.,1.)),filmHash(i+1.),f.x),f.y);
}
`,fo=`
${xt}
#include <fog_pars_fragment>

uniform sampler2D tReflect;
uniform float uTime;
uniform float uReflectionsEnabled;
uniform vec2 uTexelSize;
uniform vec3 uWaterTint;
uniform float uOilSheen;
uniform vec2 uGlintCenter;
uniform vec3 uGlintColor;
uniform vec4 uRipples[${q}];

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
  for (int i = 0; i < ${q}; i++) {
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
  float film = 0., grain = 0., muck = 0.;
  if (uOilSheen > 0.) {
    vec2 flow = p + .29 * vec2(sin(1.7*p.y),cos(p.x*2.9));
    grain = filmNoise(flow * 6.7);
    film = filmNoise(flow * 1.16 + grain * .32);
    muck = filmNoise(p * 18.3) * .28 + grain * .29 + film * .43;
  }
  float rough = smoothstep(.075,.104,uOilSheen) * smoothstep(.33,.79,muck);
  vec2 blurStep = uTexelSize * (.85 + 2.3*rough);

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
    float coat = smoothstep(.39,.60,film*.68 + grain*.32);
    float phase = film*26. + grain*5.7 + NdotV*6. + sin(uTime*.21 + grain)*.48;
    vec3 interference = .015 + .011 * cos(phase + vec3(.0,2.1,4.2));
    baseWaterTint += interference * coat * uOilSheen;
  }
  float bankNoise = 0.055 * sin(p.x * 17.0 + p.y * 5.0) * sin(p.y * 22.0 - p.x * 7.0);
  float edgeMask = smoothstep(.016 + rough*.081, .23 + bankNoise + rough*.21, vEdgeDist);

  // Deepen the continuous water film without boosting its Fresnel reflectance.
  // Wet granite in the floor shader carries the transition outside this surface.
  // Show uneven patches of granite through the shallow red concourse pools.
  float surfaceAlpha = mix(.67 - .33*rough,.97,F);
  vec3 col = mix(baseWaterTint, reflectedColor, clamp(F / surfaceAlpha, 0.0, 1.0));
  float alpha = edgeMask * surfaceAlpha;

  gl_FragColor = vec4(col, alpha);

  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,uo=`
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
`,po=`
${xt}
#include <fog_pars_fragment>

uniform float uTime;
uniform vec3 uWaterTint;
uniform float uOilSheen;
uniform vec2 uGlintCenter;
uniform vec3 uGlintColor;
uniform vec4 uRipples[${q}];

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

  for (int i = 0; i < ${q}; i++) {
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

  if (uOilSheen > .5) {
    float layer = filmNoise(p*1.5 + .31*filmNoise(p*7.));
    oilSheen = (.015 + .01*cos(29.*layer + NdotV*6. + vec3(.0,2.1,4.2))) * smoothstep(.35,.68,layer);
  }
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
`;function mo(t,e,n,o,s,a){if(n.copy(e).applyMatrix4(t.matrixWorldInverse),a.set(n.normal.x,n.normal.y,n.normal.z,n.constant),a.w>=-1e-4)return!1;const l=t.projectionMatrix,r=t.projectionMatrixInverse;r.copy(l).invert(),o.set(a.x>0?1:a.x<0?-1:0,a.y>0?1:a.y<0?-1:0,1,1),s.copy(o).applyMatrix4(r);const c=a.dot(s);if(!(c>1e-4))return!1;const i=2/c,u=l.elements;return u[2]=a.x*i,u[6]=a.y*i,u[10]=a.z*i+1,u[14]=a.w*i,!0}function Go(t,e,n={}){const{profile:o={},puddleZones:s=o.puddleZones??[],trackPuddles:a=o.trackPuddles??[],grates:l=o.grates??[],platformY:r=o.platformY??0,trackBedY:c=o.trackBedY??r,includeTrackPuddles:i=!0,reflectionsEnabled:u=!0,resolutionScale:m=.5}=n,f=new Set(o.reflectionSkipNames??[]);let g=null,p=null;const y=[],w=[],h=(s??[]).map((v,b)=>ze(v,b,r+Ce,l)),d=i?a.map((v,b)=>ze(v,b,c+Ce)):[],x=h[0]?.y??r+Ce,M=new ge(1280,720);e&&typeof e.getDrawingBufferSize=="function"&&e.getDrawingBufferSize(M);const A=Math.max(.125,Math.min(1,Number(m)||.5));let R=Math.max(2,Math.floor((M.x||1280)*A)),P=Math.max(2,Math.floor((M.y||720)*A));const B=new _t(R,P,{type:It,minFilter:Qe,magFilter:Qe,depthBuffer:!0,generateMipmaps:!1});B.texture.name="PuddlePlanarReflection";const T=[];for(let v=0;v<q;v++)T.push(new se(0,0,-100,0));let W=!!u,We=!!n.externalDripDriver,ye=0,we=0,Me=!1,Q=!1;const Xe=(v,b,k)=>({uWaterTint:{value:new G(...v??[.018,.021,.024])},uOilSheen:{value:b??0},uGlintCenter:{value:new ge(...o.glint?.center??[0,0])},uGlintColor:{value:new G(...k??[0,0,0])}}),_=new Je({uniforms:et.merge([tt.fog,{...Xe(o.tint,o.oilSheen,o.glint?.platform),tReflect:{value:null},uTextureMatrix:{value:new xe},uTime:{value:0},uReflectionsEnabled:{value:W?1:0},uTexelSize:{value:new ge(1/R,1/P)},uRipples:{value:null}}]),vertexShader:co,fragmentShader:fo,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!0,fog:!0});_.uniforms.uRipples.value=T,_.name="PlatformPuddleShader";const ee=new Je({uniforms:et.merge([tt.fog,{...Xe(o.trackTint,o.trackOilSheen,o.glint?.track),uTime:{value:0},uRipples:{value:null}}]),vertexShader:uo,fragmentShader:po,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!0,fog:!0});ee.uniforms.uRipples.value=T,ee.name="TrackPuddleShader";const X=new re;X.name="StationPuddles";const Se=[],le=[],Ne=new Xt,Fe=new xe;for(const v of h){const b=nt(v);Se.push(b);const k=new De(b,_);k.name=`Puddle_${v.name}`,k.renderOrder=2,k.frustumCulled=!0,b.computeBoundingSphere(),b.computeBoundingBox(),le.push(k),X.add(k)}for(const v of d){const b=nt(v);Se.push(b);const k=new De(b,ee);k.name=`TrackPuddle_${v.name}`,k.renderOrder=2,k.frustumCulled=!0,X.add(k)}t&&t.add(X);const te=mt(1463899218),ce=(o.dripEmitters??[]).filter(([v,b])=>me(v,b));if(!o.dripEmitters&&h.length>0)for(const v of h)ce.push([v.centerX,v.centerZ,.9]);let Ze=.6;const C=new Wt,I=new G,fe=new G,ue=new G,Ue=new G,Le=new G,Oe=new G,bt=new ot(new G(0,1,0),-x),yt=new ot,wt=new se,Mt=new se,St=new se,Pe=new ge,Re=new G,Ae=new Nt;let oe=-1/0,ke=0,Ve=0,Ye=0;const de=new xe,J=new se;function Pt(v){let b=1,k=1,z=0,U=0;for(const L of le){const{min:ae,max:ne}=L.geometry.boundingBox;de.multiplyMatrices(_.uniforms.uTextureMatrix.value,L.matrixWorld);let S=0;for(let E=0;E<8;E++){if(J.set(E&1?ne.x:ae.x,E&2?ne.y:ae.y,E&4?ne.z:ae.z,1).applyMatrix4(de),J.w<=1e-4){S++;continue}const N=J.x/J.w,V=J.y/J.w;b=Math.min(b,N),z=Math.max(z,N),k=Math.min(k,V),U=Math.max(U,V)}if(S&&S!==8)return!1}if(b>z||k>U)return!1;let D=.005;for(const L of T)L.w>0&&v-L.z<3.6&&(D+=.014*L.w*Math.exp(-1.35*Math.max(0,v-L.z)));const F=Math.max(0,Math.floor((b-D)*R)-2),H=Math.max(0,Math.floor((k-D)*P)-2),O=Math.min(R,Math.ceil((z+D)*R)+2)-F,he=Math.min(P,Math.ceil((U+D)*P)+2)-H;return O<=0||he<=0?!1:(B.scissor.set(F,H,O,he),!0)}let pe=!1;function me(v,b){for(let k=0;k<h.length;k++)if(gt(v,b,h[k])>=0)return!0;return!1}function He(v,b,k=1){if(pe)return!1;const z=Number(v),U=Number(b),D=Number(k),F=Number.isFinite(z)?z:0,H=Number.isFinite(U)?U:0,O=Math.max(.05,Math.min(2.5,Number.isFinite(D)?D:1));return T[we].set(F,H,ye,O),oe=-1/0,we=(we+1)%q,!0}function Rt(v){return W!==!!v&&(oe=-1/0),W=!!v,_.uniforms.uReflectionsEnabled.value=W?1:0,W}function At(){return W}function kt(v,b,k,z=!1,U=!1){if(pe)return;const D=Number.isFinite(v)?v:0;if(ye=D,_.uniforms.uTime.value=D,ee.uniforms.uTime.value=D,!We&&ce.length>0&&D>=Ze){const S=Math.floor(te()*ce.length),[E,N,V]=ce[S],Te=(te()-.5)*.35,Be=(te()-.5)*.35,Bt=me(E+Te,N+Be)?E+Te:E,Ct=me(E+Te,N+Be)?N+Be:N;He(Bt,Ct,V*(.8+te()*.35)),Ze=D+1.8+te()*1.6}if(!W||!e||!b||!le.length)return;const F=k||t;if(!F)return;if(typeof e.getDrawingBufferSize=="function"){e.getDrawingBufferSize(Pe);const S=Math.max(2,Math.floor(Pe.x*A)),E=Math.max(2,Math.floor(Pe.y*A));(S!==R||E!==P)&&(R=S,P=E,B.setSize(R,P),Q=!1,_.uniforms.tReflect.value=null,_.uniforms.uTexelSize.value.set(1/R,1/P))}if(b.updateMatrixWorld(),Fe.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),Ne.setFromProjectionMatrix(Fe),!le.some(S=>Ne.intersectsObject(S)))return;b.getWorldPosition(I);const H=b.projectionMatrix.elements[5];if(z&&Q&&D>=oe&&D-oe<1/(U&&I.distanceToSquared(Re)<.004&&Math.abs(b.quaternion.dot(Ae))>.9996?20:30)-1e-7&&I.distanceToSquared(Re)<.04&&Math.abs(b.quaternion.dot(Ae))>.993&&Math.abs(H-ke)<.025*ke){Ye++;return}b.getWorldDirection(fe),ue.set(0,1,0).applyQuaternion(b.quaternion).normalize(),C.layers.mask=b.layers.mask,C.layers.disable(no),C.fov=b.fov,C.zoom=b.zoom,C.aspect=b.aspect,C.near=b.near,C.far=b.far,C.updateProjectionMatrix(),Ue.set(I.x,2*x-I.y,I.z),Le.set(I.x+fe.x,2*x-(I.y+fe.y),I.z+fe.z),Oe.set(-ue.x,ue.y,-ue.z).normalize(),C.position.copy(Ue),C.up.copy(Oe),C.lookAt(Le),C.updateMatrixWorld(!0),I.y>x+.03&&mo(C,bt,yt,wt,Mt,St),_.uniforms.uTextureMatrix.value.copy(io).multiply(C.projectionMatrix).multiply(C.matrixWorldInverse),p!==F&&(p=F,g=[],y.length=0,Me=!1,F.traverse(S=>{S.isLight&&S.shadow&&y.push(S),(S.userData.excludeFromReflections||f.has(S.name))&&g.push(S)}));let O=Me&&e.info.render.frame>0;if(O&&e.shadowMap?.enabled){for(const S of y)if(S.visible&&S.castShadow&&!S.shadow.map){O=!1;break}}const he=e.getRenderTarget(),L=e.shadowMap?e.shadowMap.autoUpdate:!0,ae=e.xr?e.xr.enabled:!1;e.shadowMap&&O&&(e.shadowMap.autoUpdate=!1),e.xr&&(e.xr.enabled=!1);const ne=X.visible;X.visible=!1,w.length=g.length;for(let S=0;S<g.length;S++)w[S]=g[S].visible,g[S].visible=!1;try{if(B.scissorTest=z&&I.y>x+.03&&Pt(D),B.scissorTest){const{x:S,y:E,z:N,w:V}=B.scissor;B.viewport.copy(B.scissor),de.set(R/N,0,0,(R-2*S-N)/N,0,P/V,0,(P-2*E-V)/V,0,0,1,0,0,0,0,1),C.projectionMatrix.premultiply(de),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}else B.viewport.set(0,0,R,P);e.setRenderTarget(B),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(F,C),z&&e.getContext().flush(),_.uniforms.tReflect.value=B.texture,Q=!0,oe=D,Re.copy(I),Ae.copy(b.quaternion),ke=H,Ve++}finally{X.visible=ne;for(let S=0;S<g.length;S++)g[S].visible=w[S];e.shadowMap&&(e.shadowMap.autoUpdate=L,e.shadowMap.enabled&&(Me=!0)),e.xr&&(e.xr.enabled=ae),e.setRenderTarget(he)}}function Tt(){let v=0;for(let b=0;b<q;b++){const k=T[b],z=ye-k.z;k.w>0&&z>=0&&z<3.6&&v++}return{reflectionsEnabled:W,resolution:Q?[R,P]:null,captureCount:Ve,reuseCount:Ye,puddleCount:h.length,trackPuddleCount:d.length,activeRipples:v}}function je(){if(!pe){pe=!0;for(const v of Se)v.dispose();g=null,p=null,y.length=0,_.uniforms.tReflect.value=null,Q=!1,_.dispose(),ee.dispose(),B.dispose(),X.parent&&X.parent.remove(X)}}const $e=h.map(v=>({name:v.name,centerX:v.centerX,centerZ:v.centerZ,radiusX:v.radiusX,radiusZ:v.radiusZ,y:v.y,lobes:{...v.lobes},outline:Array.from({length:32},(b,k)=>Ie(2*Math.PI*k/32,v))}));return{group:X,puddleZones:$e,platformPuddleZones:$e,isPointInPuddle:me,triggerDripRipple:He,setExternalDripDriver(v){We=!!v},update:kt,setReflectionsEnabled:Rt,isReflectionsEnabled:At,getStats:Tt,getVramBytes:()=>Q?R*P*12:0,disposeStation:je,dispose:je}}const ho={x:0,y:-1,z:0},go={predicate:(t,e)=>e.walkable===!0},xo={predicate:(t,e)=>e.blocksPlayer===!0,stopAtPenetration:!1,targetDistance:.002};function _o(t,e){const{radius:n,eyeHeightStand:o,eyeHeightCrouch:s}=e,a=f=>new t.RAPIER.Capsule((f+.12)/2-n,n),l=a(o),r=a(s),c=new G,i=new G;function u(f,g,p){c.set(f,p+.38,g);const y=t.raycast(c,ho,.93,at.WORLD,go);return!y.hit||y.normal.y<.55?null:t.metadata(y.colliderHandle).walkHeight?.(f,g,y.point.y)??y.point.y}function m(f,g,p){const y=p?r:l,w=(p?s:o)+.12;c.set(f.x,f.y+w/2+.012,f.z),i.set(g.x-f.x,0,g.z-f.z);for(let h=0;h<3;h++){const d=i.length();if(d<1e-6)break;const x=t.shapecast(c,i,d,y,at.WORLD,xo);if(!x.hit){c.add(i);break}const M=Math.max(0,x.distance-5e-4)/d;c.addScaledVector(i,M),i.multiplyScalar(1-M);const{x:A,z:R}=x.normal,P=i.x*A+i.z*R;if(P>=0||A*A+R*R<1e-6)break;const B=P/(A*A+R*R);i.x-=A*B,i.z-=R*B}g.x=c.x,g.z=c.z}return{floor:u,sweep:m}}function vo(t,{pack:e,restore:n,preview:o}){const s=new Set(["focus","inside","prompt"]);return{networkState(){const a={};for(const l of Object.keys(t))if(!s.has(l)){const r=t[l];a[l]=typeof r=="number"?Math.round(r*1e3)/1e3:r}return{data:a,items:e()}},applyReplica(a,l,r){if(!(!a?.data||!Array.isArray(a.items))){for(const c of Object.keys(t)){if(s.has(c))continue;const i=a.data[c];(typeof i==typeof t[c]||c==="carrying"&&(i===null||typeof i=="string"))&&(t[c]=i)}Object.assign(t,o(l)),n(a.items,r)}},preview:o}}function Io({state:t,done:e,all:n,safeRoom:o,art:s,focus:a,refresh:l}){let r=-1;return vo(t,{pack:()=>n.flatMap((c,i)=>e.has(c.id)?[i]:[]),restore(c,i){let u=0;for(const m of c)n[m]&&(u|=1<<m);u!==r&&(r=u,e.clear(),n.forEach((m,f)=>{u&1<<f&&e.add(m.id)}),s.refresh(e)),l(i)},preview(c){const i=t.inside,u=o.inside(c.position);t.inside=u;const m=a(c);t.inside=i;const f=!m||m.kind==="seal"||m.kind==="locker"?"":m.kind==="pickup"?"Pick up ":"Hold · ",g=m?.id==="reroute"&&!t.traversed?"Switch locked · Cross the wreck":m?f+m.label:"";return{inside:u,focus:m?.id??"",prompt:g}}})}function vt(t,e){dt(t,e);const n=t.onBeforeCompile,o=t.customProgramCacheKey();t.customProgramCacheKey=()=>o+":satin-enamel",t.onBeforeCompile=(s,a)=>{n(s,a),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      float press = dot(reflectedLight.directDiffuse, vec3(.2126,.7152,.0722))
                  / max(.009, dot(diffuseColor.rgb, vec3(.2126,.7152,.0722)));
      float beam = (1.0 - smoothstep(1.45, 3.6, length(vViewPosition)))
                   * smoothstep(0.7, 3.0, press);
      reflectedLight.directDiffuse *= 1.0 - .865 * beam;
      reflectedLight.directSpecular *= 1.0 - .958 * beam;`)}}function Ge(t,e=!1){const n=new $({vertexColors:!0,roughness:e?.72:.83,metalness:e?.24:.13});if(!t)return n;e?(dt(n,t),$t(n)):vt(n,t);const o=n.onBeforeCompile,s=n.customProgramCacheKey();return n.customProgramCacheKey=()=>s+":line4-hardware-v2-"+Number(e),n.onBeforeCompile=(a,l)=>{o(a,l),a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
      // World-locked broken enamel and a thin grazing glint on supplies.
      vec3 patina = floor(vMetroWorldPos * 520.0);
      float grain = fract(dot(fract(patina * vec3(.1031,.11369,.13787)),
                              vec3(21.1,15.9,28.2)));
      ${e?`
      // The mixed batch contains neutral blackened hardware as well as
      // coloured cloth and printed labels. The pale dielectric shoulder
      // on those labels should not turn dark metal into flat grey paint.
      vec3 coat = vColor.rgb;
      float chroma = max(max(coat.r,coat.g),coat.b) - min(min(coat.r,coat.g),coat.b);
      float patinaMask = (1.0 - smoothstep(.042,.083,chroma))
                       * (1.0 - smoothstep(.17,.30,max(max(coat.r,coat.g),coat.b)));
      const vec3 response = vec3(.2126,.7152,.0722);
      float beamLevel = dot(response,reflectedLight.directDiffuse)
                      / max(.0002,dot(response,material.diffuseColor));
      float shoulder = patinaMask * smoothstep(.23,1.14,beamLevel)
                     * (1.0 - smoothstep(2.6,4.6,length(vViewPosition)));
      // Inverse of the near-field washout only. Keep the indirect probes
      // intact and retain a fine highlight on the smoothest bevels.
      outgoingLight -= shoulder * (.885 * reflectedLight.directDiffuse
                                 + .64 * reflectedLight.directSpecular);
      float glint = 1.0 - abs(dot(normalize(vViewPosition), normal));
      float falloff = 1.0 - smoothstep(2.0, 8.0, length(vViewPosition));
      // Keep dark straps separate from the floor without a chalk outline.
      float sheen = falloff * glint * glint * (.22 + .78 * grain);
      outgoingLight += vec3(.084,.068,.039) * sheen;
      outgoingLight += .067 * diffuseColor.rgb * falloff;
      `:""}
      outgoingLight *= 0.915 + 0.14 * grain;
      #include <opaque_fragment>`)},n}function K(t,e,n,o){const s=new De(n,o);return s.name=e,s.receiveShadow=!0,t.add(s),s}function be(){const t=[];function e(o,s,a,l,r){o.translate(a,l,r);const c=o.attributes.position,i=new jt(s),u=new Float32Array(3*c.count);for(let m=0;m<c.count;m++)i.toArray(u,3*m);o.setAttribute("color",new Y(u,3)),o.index||o.setIndex(Array.from({length:c.count},(m,f)=>f)),t.push(o)}return{add:e,box:(o,s,a,l,r,c,i,u=0)=>e(u?new Ht(s,a,l,1,u):new ve(s,a,l),o,r,c,i),finish:()=>_e(t)}}function _e(t){const e=Yt(t);for(const n of t)n.dispose();return e}function bo(t){const{box:e,finish:n}=be(),o=t?9126704:5331786;e(o,.177,.097,.248,0,.052,0,.012),e(2170395,.179,.009,.251,0,.092,0,.004),e(o,.184,.028,.255,0,.11,0,.007),e(13877914,.116,.002,.143,0,.125,0);for(let s=0;s<6;s++)e(4603182,s%3?.082:.051,.002,.006,0,.1265,-.046+s*.015);for(const s of[-1,1])e(11706747,.013,.084,.038,.091*s,.071,0,.003),e(3222049,.015,.009,.024,.094*s,.083,0),e(11245402,.177,.013,.011,0,.12,s*.091),e(3488307,.172,.01,.015,0,.005,s*.096);return n()}function yo(t,e,n){const o=[],s=[],a=[];let l=0;for(const[f,,[g,p,y],,w]of n){let h;if(f.startsWith("ammo-"))h=bo(f==="ammo-mp133");else{const M=qt(f);o.push(M);const{root:A,parts:R}=M;R.leftHand.visible=R.rightHand.visible=!1,R.glow&&(R.glow.visible=!1),A.updateMatrixWorld(!0);const P=[];A.traverseVisible(T=>{T.isMesh&&P.push(T.geometry.clone().applyMatrix4(T.matrixWorld))}),h=_e(P),["mp133","aks74u","pb","saiga12","ak74m","vss","axe"].includes(f)&&h.rotateZ(Math.PI/2),f==="medkit"&&h.rotateX(-Math.PI/2),f==="adrenaline"&&h.rotateX(Math.PI/2);const B=f==="mp133"?1.16:f==="adrenaline"?1.52:1.25;h.scale(B,B,B)}h.rotateY(w),h.computeBoundingBox();const d=h.boundingBox.getCenter(new G);h.translate(g-d.x,p-h.boundingBox.min.y-6e-4,y-d.z);const x=h.index.count;a.push({id:f,start:l,count:x}),l+=x,s.push(h)}for(const f of o)f.dispose();const r=_e(s),c=K(t,"ScavengedSupplies",r,Ge(e,!0)),i=r.index,u=i.array.slice();i.setUsage(Ee);function m(f){let g=0;for(const p of a)f.has(p.id)||(i.array.set(u.subarray(p.start,p.start+p.count),g),g+=p.count);r.setDrawRange(0,g),c.visible=g>0,i.needsUpdate=!0}return m}function wo(t,e,n,o){if(!globalThis.document?.createElement)return;const s=document.createElement("canvas");s.width=512,s.height=144;const a=s.getContext("2d");a.fillStyle="#d3bd8a",a.fillRect(0,0,512,144),a.fillStyle=a.strokeStyle="#151a16",a.lineWidth=5,a.strokeRect(6,6,500,132),a.textAlign="center",a.font="bold 69px Arial",a.fillText(o?.[0]??(e?"ЩИТ  •  0"+e:"ШЛЮЗ  01"),256,76,472),a.font="bold 32px Arial",a.fillText(o?.[1]??(e?"РЕЗЕРВНОЕ ПИТАНИЕ":"ГЕРМЕТИЗАЦИЯ"),256,119,472),a.fillStyle="#58432d";let l=16504+e;const r=()=>(l=l*16807%2147483647)/2147483647;for(let u=0;u<2500;u++)a.globalAlpha=r()*.56,a.fillRect(r()*512,r()*144,1+r()*5,1+r()*2);const c=new Ot(s);c.colorSpace=Vt,c.anisotropy=4;const i=new $({map:c,emissiveMap:c,emissive:16770997,emissiveIntensity:.28,roughness:.91});n&&vt(i,n),K(t,"EnamelPlate",new rt(.416,.117),i).position.set(0,.246,.004)}function st(t,e,n,o,s,a,l){const r=new re;r.name=e?"AuxiliaryPanel0"+e:"ChamberSealControl",r.position.fromArray(n),r.rotation.y=l??(e?Math.PI/2:-Math.PI/2),t.add(r);const c=5134930,i=10003350,u=2303526,m=13604696,{box:f,add:g,finish:p}=be();if(f(c,.55,.84,.218,0,-.018,-.144,.022),!e)for(const d of[-.29,.23])f(u,.466,.071,.14,0,d,-.301,.008);f(u,.517,.796,.022,0,-.017,-.036,.008),f(5203291,.493,.765,.036,0,-.017,-.017,.009),f(3290681,.202,.355,.032,0,-.067,.013,.01),f(1514266,.094,.29,.025,0,-.07,.027,.006);for(const d of[-1,1]){f(u,.019,.36,.02,.223*d,-.05,.004);for(const x of[-.36,.32]){g(new j(.019,.017,.003,9).rotateX(Math.PI/2),7357741,.217*d,x,.003),g(new j(.012,.012,.013,6).rotateX(Math.PI/2),i,.217*d,x,.009),g(new ve(.017,.002,.002).rotateZ(.53*d+x),u,.217*d,x,.0155);const M=x>0?d>0?.058:.035:.017;f(5785143,.004,M,.001,.214*d,x-M*.5,.002),f(7362114,.002,M*.7,.001,.221*d,x-M*.35,.002)}for(let x=0;x<8;x++)f(1251351,.102,.011,.007,.16*d,-.095-x*.019,.005);for(let x=0;x<2;x++)f(m,.022,.043,.011,d*(.121+x*.039),.079,.011);f(c,.055,.1,.082,.26*d,.1,-.043,.012)}for(const d of[-.057,.057])g(new j(.022,.022,.37,10),u,d,-.605,-.201),f(i,.058,.033,.057,d,-.702,-.204,.004);f(15315783,.339,.045,.006,0,-.322,.006);for(let d=-4;d<=4;d++)g(new ve(.019,.05,.008).rotateZ(-.39),u,d*.036,-.322,.011);g(new j(.058,.062,.036,18).rotateX(Math.PI/2),u,0,.152,.021),g(new ft(.047,.007,6,24),i,0,.152,.046),K(r,"PanelMetal",p(),o);const y=be();for(const d of[-1,1])y.box(11705204,.022,.028,.127,.038*d,0,.062,.005);y.add(new j(.034,.034,.236,16).rotateZ(Math.PI/2),12338728,0,0,.135);for(const d of[-.113,.113])y.add(new j(.035,.035,.014,16).rotateZ(Math.PI/2),u,d,0,.135);const w=K(r,"BakeliteSwitch",y.finish(),o);w.position.set(0,-.073,.043);const h=K(r,"RelayGlass",new Ft(.042,18,10),new ut({color:16721417,toneMapped:!1}));return h.position.set(0,.152,.045),h.scale.z=.69,wo(r,e,s,a),(d,x)=>{w.rotation.x=.94-d*1.88,d>.93?h.material.color.setRGB(.21,3.8,.85):d>0?h.material.color.setRGB(4,1.85,.08):h.material.color.setRGB(3.7+.84*Math.sin(x*5),.084,.015)}}function Mo(t,e){const o=new Y(new Float32Array(264),3),s=new Y(new Float32Array(264),3),a=new ct;a.setAttribute("position",o.setUsage(Ee)),a.setAttribute("color",s.setUsage(Ee));const l=new Zt(a,new Ut({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Lt}));l.name="RelayArcsAndLintelDust",l.frustumCulled=!1,t.add(l);const r=new G;let c=-1;function i(u,m,f=!1){const g=u-c;if(l.visible=f||g<.5||m,!l.visible)return;let p=0;for(let y=0;y<44;y++){const w=y*17.345;if(g<.5){const h=Math.max(0,1-g*(1.9+.85*Math.sin(w*5))),d=r.x+.1+(.95+.8*Math.cos(w))*g,x=r.y+1.84*Math.sin(w)*g-4.91*g*g,M=r.z+1.5*Math.cos(11*w)*g;o.setXYZ(p,d,x,M),s.setXYZ(p++,7*h,4*h,1.7*h),o.setXYZ(p,d-.022,x+g*.16-.04*Math.sin(w),M-.03*Math.cos(11*w)),s.setXYZ(p++,2*h,.4*h,0)}else{const h=(y*.791+u*(.39+.15*Math.cos(w)))%1,d=1.59*Math.sin(w)+h*.14*Math.sin(w+u),x=3.09-h*h*2.85,M=e-.4-h*(.52+.4*Math.cos(w)),A=.48*h*(1-h);o.setXYZ(p,d,x,M),s.setXYZ(p++,A,.63*A,.35*A),o.setXYZ(p,d+.003,x-.009-.025*h,M),s.setXYZ(p++,0,0,0)}}o.needsUpdate=s.needsUpdate=!0}return{update:i,spark(u,m){r.copy(u),c=m},clear(){c=-1}}}function So(t,e,n){const o=new re;o.name="QuarantinePass",o.position.fromArray(e),o.rotation.y=-.28,t.add(o);const{box:s,add:a,finish:l}=be();s(4547161,.162,.013,.235,0,.006,0,.006),s(14143915,.15,.002,.216,0,.013,0),s(11876385,.147,.002,.029,0,.015,-.091),s(2442299,.051,.002,.063,-.041,.015,-.034);for(let i=0;i<5;i++)s(5919809,i%2?.041:.067,.002,.004,.028,.015,-.061+.012*i);for(let i=0;i<23;i++)s(3159860,i%3?.002:.004,.002,.022,-.064+.0057*i,.015,.083);s(11569747,.044,.005,.034,0,.017,-.115),a(new ft(.027,.005,6,20).rotateX(Math.PI/2),14002002,0,.009,-.148),K(o,"WornBadge",l(),n);const c=K(o,"AccessStrip",new ve(.143,.003,.023),new ut({toneMapped:!1}));return c.position.set(0,.016,.039),(i,u)=>{o.visible=i;const m=1.25+.35*Math.sin(u*5);c.material.color.setRGB(.1*m,2.2*m,1.45*m)}}function Wo(t,e,n,o){const s=new re;s.name=n.name??"ZarechnayaCircuit",s.visible=!1,t.add(s);const a=Ge(e),l=yo(s,e,n.pickups),r=n.cabinets.map((m,f)=>st(s,f+1,m,a,e,n.labels?.[f],n.yaws?.[f])),c=st(s,0,n.seal,a,e,n.sealLabel),i=Mo(s,o),u=n.badge?So(s,n.badge,Ge(e,!0)):null;return{root:s,refresh:l,breakers:r,seal:c,dust:i,badge:u}}export{_o as a,Wo as b,zo as c,Do as d,Co as e,Go as f,Io as g,Eo as h,K as i,be as j,vo as k,Ge as m,st as p,wo as s};
