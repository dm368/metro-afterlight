import{T as Ze,D as Re,R as ot,U as Xe,N as he,L as pe,C as me,a as nt,b as ze,V as N,c as se,d as ee,e as St,M as le,f as Pe,S as je,g as Fe,h as Mt,i as oe,F as Dt,j as st,O as lt,k as ce,l as Ae,m as it,P as Ge,B as Pt,n as Ye,A as ut,o as Tt,p as Ct,q as Bt,r as _t,s as Ke,W as kt,H as Et,t as ve,G as Lt,u as At,v as zt,I as Ft,w as ct,x as Wt,Q as $e,E as It,y as Rt,z as Gt}from"./engine-CAhYQjJk.js";import{e as Ut}from"./assetManager-BPxSfAOG.js";async function Qe(e,a){const n=await fetch(e,{signal:a});if(!n.ok)throw new Error(`Failed to fetch GI asset ${e}: HTTP ${n.status}`);const s=new Uint8Array(await n.arrayBuffer());if(!(s.byteLength>=2&&s[0]===31&&s[1]===139))return s;if(typeof DecompressionStream>"u")throw new Error('Browser does not support DecompressionStream("gzip")');const m=new DecompressionStream("gzip"),r=new Blob([s]).stream().pipeThrough(m),g=await new Response(r).arrayBuffer();return a?.throwIfAborted(),new Uint8Array(g)}function Je(e,a){return new Promise((n,s)=>{e.load(a,t=>{t.flipY=!1,t.colorSpace=he,t.minFilter=pe,t.magFilter=pe,t.generateMipmaps=!1,t.wrapS=me,t.wrapT=me,t.needsUpdate=!0,n(t)},void 0,t=>s(new Error(`Failed to load GI texture ${a}: ${t?.message||t}`)))})}function Nt(e,a,n=document.baseURI){const s=/^(?:\.\/)?light\//.test(e)?n:new URL(a,n);return new URL(e,s).href}async function wa(e="./light/charts.json",{signal:a}={}){const n=await fetch(e,{signal:a});if(!n.ok)throw new Error(`Failed to load GI manifest ${e}: HTTP ${n.status}`);const s=await n.json(),t=new Ze,m=s.files||{},r=_=>Nt(_,e),{atlasWidth:g,atlasHeight:c,probeVolume:l}=s;if(!l||![g,c,...l.dims??[]].every(_=>Number.isInteger(_)&&_>0)||l.dims?.length!==3||![l.min,l.max].every(_=>_?.length===3&&_.every(Number.isFinite))||l.max.some((_,T)=>_<=l.min[T]))throw new Error("Invalid GI atlas or probe volume bounds");const[x,b,M]=l.dims,[u,y,F]=l.texDims??[x*6,b,M];if(u!==x*6||y!==b||F!==M)throw new Error("Invalid dimensions for the six-axis GI probe volume");const E=await Promise.allSettled([Je(t,r(m.irradiance||"irradiance.webp")),Je(t,r(m.specular||"specular.webp")),Qe(r(m.contactAo||"contact.bin.gz"),a),Qe(r(m.probeVolume||"volume.bin.gz"),a)]),[D,w,p,P]=E.map(_=>_.value);try{a?.throwIfAborted();const _=E.find(T=>T.status==="rejected");if(_)throw _.reason;for(const T of[D,w])if(T.image.width!==g||T.image.height!==c)throw new Error("GI lightmap dimensions do not match the manifest");if(p.byteLength!==g*c)throw new Error("GI contact AO atlas size mismatch");if(P.byteLength!==u*y*F*4)throw new Error("GI probe volume size mismatch")}catch(_){throw D?.dispose(),w?.dispose(),_}const h=new Re(p,g,c,ot,Xe);h.flipY=!1,h.colorSpace=he,h.minFilter=pe,h.magFilter=pe,h.generateMipmaps=!1,h.wrapS=me,h.wrapT=me,h.unpackAlignment=1,h.needsUpdate=!0;const B=new nt(P,u,y,F);B.format=ze,B.type=Xe,B.colorSpace=he,B.minFilter=pe,B.magFilter=pe,B.generateMipmaps=!1,B.wrapS=me,B.wrapT=me,B.wrapR=me,B.unpackAlignment=1,B.needsUpdate=!0;const k=g*c*4+g*c*4+g*c*1+u*y*F*4;let S=!1;return{manifest:s,irradianceMap:D,specularMap:w,contactAoMap:h,probeVolume:B,irradianceScale:s.irradianceScale??4,specularScale:s.specularScale??4,probeScale:l.scale??4,probeMin:new N(...l.min),probeMax:new N(...l.max),probeDims:new N(...l.dims),vramBytes:k,vramMB:k/(1024*1024),dispose(){S||(S=!0,D.dispose(),w.dispose(),h.dispose(),B.dispose())}}}const we=8;let Be=null,_e=null,xe=null;function mt(){return Be||(Be=new Re(new Uint8Array([0,0,0,255]),1,1,ze),Be.colorSpace=he,Be.needsUpdate=!0,_e=new Re(new Uint8Array([255]),1,1,ot),_e.colorSpace=he,_e.unpackAlignment=1,_e.needsUpdate=!0,xe=new nt(new Uint8Array([0,0,0,255]),1,1,1),xe.format=ze,xe.type=Xe,xe.colorSpace=he,xe.unpackAlignment=1,xe.needsUpdate=!0),{black2D:Be,whiteAo2D:_e,black3D:xe}}function pt(e=[]){const a=mt(),n={uPuddleZones:{value:Array.from({length:we},()=>new se(0,0,1,1))},uPuddleCount:{value:0},uPuddleOutline:{value:Array.from({length:we*8},()=>new se(1,1,1,1))},uFloorLevels:{value:new ee},uVaultBox:{value:new se},uVaultShape:{value:new se},uSideVaultDeck:{value:!1},uNorthGuard:{value:new se},uSouthGuard:{value:new se},uPortal:{value:new se},uDampness:{value:new N},uContactProfile:{value:new N},uRunoffCenter:{value:new ee},uBreachRunoff:{value:!1},uCabCenter:{value:new N},uCabReturn:{value:new N},uGiEnabled:{value:1},uGiLoaded:{value:0},uGiIntensity:{value:1.12},uIrradianceMap:{value:a.black2D},uSpecularMap:{value:a.black2D},uContactAoMap:{value:a.whiteAo2D},uProbeVolume:{value:a.black3D},uIrradianceScale:{value:1},uSpecularScale:{value:1},uProbeScale:{value:1},uProbeMin:{value:new N},uProbeMax:{value:new N(1,1,1)},uProbeDims:{value:new N(1,1,1)}};return ft(n,null),dt(n,e),n}function ft(e,a){const{platformY:n=0,trackBedY:s=n,vault:t,breach:m,dampness:r,contactAO:g}=a??{};if(e.uFloorLevels.value.set(n,s),e.uSideVaultDeck.value=!!t?.sideDeck,t){e.uVaultBox.value.set(t.halfLength,t.halfWidth,t.wallX,t.columnRowX),e.uVaultShape.value.set(t.springY,t.centralApexY-t.springY,t.sideApexY-t.springY,t.tunnelMaxY);const{north:c,south:l}=t;e.uNorthGuard.value.set(c.minZ,c.halfWidth,c.maxY,0),e.uSouthGuard.value.set(l.maxZ,l.halfWidth,l.maxY,l.recessHalfWidth)}else e.uVaultBox.value.set(0,0,0,0),e.uVaultShape.value.set(0,0,0,0),e.uNorthGuard.value.set(0,0,0,0),e.uSouthGuard.value.set(0,0,0,0);if(m){const{centerX:c,centerZ:l,widthX:x,lengthZ:b}=m;e.uPortal.value.set(c-x/2,c+x/2,l-b/2,l+b/2)}else e.uPortal.value.set(0,0,0,0);e.uBreachRunoff.value=!!(a?.breachRunoff&&m),e.uRunoffCenter.value.fromArray(a?.runoffCenter??[m?.centerX??0,m?.centerZ??0]),e.uDampness.value.set(r?.platformHeight??.55,r?.trackHeight??.45,r?.strength??0),e.uContactProfile.value.set(g?.range??.42,g?.floor??.58,g?.underside??.62),e.uCabCenter.value.fromArray(a?.cabReturn?.center??[0,0,0]),e.uCabReturn.value.fromArray(a?.cabReturn?.radiance??[0,0,0])}function Vt(e,a){if(e){if(!a){const n=mt();e.uGiLoaded.value=0,e.uIrradianceMap.value=n.black2D,e.uSpecularMap.value=n.black2D,e.uContactAoMap.value=n.whiteAo2D,e.uProbeVolume.value=n.black3D,e.uProbeMin.value.set(0,0,0),e.uProbeMax.value.set(1,1,1),e.uProbeDims.value.set(1,1,1),e.uIrradianceScale.value=e.uSpecularScale.value=e.uProbeScale.value=1;return}e.uIrradianceMap.value=a.irradianceMap,e.uSpecularMap.value=a.specularMap,e.uContactAoMap.value=a.contactAoMap,e.uProbeVolume.value=a.probeVolume,e.uIrradianceScale.value=a.irradianceScale,e.uSpecularScale.value=a.specularScale,e.uProbeScale.value=a.probeScale,e.uProbeMin.value.copy(a.probeMin),e.uProbeMax.value.copy(a.probeMax),e.uProbeDims.value.copy(a.probeDims),e.uGiLoaded.value=1}}function dt(e,a=[]){if(!e?.uPuddleZones?.value)return;const n=e.uPuddleZones.value,s=Array.isArray(a)?a:[],t=Math.min(we,s.length);for(let m=0;m<t;m++){const r=s[m],g=Number.isFinite(r?.centerX)?r.centerX:0,c=Number.isFinite(r?.centerZ)?r.centerZ:0,l=Math.max(.05,Number.isFinite(r?.radiusX)?r.radiusX:1),x=Math.max(.05,Number.isFinite(r?.radiusZ)?r.radiusZ:1);n[m].set(g,c,l,x);for(let b=0;b<32;b++){const M=r.outline?.[b];e.uPuddleOutline.value[m*8+(b>>2)].setComponent(b&3,Number.isFinite(M)?M:1)}}for(let m=t;m<we;m++)n[m].set(0,0,1,1);e.uPuddleCount.value=t}function Ue(e,a={}){const{ormMap:n=!0,antiTiling:s=!0,dampness:t=!0,puddleWetness:m=!0,trainLivery:r=!1,giMode:g="probe",giStrength:c=1,uvScale:l=1,grimeStrength:x=.3,sharedUniforms:b=pt()}=a,M=g==="chart"?"C":g==="probe"?"P":"N";return e.customProgramCacheKey=()=>`metro_pbr_gi_v2_${n?1:0}${s?1:0}${t?1:0}${m?1:0}${r?1:0}_${M}_${Number(l).toFixed(2)}`,e.userData.metroShaderOptions={ormMap:n,antiTiling:s,dampness:t,puddleWetness:m,trainLivery:r,giMode:g,giStrength:c,uvScale:l,grimeStrength:x},e.onBeforeCompile=u=>{Object.assign(u.uniforms,b),u.uniforms.uGiStrength={value:c},u.uniforms.uUvScale={value:l},u.uniforms.uGrimeStrength={value:x},u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMetroWorldPos;
varying vec3 vMetroWorldNormal;
varying vec2 vMetroUv1;`).replace("#include <project_vertex>",`#include <project_vertex>
{
  vec4 metroLocalPos = vec4( transformed, 1.0 );
  vec3 metroLocalNorm = objectNormal;
  #ifdef USE_BATCHING
    metroLocalPos = batchingMatrix * metroLocalPos;
    mat3 metroBm = mat3( batchingMatrix );
    metroLocalNorm /= vec3( dot( metroBm[0], metroBm[0] ), dot( metroBm[1], metroBm[1] ), dot( metroBm[2], metroBm[2] ) );
    metroLocalNorm = metroBm * metroLocalNorm;
  #endif
  #ifdef USE_INSTANCING
    metroLocalPos = instanceMatrix * metroLocalPos;
    mat3 metroIm = mat3( instanceMatrix );
    metroLocalNorm /= vec3( dot( metroIm[0], metroIm[0] ), dot( metroIm[1], metroIm[1] ), dot( metroIm[2], metroIm[2] ) );
    metroLocalNorm = metroIm * metroLocalNorm;
  #endif
  vMetroWorldPos = ( modelMatrix * metroLocalPos ).xyz;
  vMetroWorldNormal = normalize( mat3( modelMatrix ) * metroLocalNorm );
  #ifdef USE_UV1
    vMetroUv1 = uv1;
  #else
    vMetroUv1 = vec2( 0.0 );
  #endif
}`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMetroWorldPos;
varying vec3 vMetroWorldNormal;
varying vec2 vMetroUv1;
uniform vec4 uPuddleZones[ ${we} ];
uniform vec4 uPuddleOutline[ ${we*8} ];
uniform int uPuddleCount;
uniform float uGiEnabled;
uniform float uGiLoaded;
uniform float uGiIntensity;
uniform float uGiStrength;
uniform sampler2D uIrradianceMap;
uniform sampler2D uSpecularMap;
uniform sampler2D uContactAoMap;
uniform highp sampler3D uProbeVolume;
uniform float uIrradianceScale;
uniform float uSpecularScale;
uniform float uProbeScale;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;
uniform vec3 uProbeDims;
uniform vec2 uFloorLevels;   // platform and track Y
uniform vec4 uVaultBox;      // hall half length, half width, wall X, column X
uniform vec4 uVaultShape;    // spring Y, central/side rises, tunnel ceiling
uniform vec4 uNorthGuard;    // z limit, half width, ceiling, unused
uniform vec4 uSouthGuard;    // z limit, half width, ceiling, recess half width
uniform vec4 uPortal;        // min X, max X, min Z, max Z
uniform vec3 uDampness;
uniform vec3 uContactProfile;
uniform vec2 uRunoffCenter;
uniform bool uBreachRunoff;
uniform float uUvScale;
uniform float uGrimeStrength;

float metroHash21( vec2 p ) {
  p = fract( p * vec2( 123.34, 456.21 ) );
  p += dot( p, p + 45.32 );
  return fract( p.x * p.y );
}

float metroNoise2D( vec2 p ) {
  vec2 i = floor( p );
  vec2 f = fract( p );
  vec2 u = f * f * ( 3.0 - 2.0 * f );
  float a = metroHash21( i );
  float b = metroHash21( i + vec2( 1.0, 0.0 ) );
  float c = metroHash21( i + vec2( 0.0, 1.0 ) );
  float d = metroHash21( i + vec2( 1.0, 1.0 ) );
  return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y );
}

float metroFbm2D( vec2 p ) {
  float v = 0.0;
  v += 0.65 * metroNoise2D( p );
  v += 0.35 * metroNoise2D( p * 2.13 + vec2( 17.3, 9.2 ) );
  return v;
}

float metroFbm3D( vec3 p ) {
  float n1 = metroFbm2D( p.xz + vec2( p.y * 0.43, -p.y * 0.31 ) );
  float n2 = metroFbm2D( p.xy * 1.37 + vec2( p.z * 0.29, 4.1 ) );
  return 0.55 * n1 + 0.45 * n2;
}

${vt}`),r&&(u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`vec4 metroTrainTex = vec4( 1.0 );
#ifdef USE_MAP
  metroTrainTex = texture2D( map, vMapUv );
#endif`));const y=["#include <color_fragment>","float metroMacroNoise = 0.5;","float metroDampMask = 0.0;","float metroWetMask = 0.0;","float metroContactAo = 1.0;"];r&&y.push(`
#ifdef USE_MAP
  float metroTrainLum = dot( metroTrainTex.rgb, vec3( 0.299, 0.587, 0.114 ) );
  float metroPaintMod = clamp( 0.94 + ( metroTrainLum - 0.36 ) * 1.30, 0.42, 1.22 );
  diffuseColor.rgb *= metroPaintMod;
  float metroRustMask = smoothstep( 0.12, 0.28, metroTrainTex.r - metroTrainTex.b );
  #if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
    float metroLiveryBright = clamp( dot( vColor.rgb, vec3( 0.30, 0.59, 0.11 ) ) * 2.2, 0.25, 1.0 );
  #else
    float metroLiveryBright = clamp( dot( diffuseColor.rgb, vec3( 0.30, 0.59, 0.11 ) ) * 2.2, 0.25, 1.0 );
  #endif
  vec3 metroRustTint = vec3( 0.24, 0.072, 0.025 ) * metroLiveryBright;
  diffuseColor.rgb = mix( diffuseColor.rgb, metroRustTint, metroRustMask * 0.85 );
#endif`),n&&y.push(`
#ifdef USE_AOMAP
  float metroCrevice = texture2D( aoMap, vAoMapUv ).b;
  diffuseColor.rgb *= mix( 1.0, metroCrevice, uGrimeStrength );
#endif`),s&&y.push(`
metroMacroNoise = metroFbm3D( vMetroWorldPos * ( 0.32 * uUvScale ) );
float metroStreak = metroNoise2D( vec2( ( vMetroWorldPos.x + vMetroWorldPos.z * 0.83 ) * 3.5, vMetroWorldPos.y * 0.62 ) );
float metroDirection = 1.0 - smoothstep( 0.28, 0.84, abs( vMetroWorldNormal.y ) );
float metroDrainStain = metroDirection * smoothstep( 0.52, 0.86, metroStreak ) * (1.0 - smoothstep( 0.38, 0.76, metroMacroNoise ));
diffuseColor.rgb *= mix( 0.64, 1.13, smoothstep( 0.08, 0.92, metroMacroNoise ) ) * ( 1.0 - 0.21 * metroDrainStain );`),t&&y.push(`
{
  float metroDampNoise = metroFbm3D( vMetroWorldPos * 1.45 + vec3( 3.7, 0.0, 8.1 ) );
  float metroVertMask = 1.0 - smoothstep( 0.65, 0.92, abs( vMetroWorldNormal.y ) );
  float platHeight = vMetroWorldPos.y - uFloorLevels.x;
  float trackHeight = vMetroWorldPos.y - uFloorLevels.y;
  float metroPlatZone = smoothstep( -0.24, -0.02, platHeight ) *
                        ( 1.0 - smoothstep( 0.10, uDampness.x + ( metroDampNoise - 0.5 ) * 0.26, platHeight ) ) *
                        metroVertMask;
  float metroTrackZone = smoothstep( -0.24, -0.02, trackHeight ) *
                         ( 1.0 - smoothstep( 0.08, uDampness.y + ( metroDampNoise - 0.5 ) * 0.22, trackHeight ) );
  metroDampMask = clamp( max( metroPlatZone, metroTrackZone ) * ( 0.65 + 0.35 * metroDampNoise ) * uDampness.z, 0.0, 1.0 );
  diffuseColor.rgb *= mix( 1.0, 0.62, metroDampMask );
}`),m&&y.push(`
if ( uPuddleCount > 0 && abs( vMetroWorldPos.y - uFloorLevels.x ) < 0.22 && vMetroWorldNormal.y > 0.35 ) {
  float metroEdgeNoise = ( metroFbm2D( vMetroWorldPos.xz * 4.1 + vec2( 5.1, -3.4 ) ) - 0.5 ) * 0.26;
  for ( int i = 0; i < ${we}; i ++ ) {
    if ( i >= uPuddleCount ) break;
    vec4 pz = uPuddleZones[ i ];
    vec2 d = ( vMetroWorldPos.xz - pz.xy ) / max( pz.zw, vec2( 0.05 ) );
    float r = length( d );
    if ( r > 1.65 ) continue;
    float theta = r > 0.001 ? atan( d.y, d.x ) : 0.0;
    float idx = fract( theta * 0.159154943 + 1.0 ) * 32.0;
    int a = int( floor( idx ) );
    int b = (a + 1) % 32;
    int row = i * 8;
    float ra = uPuddleOutline[ row + a / 4 ][ a % 4 ];
    float rb = uPuddleOutline[ row + b / 4 ][ b % 4 ];
    float rim = mix( ra, rb, fract( idx ) );
    float radialMeters = length( d * pz.zw ) / max( r, 0.001 );
    float wetDist = (r - rim) * radialMeters + metroEdgeNoise;
    float w = 1.0 - smoothstep( -0.10, 0.32, wetDist );
    metroWetMask = max( metroWetMask, w );
  }
  // Rust/limestone fines washed off the broken edge gather in branching shallow
  // bands near the impact bay, not as identical generic stains on each floor tile.
  float sediment = 0.0;
  if ( uBreachRunoff ) {
    vec2 runoffDelta = vMetroWorldPos.xz - uRunoffCenter;
    float apron = 1.0 - smoothstep(0.55, 1.32, length(runoffDelta / vec2(2.9, 3.6)));
    vec2 runoffUV = vec2((runoffDelta.x - 0.34 * runoffDelta.y) * 2.45, runoffDelta.y * 0.76);
    sediment = smoothstep(0.33, 0.74, metroFbm2D(runoffUV + vec2(11.3,17.4))) * apron * (1.0 - 0.58 * metroWetMask);
  }
  diffuseColor.rgb *= mix( vec3(1.0), vec3(0.78,0.68,0.59), sediment ) * mix( 1.0, 0.70, metroWetMask );
}`),u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",y.join(`
`));const F=["float roughnessFactor = roughness;"];n?F.push(`
#ifdef USE_ROUGHNESSMAP
  vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
  roughnessFactor *= texelRoughness.r;
#endif`):F.push(`
#ifdef USE_ROUGHNESSMAP
  vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
  roughnessFactor *= texelRoughness.g;
#endif`),s&&F.push("roughnessFactor = clamp( roughnessFactor + ( metroMacroNoise - 0.5 ) * 0.24, 0.04, 1.0 );"),t&&F.push("roughnessFactor *= mix( 1.0, 0.55, metroDampMask );"),m&&F.push("roughnessFactor = min( roughnessFactor, mix(roughnessFactor, 0.39, metroWetMask) );"),u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",F.join(`
`)),n&&(u.fragmentShader=u.fragmentShader.replace("#include <metalnessmap_fragment>",`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
  vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
  metalnessFactor *= texelMetalness.g;
#endif`)),g==="chart"?u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
{
  float giWeight = uGiEnabled * uGiLoaded * uGiIntensity * uGiStrength;
  if ( giWeight > 0.001 ) {
    vec3 irrEnc = texture2D( uIrradianceMap, vMetroUv1 ).rgb;
    vec3 specEnc = texture2D( uSpecularMap, vMetroUv1 ).rgb;
    vec3 chartIrr = ( irrEnc * irrEnc ) * uIrradianceScale;
    vec3 chartSpec = ( specEnc * specEnc ) * uSpecularScale;
    float chartAo = texture2D( uContactAoMap, vMetroUv1 ).r;

    // Blend subtle directional probe light on steep stair risers / bevel lips
    vec3 wn = normalize( vMetroWorldNormal );
    float probeVis = 1.0;
    vec3 probeIrr = metroSampleProbeIrradiance( vMetroWorldPos, wn, probeVis );
    float validChart = smoothstep( 0.001, 0.006, vMetroUv1.x ) * smoothstep( 0.001, 0.006, vMetroUv1.y );
    vec3 finalIrr = mix( probeIrr, chartIrr, validChart );
    vec3 finalSpec = mix( probeIrr * 0.8, chartSpec, validChart );
    metroContactAo = mix( mix( 0.45, 1.0, probeVis ), chartAo, validChart );

    #if defined( RE_IndirectDiffuse )
      irradiance += finalIrr * giWeight;
    #endif
    #if defined( RE_IndirectSpecular )
      // Wet surfaces & glossy stone pick up rich directional indirect bounce specular
      float specBoost = mix( 0.42, 0.95, 1.0 - material.roughness );
      // The baked highlight is broad/azimuth-independent. The planar water pass
      // supplies the sharp component; avoid counting it a second time on the stone rim.
      radiance += finalSpec * ( giWeight * specBoost * mix(1.0, 0.45, metroWetMask) );
    #endif
  }
}`):g==="probe"&&(u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
{
  float giWeight = uGiEnabled * uGiLoaded * uGiIntensity * uGiStrength;
  if ( giWeight > 0.001 ) {
    vec3 wn = normalize( vMetroWorldNormal );
    float probeVis = 1.0;
    vec3 probeIrr = metroSampleProbeIrradiance( vMetroWorldPos, wn, probeVis );

    // Grounding Contact AO near platform floor, track bed, and outer walls
    float floorDist = abs( vMetroWorldPos.y - uFloorLevels.x );
    float trackDist = abs( vMetroWorldPos.y - uFloorLevels.y );
    float groundProx = min( floorDist, trackDist );
    float groundAo = mix( uContactProfile.y, 1.0, smoothstep( 0.0, uContactProfile.x, groundProx ) );
    float downFacing = mix( 1.0, uContactProfile.z, saturate( -wn.y ) );
    metroContactAo = clamp( mix( 0.48, 1.0, probeVis ) * groundAo * downFacing, 0.22, 1.0 );

    #if defined( RE_IndirectDiffuse )
      irradiance += probeIrr * giWeight;
    #endif
    #if defined( RE_IndirectSpecular )
      vec3 worldViewDir = normalize( cameraPosition - vMetroWorldPos );
      vec3 worldRefl = reflect( -worldViewDir, wn );
      vec3 sampleDir = normalize( mix( worldRefl, wn, material.roughness * 0.72 ) );
      vec3 probeSpec = metroSampleProbeRadiance( vMetroWorldPos, sampleDir );
      float specBoost = mix( 0.35, 0.92, 1.0 - material.roughness );
      radiance += probeSpec * ( giWeight * specBoost );
    #endif
  }
}`));const E=n?"b":"r";u.fragmentShader=u.fragmentShader.replace("#include <aomap_fragment>",`{
  float ambientOcclusion = 1.0;
  #ifdef USE_AOMAP
    ambientOcclusion *= ( texture2D( aoMap, vAoMapUv ).${E} - 1.0 ) * aoMapIntensity + 1.0;
  #endif
  ambientOcclusion *= mix( 1.0, metroContactAo, uGiEnabled * uGiLoaded );
  reflectedLight.indirectDiffuse *= ambientOcclusion;
  // Subtle crevice grounding on direct light only inside tight dark contact seams
  float directContact = mix( 1.0, smoothstep( 0.12, 0.82, metroContactAo ), 0.32 * uGiEnabled * uGiLoaded );
  reflectedLight.directDiffuse *= directContact;
  #if defined( USE_CLEARCOAT )
    clearcoatSpecularIndirect *= ambientOcclusion;
  #endif
  #if defined( USE_SHEEN )
    sheenSpecularIndirect *= ambientOcclusion;
  #endif
  #if defined( STANDARD )
    float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
    reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
  #endif
}`)},e.needsUpdate=!0,e}function We(e,a,n=1){return Ue(e,{ormMap:!1,antiTiling:!1,dampness:!1,puddleWetness:!1,trainLivery:!1,giMode:"probe",giStrength:n,sharedUniforms:a})}const vt=`
// Room / trough guard-band clamping (prevents breach/sky or dark-void light leaks across walls & slabs)
// This block is also injected in character and first-person materials.
uniform bool uSideVaultDeck;
vec3 metroGuardBandPos( vec3 wp, vec3 wn ) {
  vec3 p = wp + wn * 0.16;
  if ( uVaultBox.x <= 0.0 ) return clamp( p, uProbeMin, uProbeMax );
  float ax = abs( wp.x );
  float platform = uFloorLevels.x;
  float track = uFloorLevels.y + 0.14;
  float wall = uVaultBox.z - 0.18;
  if ( abs( wp.z ) < uVaultBox.x ) {
    // The wide industrial deck extends beneath both side vaults. Its floor
    // stays at platform height even when the crown is the neighbouring arch.
    bool onDeck = ax < uVaultBox.y - 0.04 && wp.y > platform - 0.14;
    if ( onDeck && ( !uSideVaultDeck || ax < uVaultBox.w ) ) {
      p.y = max( p.y, platform + 0.16 );
      float uVault = clamp( abs( p.x ) / uVaultBox.w, 0.0, 0.99 );
      float maxVaultY = uVaultShape.x + uVaultShape.y * sqrt( max( 0.0, 1.0 - uVault * uVault ) );
      bool inPortal = p.x > uPortal.x && p.x < uPortal.y && p.z > uPortal.z && p.z < uPortal.w;
      if ( !inPortal ) p.y = min( p.y, maxVaultY - 0.14 );
    } else {
      p.y = max( p.y, onDeck ? platform + 0.16 : track );
      p.x = clamp( p.x, -wall, wall );
      float sideCenter = (uVaultBox.w + uVaultBox.z) * 0.5;
      float sideHalfW = (uVaultBox.z - uVaultBox.w) * 0.5;
      float uSide = clamp( abs( abs( p.x ) - sideCenter ) / sideHalfW, 0.0, 0.99 );
      float maxSideY = uVaultShape.x + uVaultShape.z * sqrt( max( 0.0, 1.0 - uSide * uSide ) );
      p.y = min( p.y, maxSideY - 0.16 );
    }
  } else {
    bool north = wp.z < 0.0;
    vec4 endGuard = north ? uNorthGuard : uSouthGuard;
    p.z = north ? max( p.z, endGuard.x ) : min( p.z, endGuard.x );
    if ( ax < endGuard.y ) {
      if ( endGuard.w > 0.0 ) p.x = clamp( p.x, -endGuard.w, endGuard.w );
      p.y = clamp( p.y, platform + 0.16, endGuard.z );
    } else {
      p.y = clamp( p.y, track, uVaultShape.w );
      p.x = clamp( p.x, -wall, wall );
    }
  }
  return p;
}

vec4 metroSampleProbeFace( vec3 uvw, float faceIdx ) {
  float uLocal = clamp( uvw.x, 0.0, 1.0 );
  float uBand = ( faceIdx + ( 0.5 + uLocal * ( uProbeDims.x - 1.0 ) ) / uProbeDims.x ) / 6.0;
  float vClamped = ( 0.5 + clamp( uvw.y, 0.0, 1.0 ) * ( uProbeDims.y - 1.0 ) ) / uProbeDims.y;
  float wClamped = ( 0.5 + clamp( uvw.z, 0.0, 1.0 ) * ( uProbeDims.z - 1.0 ) ) / uProbeDims.z;
  return texture( uProbeVolume, vec3( uBand, vClamped, wClamped ) );
}

vec3 metroSampleProbeIrradiance( vec3 wp, vec3 wn, out float outVis ) {
  vec3 gp = metroGuardBandPos( wp, wn );
  vec3 uvw = clamp( ( gp - uProbeMin ) / max( uProbeMax - uProbeMin, vec3( 0.001 ) ), 0.0, 1.0 );
  vec3 n2 = wn * wn;
  vec4 tx = metroSampleProbeFace( uvw, wn.x >= 0.0 ? 0.0 : 1.0 );
  vec4 ty = metroSampleProbeFace( uvw, wn.y >= 0.0 ? 2.0 : 3.0 );
  vec4 tz = metroSampleProbeFace( uvw, wn.z >= 0.0 ? 4.0 : 5.0 );
  vec3 cx = ( tx.rgb * tx.rgb ) * uProbeScale;
  vec3 cy = ( ty.rgb * ty.rgb ) * uProbeScale;
  vec3 cz = ( tz.rgb * tz.rgb ) * uProbeScale;
  outVis = tx.a * n2.x + ty.a * n2.y + tz.a * n2.z;
  return cx * n2.x + cy * n2.y + cz * n2.z;
}

vec3 metroSampleProbeRadiance( vec3 wp, vec3 dir ) {
  vec3 gp = metroGuardBandPos( wp, dir );
  vec3 uvw = clamp( ( gp - uProbeMin ) / max( uProbeMax - uProbeMin, vec3( 0.001 ) ), 0.0, 1.0 );
  vec3 d2 = dir * dir;
  vec4 tx = metroSampleProbeFace( uvw, dir.x >= 0.0 ? 0.0 : 1.0 );
  vec4 ty = metroSampleProbeFace( uvw, dir.y >= 0.0 ? 2.0 : 3.0 );
  vec4 tz = metroSampleProbeFace( uvw, dir.z >= 0.0 ? 4.0 : 5.0 );
  return ( ( tx.rgb * tx.rgb ) * d2.x + ( ty.rgb * ty.rgb ) * d2.y + ( tz.rgb * tz.rgb ) * d2.z ) * uProbeScale;
}
`,Ot={"./surface/granite_floor.webp":[1024,1024],"./surface/granite_floor-n.webp":[1024,1024],"./surface/granite_floor-r.webp":[1024,1024],"./surface/weathered_wood.webp":[512,512],"./surface/weathered_wood-n.webp":[512,512],"./surface/weathered_wood-r.webp":[512,512],"./surface/safety_strip.webp":[512,512],"./surface/safety_strip-n.webp":[512,512],"./surface/safety_strip-r.webp":[512,512],"./surface/marble_column.webp":[1024,1024],"./surface/marble_column-n.webp":[1024,1024],"./surface/marble_column-r.webp":[1024,1024],"./surface/vault_plaster.webp":[1024,1024],"./surface/vault_plaster-n.webp":[1024,1024],"./surface/vault_plaster-r.webp":[1024,1024],"./surface/wall_tile.webp":[1024,1024],"./surface/wall_tile-n.webp":[1024,1024],"./surface/wall_tile-r.webp":[1024,1024],"./surface/tunnel_tubing.webp":[512,512],"./surface/tunnel_tubing-n.webp":[512,512],"./surface/tunnel_tubing-r.webp":[512,512],"./surface/train_paint.webp":[1024,1024],"./surface/train_paint-n.webp":[1024,1024],"./surface/train_paint-r.webp":[1024,1024],"./surface/rusted_metal.webp":[512,512],"./surface/rusted_metal-n.webp":[512,512],"./surface/rusted_metal-r.webp":[512,512],"./surface/concrete_ballast.webp":[512,512],"./surface/concrete_ballast-n.webp":[512,512],"./surface/concrete_ballast-r.webp":[512,512],"./surface/broken_glass.webp":[512,512],"./surface/broken_glass-n.webp":[512,512],"./surface/broken_glass-r.webp":[512,512],"./art/sign_zarechnaya.webp":[1024,256],"./art/lightbox_exit.webp":[1024,256],"./art/lightbox_no_entry.webp":[1024,256],"./art/metro_map.webp":[1024,1024],"./art/stencil_blast_door.webp":[1024,512],"./art/stencil_warning.webp":[512,512],"./art/graffiti_train.webp":[1024,512],"./art/leak_streaks.webp":[512,1024]};function Ht(e){const s=new Uint8Array(65536);for(let m=0;m<64;m++)for(let r=0;r<256;r++){const g=(m*256+r)*4,l=(r+Math.floor(m*.72))%32<16,x=(Math.imul(r*73856093^m*19349663,668265261)>>>24)/255-.5,b=m<7||m>=57?.72:1,M=Math.max(24,Math.min(200,Math.round((l?30:162)*b+x*16))),u=Math.max(24,Math.min(200,Math.round((l?31:124)*b+x*14))),y=Math.max(24,Math.min(200,Math.round((l?33:42)*b+x*10)));s[g]=M,s[g+1]=u,s[g+2]=y,s[g+3]=255}const t=new Re(s,256,64,ze);return t.colorSpace=je,t.wrapS=Fe,t.wrapT=Fe,t.generateMipmaps=!0,t.minFilter=Mt,t.magFilter=pe,t.anisotropy=e,t.channel=0,t.needsUpdate=!0,t.userData.vramDims=[256,64],t}function ya(e,a={}){const n=e?.capabilities?.getMaxAnisotropy?.()||4,s=Math.min(8,n),t=a.sharedUniforms||pt(a.puddleZones||[]);let m;const r=new Promise(d=>{m=d});let g=0,c=0;const l=typeof a.onProgress=="function"?a.onProgress:null;let x=!1;const b=()=>{x||(x=!0,m({loaded:c,total:g}))},M=new St(()=>b(),(d,G,H)=>{c=G,g=Math.max(g,H),l?.(G,H)},()=>{}),u=new Ze(M),y=new Map,F=new Set,E=d=>(F.add(d),d),D=(d,{srgb:G=!0,repeat:H=!0}={})=>{if(y.has(d))return y.get(d);const K=Ot[d]||[512,512],J=u.load(d,re=>{re.image?.width&&re.image?.height&&(re.userData.vramDims=[re.image.width,re.image.height])});return J.colorSpace=G?je:he,J.wrapS=H?Fe:me,J.wrapT=H?Fe:me,J.anisotropy=s,J.channel=0,J.userData.vramDims=K,y.set(d,J),J},w=d=>({map:D(`./surface/${d}.webp`,{srgb:!0,repeat:!0}),normalMap:D(`./surface/${d}-n.webp`,{srgb:!1,repeat:!0}),ormMap:D(`./surface/${d}-r.webp`,{srgb:!1,repeat:!0})}),p={graniteFloor:w("granite_floor"),safetyStrip:w("safety_strip"),marbleColumn:w("marble_column"),vaultPlaster:w("vault_plaster"),wallTile:w("wall_tile"),tunnelTubing:w("tunnel_tubing"),trainPaint:w("train_paint"),rustedMetal:w("rusted_metal"),concreteBallast:w("concrete_ballast"),brokenGlass:w("broken_glass"),weatheredWood:w("weathered_wood")},P=(d,G,H=G)=>{for(const K of Object.values(d))K.repeat.set(1/G,1/H)};P(p.graniteFloor,3),P(p.wallTile,2.4),P(p.marbleColumn,1.65,1.84),P(p.vaultPlaster,3.8,4.3),P(p.trainPaint,2.4,2);const h={signZarechnaya:D("./art/sign_zarechnaya.webp",{srgb:!0,repeat:!1}),lightboxExit:D("./art/lightbox_exit.webp",{srgb:!0,repeat:!1}),lightboxNoEntry:D("./art/lightbox_no_entry.webp",{srgb:!0,repeat:!1}),metroMap:D("./art/metro_map.webp",{srgb:!0,repeat:!1}),stencilBlastDoor:D("./art/stencil_blast_door.webp",{srgb:!0,repeat:!1}),stencilWarning:D("./art/stencil_warning.webp",{srgb:!0,repeat:!1}),graffitiTrain:D("./art/graffiti_train.webp",{srgb:!0,repeat:!1}),leakStreaks:D("./art/leak_streaks.webp",{srgb:!0,repeat:!1})},B=Ht(s);y.set("__procedural_hazard_stripe__",B);const k=(d,G={},H={})=>{const K=new le({map:d.map,normalMap:d.normalMap,roughnessMap:d.ormMap,metalnessMap:d.ormMap,aoMap:d.ormMap,aoMapIntensity:.78,roughness:1,metalness:1,...H});return Ue(K,{ormMap:!0,antiTiling:!0,dampness:!0,puddleWetness:!0,giMode:"probe",sharedUniforms:t,...G}),E(K)},S=(d,G={},H={})=>{const K=new le({normalMap:d.normalMap,roughnessMap:d.ormMap,metalnessMap:d.ormMap,aoMap:d.ormMap,aoMapIntensity:.75,roughness:1,metalness:1,...G});return Ue(K,{ormMap:!0,antiTiling:!1,dampness:!1,puddleWetness:!1,giMode:"probe",sharedUniforms:t,...H}),E(K)},_=(d,G={})=>{const H=new le({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,alphaTest:.02,roughness:.76,metalness:.04,...G});return We(H,t,.92),E(H)},T=(d={},G=1)=>{const H=new le(d);return We(H,t,G),E(H)},C={graniteFloor:k(p.graniteFloor,{grimeStrength:.49,giMode:"chart"}),safetyStrip:k(p.safetyStrip,{grimeStrength:.34,giMode:"chart"}),platformEdgeWall:k(p.concreteBallast,{grimeStrength:.36,giMode:"chart"},{color:10133670}),trackBed:k(p.concreteBallast,{grimeStrength:.38,giMode:"chart"}),marbleColumn:k(p.marbleColumn,{grimeStrength:.43,giMode:"probe"},{roughness:1.18,normalScale:new ee(.68,.68)}),granitePlinth:k(p.graniteFloor,{grimeStrength:.34,giMode:"probe"},{color:10264741}),bronzeTrim:S(p.rustedMetal,{color:8809544,roughness:.86,metalness:1},{antiTiling:!0,grimeStrength:.25}),vaultPlaster:k(p.vaultPlaster,{grimeStrength:.47,giMode:"chart"},{shadowSide:oe,normalScale:new ee(.74,.74)}),vaultRib:k(p.vaultPlaster,{grimeStrength:.34,giMode:"probe"},{color:14210252}),outerTiledWall:k(p.wallTile,{grimeStrength:.46,giMode:"chart"}),outerTiledWallProbe:k(p.wallTile,{grimeStrength:.46,giMode:"probe"}),breachConcrete:k(p.concreteBallast,{grimeStrength:.36,giMode:"probe"},{color:12762290}),rustedIron:k(p.rustedMetal,{grimeStrength:.34,giMode:"probe"}),steelRail:S(p.rustedMetal,{color:7764610,roughness:.6,metalness:1},{antiTiling:!0,grimeStrength:.22}),sleeperWood:S(p.concreteBallast,{color:6048314,roughness:1,metalness:.08},{antiTiling:!0,dampness:!0,grimeStrength:.3}),thirdRailWood:S(p.concreteBallast,{color:8020550,roughness:1,metalness:.08},{antiTiling:!0,grimeStrength:.28}),tunnelTubing:k(p.tunnelTubing,{grimeStrength:.3,giMode:"probe",giStrength:1.15},{shadowSide:oe,metalness:.76}),blastDoorSteel:k(p.rustedMetal,{grimeStrength:.3,giMode:"probe"},{color:13687522,roughness:.86}),rubberGasket:T({color:2237479,roughness:.92,metalness:.02}),hazardStripe:S(p.rustedMetal,{map:B,roughness:.92,metalness:.22},{antiTiling:!0,grimeStrength:.25}),vestibuleWall:k(p.vaultPlaster,{grimeStrength:.32,giMode:"probe"},{color:13028047}),vineOrganic:T({color:3095334,roughness:.9,metalness:0,side:oe}),redLampGlow:E(new le({color:5574924,emissive:14231068,emissiveIntensity:1.55,roughness:.3})),sconceGlow:E(new le({color:9069627,emissive:16749117,emissiveIntensity:2.2,roughness:.25})),blastDoorStencil:_(h.stencilBlastDoor,{roughness:.78,metalness:.02})},V=(d=1,G=1)=>k(p.trainPaint,{antiTiling:!0,dampness:!1,puddleWetness:!1,trainLivery:!0,grimeStrength:.43},{vertexColors:!0,roughness:d,metalness:G}),U=T({vertexColors:!0,roughness:.85,metalness:.12,side:oe},.58),Z=U.onBeforeCompile,z=U.customProgramCacheKey;U.customProgramCacheKey=()=>z.call(U)+"_cab_soft_return",U.onBeforeCompile=function(d,G){Z.call(this,d,G),d.fragmentShader=`uniform vec3 uCabCenter;
uniform vec3 uCabReturn;
`+d.fragmentShader,d.fragmentShader=d.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      // A low bounced return on actual recessed cabin surfaces, never on the pane.
      // Vary apparent depth by the position and facing of the material being shaded.
      vec3 cabDelta = (vMetroWorldPos - uCabCenter) / vec3(0.92, 0.91, 1.88);
      float cabReturn = 1.0 - smoothstep(0.12, 1.90, dot(cabDelta,cabDelta));
      float cabFacing = 0.33 + 0.67 * max(0.0, dot(normalize(vMetroWorldNormal), vec3(0.88, 0.30, -0.22)));
      totalEmissiveRadiance += diffuseColor.rgb * uCabReturn * cabReturn * cabFacing;
    `)};const $={leftUndercarriage:S(p.rustedMetal,{vertexColors:!0,roughness:1,metalness:.85},{antiTiling:!0}),leftLower:V(1,1),leftUpper:V(1,1),leftTrim:S(p.rustedMetal,{vertexColors:!0,roughness:.73,metalness:.89,normalScale:new ee(.34,.34)}),leftInterior:U,leftGlass:S(p.brokenGlass,{map:p.brokenGlass.map,vertexColors:!0,roughness:1,metalness:1,transparent:!0,opacity:.78,side:oe}),leftCabGlass:S(p.brokenGlass,{map:p.brokenGlass.map,emissiveMap:p.brokenGlass.map,emissive:7506578,emissiveIntensity:.16,vertexColors:!0,roughness:.86,metalness:.48,normalScale:new ee(.38,.38),transparent:!0,opacity:.54,depthWrite:!1,side:Dt}),rightUndercarriage:S(p.rustedMetal,{vertexColors:!0,roughness:1,metalness:.8},{antiTiling:!0}),rightLower:V(1,1),rightUpper:V(1,1),rightTrim:S(p.rustedMetal,{vertexColors:!0,roughness:.73,metalness:.89,normalScale:new ee(.34,.34)}),rightInterior:T({vertexColors:!0,roughness:.9,metalness:.08,side:oe},.68),rightGlass:S(p.brokenGlass,{map:p.brokenGlass.map,vertexColors:!0,roughness:1,metalness:1,transparent:!0,opacity:.82,side:oe}),instMetalMat:S(p.rustedMetal,{roughness:1,metalness:.9}),instRubberMat:T({roughness:.88,metalness:.08}),instChromeMat:T({roughness:.28,metalness:.82}),trainGraffiti:_(h.graffitiTrain,{roughness:.82,metalness:.02}),warningStencil:_(h.stencilWarning,{roughness:.74,metalness:.06})},v={castIron:S(p.rustedMetal,{color:3883078,roughness:1,metalness:1}),weatheredWood:k(p.weatheredWood,{grimeStrength:.46,giMode:"probe",puddleWetness:!1},{normalScale:new ee(.58,.84)}),cabinetSteel:S(p.rustedMetal,{color:4937810,roughness:.92,metalness:.85}),copperWire:T({color:8013868,roughness:.48,metalness:.55}),galvanizedDuct:S(p.rustedMetal,{color:8028806,roughness:.72,metalness:1}),rubblePlaster:S(p.vaultPlaster,{map:p.vaultPlaster.map,color:11841188,roughness:1,metalness:1}),rebarRust:S(p.rustedMetal,{map:p.rustedMetal.map,roughness:1,metalness:1}),backpackFabric:T({color:4738362,roughness:.9,metalness:.02}),coneOrange:T({color:10241309,roughness:.6,metalness:.04}),coneStripe:T({color:10198425,roughness:.46,metalness:.08}),exitSignFace:T({map:h.lightboxExit,emissiveMap:h.lightboxExit,emissive:new Pe(16760181),emissiveIntensity:.82,roughness:.3,metalness:.05},.5),noEntrySignFace:T({map:h.lightboxNoEntry,emissiveMap:h.lightboxNoEntry,emissive:new Pe(8938562),emissiveIntensity:.28,roughness:.42,metalness:.05},.7),enamelSignFace:T({map:h.signZarechnaya,roughness:.32,metalness:.18}),metroMapFace:T({map:h.metroMap,roughness:.58,metalness:.02}),crackedGlass:S(p.brokenGlass,{map:p.brokenGlass.map,color:12767188,roughness:1,metalness:1,transparent:!0,opacity:.62,side:oe}),barricadeHazard:S(p.rustedMetal,{map:B,roughness:.92,metalness:.12}),warningStencil:_(h.stencilWarning,{roughness:.74,metalness:.06}),trainGraffiti:_(h.graffitiTrain,{roughness:.82,metalness:.02}),leakStreaks:_(h.leakStreaks,{roughness:.42,metalness:.02,alphaTest:.01})},L={concrete_chunks:S(p.concreteBallast,{color:16777215,roughness:1,metalness:.06}),wall_tiles:S(p.wallTile,{color:16777215,roughness:1,metalness:.12}),glass_shards:S(p.brokenGlass,{map:p.brokenGlass.map,color:16777215,roughness:1,metalness:1,transparent:!0,opacity:.78}),paper_leaves:T({color:16777215,roughness:.88,metalness:0,side:oe}),bolts_gravel:S(p.rustedMetal,{color:16777215,roughness:1,metalness:.55})};let Q=0;const ie=()=>{let d=Q;for(const G of y.values())d+=Ut(G);return d},ue=()=>ie()/(1024*1024),ye=()=>Q/(1024*1024),j=d=>{dt(t,d)},fe=d=>{ft(t,d),d||j([])},ge=d=>{t.uGiEnabled.value=d?1:0},Se=d=>{Vt(t,d),Q=d?.vramBytes||0},Me=()=>{for(const d of F)d.dispose()},Te=()=>{Se(null),fe(null),Me(),F.clear();for(const d of y.values())d.dispose();y.clear(),q.clear()},I=()=>{let d=0,G=0;for(const[H,K]of y.entries())H.startsWith("__")||(d++,K.image&&(K.image.naturalWidth>0||K.image.width>0)&&G++);return{uploaded:G,total:d}},q=new Set(y.values());return{ownsMaterial:d=>F.has(d),releasePrograms:Me,ownsTexture:d=>q.has(d),setStationProfile:fe,station:C,trains:$,props:v,debris:L,sharedUniforms:t,ready:r,setPuddleZones:j,setGiEnabled:ge,setBakedGI:Se,getTextureVramBytes:ie,getTextureVramMB:ue,getGiVramMB:ye,getTextureLoadStats:I,dispose:Te}}function Xt(e){let a=e>>>0;return function(){a|=0,a=a+1831565813|0;let s=Math.imul(a^a>>>15,1|a);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}const ht={centerX:0,centerZ:0,widthX:0,lengthZ:0,ceilingY:0,shaftTopY:0};function Yt(e,a,n,s){const t=a??ht,{count:m,seed:r,min:g,max:c,beamFraction:l=0,sunTint:x,skyTint:b}=s,M=Xt(r),u=new Float32Array(m*3),y=new Float32Array(m*4),F=e.x/Math.max(.1,e.y),E=e.z/Math.max(.1,e.y);for(let S=0;S<m;S++){const _=a&&S<Math.floor(m*l);let T,C,V;if(_){C=n+.16+M()*Math.max(0,t.shaftTopY-n-2.6);const U=t.ceilingY-C,Z=t.widthX*.62+.55,z=t.lengthZ*.62+.65;T=t.centerX-U*F+(M()*2-1)*Z,V=t.centerZ-U*E+(M()*2-1)*z}else T=g[0]+M()*(c[0]-g[0]),C=g[1]+M()*(c[1]-g[1]),V=g[2]+M()*(c[2]-g[2]);u[S*3]=T,u[S*3+1]=C,u[S*3+2]=V,y[S*4]=M()*Math.PI*2,y[S*4+1]=.55+M()*.9,y[S*4+2]=.38+Math.pow(M(),2.45)*1.27,y[S*4+3]=.3+Math.pow(M(),2.1)*.78}const D=new Pt;D.setAttribute("position",new Ye(u,3)),D.setAttribute("aSeed",new Ye(y,4));const w=t.centerX-t.widthX*.5,p=t.centerX+t.widthX*.5,P=t.centerZ-t.lengthZ*.5,h=t.centerZ+t.lengthZ*.5,B=new ce({transparent:!0,depthWrite:!1,depthTest:!0,blending:ut,toneMapped:!1,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uEnabled:{value:1},uDaylight:{value:a?1:0},uFloorY:{value:n},uSunTint:{value:new N(...x??[1,1,1])},uSkyTint:{value:new N(...b??[1,1,1])},uSunDir:{value:e.clone()},uBreachBounds:{value:new se(w,p,P,h)},uCeilingY:{value:t.ceilingY},uShaftTopY:{value:t.shaftTopY},uFlashlightOn:{value:0},uFlashlightPos:{value:new N},uFlashlightDir:{value:new N(0,0,-1)}},vertexShader:`
      attribute vec4 aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uEnabled;
      uniform float uDaylight;
      uniform float uFloorY;
      uniform vec3 uSunTint;
      uniform vec3 uSkyTint;
      uniform vec3 uSunDir;
      uniform vec4 uBreachBounds;
      uniform float uCeilingY;
      uniform float uShaftTopY;
      uniform float uFlashlightOn;
      uniform vec3 uFlashlightPos;
      uniform vec3 uFlashlightDir;
      varying float vAlpha;
      varying vec3 vColor;

      void main() {
        float phase = aSeed.x;
        float speed = aSeed.y;
        float sizeMul = aSeed.z;
        float bright = aSeed.w;

        // Gentle lazy convective drift
        float t = uTime * 0.24 * speed + phase;
        vec3 p = position;
        p.x += sin( t * 0.9 + p.y * 0.7 ) * 0.18 + cos( t * 0.37 ) * 0.09;
        p.y += sin( t * 0.55 + p.z * 0.5 ) * 0.14 - fract( uTime * 0.012 * speed + phase * 0.159 ) * 0.35;
        p.z += cos( t * 0.82 + p.x * 0.6 ) * 0.18;
        p.y = max( uFloorY + 0.12, p.y );

        // Analytical breach sunbeam membership test
        vec2 shear = uSunDir.xz / max( uSunDir.y, 0.1 );
        vec2 projCeil = p.xz + ( uCeilingY - p.y ) * shear;
        vec2 projTop = p.xz + ( uShaftTopY - p.y ) * shear;

        float dxC = min( projCeil.x - uBreachBounds.x, uBreachBounds.y - projCeil.x );
        float dzC = min( projCeil.y - uBreachBounds.z, uBreachBounds.w - projCeil.y );
        float inCeil = smoothstep( -0.35, 0.35, min( dxC, dzC ) );

        float dxT = min( projTop.x - ( uBreachBounds.x - 0.3 ), ( uBreachBounds.y + 0.3 ) - projTop.x );
        float dzT = min( projTop.y - ( uBreachBounds.z - 0.3 ), ( uBreachBounds.w + 0.3 ) - projTop.y );
        float inTop = smoothstep( -0.45, 0.35, min( dxT, dzT ) );

        float sunLit = uDaylight * inCeil * inTop * smoothstep( 0.08, 0.65, p.y - uFloorY );

        // Subtle cool skylight fill directly beneath breach even outside sharp sun cone
        float dxSky = min( p.x - ( uBreachBounds.x - 1.2 ), ( uBreachBounds.y + 1.2 ) - p.x );
        float dzSky = min( p.z - ( uBreachBounds.z - 1.2 ), ( uBreachBounds.w + 1.2 ) - p.z );
        float skyLit = uDaylight * smoothstep( -0.5, 0.8, min( dxSky, dzSky ) ) * 0.045;

        // Player flashlight cone catch
        float flashLit = 0.0;
        if ( uFlashlightOn > 0.5 ) {
          vec3 toMote = p - uFlashlightPos;
          float fDist = length( toMote );
          if ( fDist > 0.35 && fDist < 16.0 ) {
            float cone = dot( toMote / fDist, uFlashlightDir );
            flashLit = smoothstep( 0.82, 0.96, cone ) * ( 1.0 / ( 1.0 + fDist * fDist * 0.08 ) ) * 0.95;
          }
        }

        float twinkle = 0.68 + 0.32 * sin( uTime * 2.1 * speed + phase * 3.7 );
        float totalLit = ( sunLit * 1.15 + skyLit + flashLit ) * bright * twinkle * uEnabled;

        vec4 mvPosition = modelViewMatrix * vec4( p, 1.0 );
        float dist = max( 0.5, -mvPosition.z );
        float nearFade = smoothstep( 0.45, 1.5, dist );
        float farFade = 1.0 - smoothstep( 18.0, 32.0, dist );

        vAlpha = clamp( totalLit * nearFade * farFade * 0.38, 0.0, 0.60 );
        vec3 flashCol = vec3( 1.0, 0.93, 0.82 );
        vColor = uSunTint * sunLit + uSkyTint * skyLit + flashCol * flashLit;
        vColor /= max( 0.001, sunLit + skyLit + flashLit );

        gl_PointSize = clamp( ( 10.1 * sizeMul * uPixelRatio ) / dist, 0.8, 3.2 );
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      varying float vAlpha;
      varying vec3 vColor;

      void main() {
        if ( vAlpha < 0.004 ) discard;
        vec2 c = gl_PointCoord - vec2( 0.5 );
        c.x += 0.24 * c.y;
        c.y *= 1.45;
        float r2 = dot( c, c );
        if ( r2 > 0.25 ) discard;
        // Soft optical bokeh disc
        float disc = pow( smoothstep( 0.25, 0.0, r2 ), 1.45 );
        gl_FragColor = vec4( vColor * ( disc * vAlpha * 1.25 ), disc * vAlpha );
      }
    `}),k=new Tt(D,B);return k.name="BreachDustMotes",k.frustumCulled=!1,k.renderOrder=15,{points:k,material:B,geometry:D}}function Zt(e,a,n={}){let t=n.enabled!==void 0?!!n.enabled:!0,m=!1;const{profile:r={}}=n,{portal:g,particles:c,columns:l,floorY:x=0}=r,b=new N(...r.sunDirection??[0,1,0]).normalize(),M=g??ht,u=c?.count>0?Yt(b,g,x,c):null;u&&(u.points.visible=t,a.add(u.points));const y=new st,F=new lt(-1,1,1,-1,0,1),E=M.centerX-M.widthX*.5,D=M.centerX+M.widthX*.5,w=M.centerZ-M.lengthZ*.5,p=M.centerZ+M.lengthZ*.5,P=new ce({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tColor:{value:null},tDepth:{value:null},uResolution:{value:new ee(1,1)},uTime:{value:0},uShaftsEnabled:{value:t&&g?1:0},uFloorY:{value:x},uColumns:{value:new N(l?.rowX??0,l?.spacing??0,l?.topY??0)},uLattice:{value:!!r.lattice},uBeamColor:{value:new N(...r.beamColor??[1,1,1])},uSkyColor:{value:new N(...r.skyColor??[1,1,1])},uIntensity:{value:r.intensity??.066},uCameraPos:{value:new N},uCameraForward:{value:new N(0,0,-1)},uInvProjection:{value:new Ae},uCameraWorldMatrix:{value:new Ae},uCameraNear:{value:.08},uCameraFar:{value:120},uSunDir:{value:b.clone()},uBreachBounds:{value:new se(E,D,w,p)},uCeilingY:{value:M.ceilingY},uShaftTopY:{value:M.shaftTopY}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4( position.xy, 0.0, 1.0 );
      }
    `,fragmentShader:`
      uniform sampler2D tColor;
      uniform sampler2D tDepth;
      uniform vec2 uResolution;
      uniform float uTime;
      uniform float uShaftsEnabled;
      uniform float uFloorY;
      uniform vec3 uColumns;
      uniform bool uLattice;
      uniform vec3 uBeamColor;
      uniform vec3 uSkyColor;
      uniform float uIntensity;
      uniform vec3 uCameraPos;
      uniform vec3 uCameraForward;
      uniform mat4 uInvProjection;
      uniform mat4 uCameraWorldMatrix;
      uniform float uCameraNear;
      uniform float uCameraFar;
      uniform vec3 uSunDir;
      uniform vec4 uBreachBounds;
      uniform float uCeilingY;
      uniform float uShaftTopY;
      varying vec2 vUv;

      float hash21( vec2 p ) {
        p = fract( p * vec2( 123.34, 456.21 ) );
        p += dot( p, p + 45.32 );
        return fract( p.x * p.y );
      }

      float noise2D( vec2 p ) {
        vec2 i = floor( p );
        vec2 f = fract( p );
        vec2 u = f * f * ( 3.0 - 2.0 * f );
        return mix(
          mix( hash21( i ), hash21( i + vec2( 1.0, 0.0 ) ), u.x ),
          mix( hash21( i + vec2( 0.0, 1.0 ) ), hash21( i + vec2( 1.0, 1.0 ) ), u.x ),
          u.y
        );
      }

      float dustNoise3D( vec3 p ) {
        float n1 = noise2D( p.xz * 0.55 + vec2( p.y * 0.28, -p.y * 0.22 ) );
        float n2 = noise2D( p.xy * 1.15 + vec2( p.z * 0.34, 7.1 ) );
        return 0.6 * n1 + 0.4 * n2;
      }

      // Interleaved gradient noise (Jimenez) for band-free volumetric integration
      float ign( vec2 pixelPos ) {
        return fract( 52.9829189 * fract( dot( pixelPos, vec2( 0.06711056, 0.00583715 ) ) ) );
      }

      // Analytical 1D slab helper for ray origin o, direction d against [bMin, bMax]
      vec2 slab1D( float o, float d, float bMin, float bMax ) {
        if ( abs( d ) < 1e-6 ) {
          return ( o >= bMin && o <= bMax ) ? vec2( -1e6, 1e6 ) : vec2( 1e6, -1e6 );
        }
        float invD = 1.0 / d;
        float t0 = ( bMin - o ) * invD;
        float t1 = ( bMax - o ) * invD;
        return vec2( min( t0, t1 ), max( t0, t1 ) );
      }

      // Analytical airDistances: exact closed-form ray intersection against sheared breach prism
      vec2 airDistances( vec3 rayOrigin, vec3 rayDir, vec4 bounds, float pad ) {
        vec2 shear = uSunDir.xz / max( uSunDir.y, 0.1 );

        // 1. Vertical Y slab [-0.15 .. uShaftTopY]
        vec2 ySlab = slab1D( rayOrigin.y, rayDir.y, uFloorY - 0.15, uShaftTopY );

        // 2. Ceiling breach opening slab projected along sun vector
        vec2 oC = rayOrigin.xz + ( uCeilingY - rayOrigin.y ) * shear;
        vec2 dC = rayDir.xz - rayDir.y * shear;
        vec2 cxSlab = slab1D( oC.x, dC.x, bounds.x - pad, bounds.y + pad );
        vec2 czSlab = slab1D( oC.y, dC.y, bounds.z - pad, bounds.w + pad );

        // 3. Upper shaft opening slab projected along sun vector (slightly wider soft penumbra)
        vec2 oT = rayOrigin.xz + ( uShaftTopY - rayOrigin.y ) * shear;
        vec2 dT = rayDir.xz - rayDir.y * shear;
        float topPad = pad + 0.32;
        vec2 txSlab = slab1D( oT.x, dT.x, bounds.x - topPad, bounds.y + topPad );
        vec2 tzSlab = slab1D( oT.y, dT.y, bounds.z - topPad, bounds.w + topPad );

        float tNear = max( ySlab.x, max( max( cxSlab.x, czSlab.x ), max( txSlab.x, tzSlab.x ) ) );
        float tFar  = min( ySlab.y, min( min( cxSlab.y, czSlab.y ), min( txSlab.y, tzSlab.y ) ) );
        return vec2( tNear, tFar );
      }

      // Lightweight linear-space FXAA to preserve razor-sharp MSAA-like edges on the HDR target
      vec3 sampleSceneFXAA( vec2 uv ) {
        vec2 invRes = 1.0 / uResolution;
        vec3 cM  = texture2D( tColor, uv ).rgb;
        vec3 cNW = texture2D( tColor, uv + vec2( -1.0, -1.0 ) * invRes ).rgb;
        vec3 cNE = texture2D( tColor, uv + vec2(  1.0, -1.0 ) * invRes ).rgb;
        vec3 cSW = texture2D( tColor, uv + vec2( -1.0,  1.0 ) * invRes ).rgb;
        vec3 cSE = texture2D( tColor, uv + vec2(  1.0,  1.0 ) * invRes ).rgb;

        vec3 lumaW = vec3( 0.299, 0.587, 0.114 );
        // Evaluate perceptual contrast in log/reinhard space so HDR highlights don't over-blur
        float lM  = dot( cM  / ( 1.0 + cM  ), lumaW );
        float lNW = dot( cNW / ( 1.0 + cNW ), lumaW );
        float lNE = dot( cNE / ( 1.0 + cNE ), lumaW );
        float lSW = dot( cSW / ( 1.0 + cSW ), lumaW );
        float lSE = dot( cSE / ( 1.0 + cSE ), lumaW );

        float lMin = min( lM, min( min( lNW, lNE ), min( lSW, lSE ) ) );
        float lMax = max( lM, max( max( lNW, lNE ), max( lSW, lSE ) ) );
        float lRange = lMax - lMin;
        if ( lRange < max( 0.045, lMax * 0.12 ) ) {
          return cM;
        }

        vec2 dir;
        dir.x = -( ( lNW + lNE ) - ( lSW + lSE ) );
        dir.y =  ( ( lNW + lSW ) - ( lNE + lSE ) );
        float dirReduce = max( ( lNW + lNE + lSW + lSE ) * 0.03125, 1.0 / 128.0 );
        float rcpDirMin = 1.0 / ( min( abs( dir.x ), abs( dir.y ) ) + dirReduce );
        dir = clamp( dir * rcpDirMin, vec2( -4.0 ), vec2( 4.0 ) ) * invRes;

        vec3 rgbA = 0.5 * (
          texture2D( tColor, uv + dir * ( 1.0 / 3.0 - 0.5 ) ).rgb +
          texture2D( tColor, uv + dir * ( 2.0 / 3.0 - 0.5 ) ).rgb
        );
        vec3 rgbB = rgbA * 0.5 + 0.25 * (
          texture2D( tColor, uv + dir * -0.5 ).rgb +
          texture2D( tColor, uv + dir *  0.5 ).rgb
        );
        float lB = dot( rgbB / ( 1.0 + rgbB ), lumaW );
        return ( lB < lMin || lB > lMax ) ? rgbA : rgbB;
      }

      // Follow whichever row is up-sun. Do not lose the sign of the ray when
      // the aperture is lit from the west rather than from the east.
      float columnSunTransmission( vec3 p ) {
        if ( uColumns.x <= 0.0 || p.y > uColumns.z || abs(uSunDir.x) < 0.001 ) return 1.0;
        float columnX = sign(uSunDir.x) * uColumns.x;
        float occ = 1.0;
        for ( int ci = 0; ci < 3; ci ++ ) {
          float cz = float(ci - 1) * uColumns.y;
          float dt = ( columnX - p.x ) / uSunDir.x;
          if ( dt > 0.0 ) {
            vec3 hit = p + uSunDir * dt;
            if ( hit.y < uColumns.z && hit.y > uFloorY - 0.1 ) {
              float dz = abs( hit.z - cz );
              float shadow = 1.0 - smoothstep( 0.36, 0.54, dz );
              occ *= ( 1.0 - shadow * 0.88 );
            }
          }
        }
        return occ;
      }

      void main() {
        vec3 sceneColor = sampleSceneFXAA( vUv );

        if ( uShaftsEnabled > 0.5 ) {
          // Reconstruct world ray from pixel UV
          vec4 ndcNear = vec4( vUv * 2.0 - 1.0, -1.0, 1.0 );
          vec4 viewDir4 = uInvProjection * ndcNear;
          vec3 viewDir = normalize( viewDir4.xyz / viewDir4.w );
          vec3 rayDir = normalize( ( uCameraWorldMatrix * vec4( viewDir, 0.0 ) ).xyz );

          // Reconstruct exact linear ray distance to scene geometry from hardware DepthTexture
          float rawDepth = texture2D( tDepth, vUv ).r;
          float zNdc = rawDepth * 2.0 - 1.0;
          float viewZ = ( 2.0 * uCameraNear * uCameraFar ) /
                        ( uCameraFar + uCameraNear - zNdc * ( uCameraFar - uCameraNear ) );
          float cosCam = max( 0.15, dot( rayDir, uCameraForward ) );
          float tScene = rawDepth >= 0.99995 ? uCameraFar : ( viewZ / cosCam );

          // 1) Analytical ray-clipped golden-hour sunbeam slab intersection (airSpan / airDistances)
          vec2 span = airDistances( uCameraPos, rayDir, uBreachBounds, 0.36 );
          float tEnter = max( 0.0, span.x );
          float tExit = min( tScene, span.y );
          float airSpan = max( 0.0, tExit - tEnter );

          if ( airSpan > 0.002 ) {
            // Henyey-Greenstein Mie forward-scattering phase function
            float cosTheta = dot( rayDir, uSunDir );
            float g = 0.54;
            float g2 = g * g;
            float hg = ( 1.0 - g2 ) / ( 4.0 * 3.14159265 * pow( max( 0.05, 1.0 + g2 - 2.0 * g * cosTheta ), 1.5 ) );
            float phase = 0.36 + 1.48 * clamp( hg, 0.0, 2.2 );

            const int STEPS = 12;
            float stepLen = airSpan / float( STEPS );
            float jitter = ign( gl_FragCoord.xy + fract( uTime * 0.37 ) * 17.0 );
            vec2 shear = uSunDir.xz / max( uSunDir.y, 0.1 );

            vec3 shaftAccum = vec3( 0.0 );
            for ( int i = 0; i < STEPS; i ++ ) {
              float tSample = tEnter + ( float( i ) + jitter ) * stepLen;
              vec3 p = uCameraPos + rayDir * tSample;

              // Soft feathered distance inside breach ceiling & upper shaft openings
              vec2 pCeil = p.xz + ( uCeilingY - p.y ) * shear;
              float dCeilX = min( pCeil.x - uBreachBounds.x, uBreachBounds.y - pCeil.x );
              float dCeilZ = min( pCeil.y - uBreachBounds.z, uBreachBounds.w - pCeil.y );
              float edgeCeil = smoothstep( -0.34, 0.52, min( dCeilX, dCeilZ ) );

              vec2 pTop = p.xz + ( uShaftTopY - p.y ) * shear;
              float dTopX = min( pTop.x - ( uBreachBounds.x - 0.24 ), ( uBreachBounds.y + 0.24 ) - pTop.x );
              float dTopZ = min( pTop.y - ( uBreachBounds.z - 0.24 ), ( uBreachBounds.w + 0.24 ) - pTop.y );
              float edgeTop = smoothstep( -0.38, 0.55, min( dTopX, dTopZ ) );

              float edgeMask = edgeCeil * edgeTop;

              // Shadow bands from the upper lattice (about 0.5 m below the lip).
              // Project each sample back to that plane so the breaks track the sun, not the camera.
              float w = pTop.y - 0.50 * shear.y - 0.5 * (uBreachBounds.z + uBreachBounds.w);
              float penumbra = mix(0.13, 0.075, smoothstep(0.0, uCeilingY, p.y));
              float crossOne = smoothstep(0.033, 0.064 + penumbra, abs(w + 1.35));
              float crossTwo = smoothstep(0.044, 0.078 + penumbra, abs(w - 0.74));
              float u = pCeil.x - 0.5 * (uBreachBounds.x + uBreachBounds.y);
              float stripeA = (u + 0.76 + 0.14 * sin(2.1 * w)) * 2.55;
              float stripeB = (u - 0.38 + 0.10 * cos(1.38 * w)) * 3.05;
              float silhouetteA = exp( -stripeA * stripeA * 1.14 );
              float silhouetteB = exp( -stripeB * stripeB );
              float ribStreak = (0.09 + 0.91 * max(silhouetteA, silhouetteB)) * mix(0.22, 1.0, crossOne * crossTwo);
              float rebarBreak = 0.74 + 0.26 * noise2D( pCeil * 3.1 );

              // Slow-drifting 3D volumetric dust haze density
              vec3 windP = p * 0.42 + vec3( uTime * 0.035, -uTime * 0.028, uTime * 0.022 );
              float dust = 0.42 + 0.48 * dustNoise3D( windP );

              // Soft depth-buffer fade near floor, columns, rubble mound, and benches (ZERO hard edges!)
              float depthFade = smoothstep( 0.0, 0.78, tScene - tSample );
              float floorFade = smoothstep( -0.05, 0.55, p.y - uFloorY );
              float camNearFade = smoothstep( 0.35, 1.85, tSample );

              // Stronger radiant glow higher toward the breach opening, tapering gently toward floor
              float heightGlow = mix( 0.74, 1.22, smoothstep( uFloorY, uCeilingY + 1.5, p.y ) );

              // Analytic column shadowing so shafts wrap cleanly behind left marble columns
              float colTrans = columnSunTransmission( p );

              // Distance extinction
              float distAtten = exp( -tSample * 0.028 );

              float density = edgeMask * (uLattice ? ribStreak * rebarBreak : 1.0) * dust * depthFade * floorFade * camNearFade * heightGlow * colTrans * distAtten;
              vec3 scatterCol = mix( uBeamColor, mix( uBeamColor, uSkyColor, 0.24 ), smoothstep( uCeilingY - 0.8, uShaftTopY, p.y ) );

              shaftAccum += scatterCol * ( density * stepLen );
            }

            // Physical linear HDR addition before ACESFilmic tone mapping
            sceneColor += shaftAccum * ( uIntensity * phase );
          }
        }

        // Output pure 16-bit linear HDR radiance for downstream auto-exposure, bloom & bodycam pass
        gl_FragColor = vec4( max( sceneColor, vec3( 0.0 ) ), 1.0 );
      }
    `}),h=new it(new Ge(2,2),P);h.frustumCulled=!1,y.add(h);const B=new N,k=new N,S=new N;function _(z,$,v=1){u&&(u.material.uniforms.uPixelRatio.value=Math.max(.65,v)),P.uniforms.uResolution.value.set(Math.max(1,Math.floor(z)),Math.max(1,Math.floor($)))}function T(z,$,v=!1){P.uniforms.uTime.value=z,u&&(u.material.uniforms.uTime.value=z,u.material.uniforms.uFlashlightOn.value=v?1:0,v&&$&&($.getWorldPosition(k),$.getWorldDirection(S),u.material.uniforms.uFlashlightPos.value.copy(k),u.material.uniforms.uFlashlightDir.value.copy(S)))}function C(z,$,v,L,Q,ie){P.uniforms.tColor.value=z,P.uniforms.tDepth.value=$,P.uniforms.uResolution.value.set(v,L),Q.updateMatrixWorld(),Q.getWorldPosition(P.uniforms.uCameraPos.value),Q.getWorldDirection(B),P.uniforms.uCameraForward.value.copy(B),P.uniforms.uInvProjection.value.copy(Q.projectionMatrixInverse),P.uniforms.uCameraWorldMatrix.value.copy(Q.matrixWorld),P.uniforms.uCameraNear.value=Q.near,P.uniforms.uCameraFar.value=Q.far,e.setRenderTarget(ie||null),e.render(y,F)}function V(z){return t=!!z,P.uniforms.uShaftsEnabled.value=t&&g?1:0,u&&(u.points.visible=t),t}function U(){return m?0:h.geometry.index.array.byteLength+Object.values(h.geometry.attributes).reduce((z,$)=>z+$.array.byteLength,0)}function Z(){m||(m=!0,P.uniforms.tColor.value=P.uniforms.tDepth.value=null,P.dispose(),h.geometry.dispose(),y.remove(h),u&&(u.geometry.dispose(),u.material.dispose(),u.points.removeFromParent()))}return{dustMotes:u?.points??null,resize:_,update:T,renderPass:C,setEnabled:V,isEnabled:()=>t,getVramBytes:U,disposeStation:Z,dispose:Z}}const Sa={performance:{scale:.65,label:"Performance"},balanced:{scale:.85,label:"Balanced"},native:{scale:1,label:"Native"},ultra:{scale:1.25,label:"Ultra"}},De=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4( position.xy, 0.0, 1.0 );
  }
`,jt=`
  uniform sampler2D tInput;
  uniform vec2 uTexelSize;
  varying vec2 vUv;

  void main() {
    // 4-tap bilinear box gather for flicker-free luminance metering
    vec2 o = uTexelSize * 1.5;
    vec3 c0 = texture2D( tInput, vUv + vec2( -o.x, -o.y ) ).rgb;
    vec3 c1 = texture2D( tInput, vUv + vec2(  o.x, -o.y ) ).rgb;
    vec3 c2 = texture2D( tInput, vUv + vec2( -o.x,  o.y ) ).rgb;
    vec3 c3 = texture2D( tInput, vUv + vec2(  o.x,  o.y ) ).rgb;
    vec3 avg = 0.25 * ( c0 + c1 + c2 + c3 );

    float luma = dot( max( avg, vec3( 0.0 ) ), vec3( 0.2126, 0.7152, 0.0722 ) );
    // Clamp extreme fireflies & pitch-black corners so metering stays stable
    float clampedLuma = clamp( luma, 0.012, 8.0 );
    float logLum = log2( clampedLuma );

    // Center-weighted metering mask (bodycam center zone drives eye adaptation)
    vec2 p = vUv * 2.0 - 1.0;
    float weight = mix( 0.30, 1.0, exp( -dot( p, p ) * 1.35 ) );

    gl_FragColor = vec4( logLum * weight, weight, 0.0, 1.0 );
  }
`,qt=`
  uniform sampler2D tLum;
  uniform sampler2D tPrevAdapt;
  uniform float uDt;
  uniform float uSnap;
  varying vec2 vUv;

  void main() {
    float sumLogW = 0.0;
    float sumW = 0.0;
    // 8x8 strided bilinear taps across the 64x64 log-luminance buffer
    for ( int y = 0; y < 8; y ++ ) {
      float fy = ( float( y ) + 0.5 ) / 8.0;
      for ( int x = 0; x < 8; x ++ ) {
        float fx = ( float( x ) + 0.5 ) / 8.0;
        vec2 sampleLW = texture2D( tLum, vec2( fx, fy ) ).rg;
        sumLogW += sampleLW.r;
        sumW += sampleLW.g;
      }
    }

    float avgLogLum = sumLogW / max( sumW, 1e-4 );
    float avgLum = exp2( avgLogLum );

    // Physical bodycam auto-exposure target:
    // Bright sunlit breach pulls exposure gently down to retain highlight texture;
    // dark south blast-door recess smoothly opens aperture to reveal architecture & grain.
    const float KEY_VALUE = 0.231;
    float targetExp = clamp( KEY_VALUE / max( avgLum, 0.024 ), 0.82, 2.34 );

    float prevExp = texture2D( tPrevAdapt, vec2( 0.5 ) ).r;
    if ( prevExp < 0.05 || prevExp > 20.0 ) {
      prevExp = targetExp;
    }

    // Smooth ~1.2 s adaptation (slightly brisker bright adaptation, gentler dark adaptation)
    float tau = targetExp < prevExp ? 0.95 : 1.35;
    float alpha = uSnap > 0.5 ? 1.0 : clamp( 1.0 - exp( -uDt / tau ), 0.0, 1.0 );
    float adaptedExp = mix( prevExp, targetExp, alpha );

    gl_FragColor = vec4( adaptedExp, avgLum, targetExp, 1.0 );
  }
`,Kt=`
  uniform sampler2D tInput;
  uniform vec2 uTexelSize;
  uniform float uThreshold;
  uniform float uKnee;
  varying vec2 vUv;

  vec3 softPrefilter( vec3 c ) {
    c = clamp( c, vec3( 0.0 ), vec3( 18.0 ) );
    float br = max( c.r, max( c.g, c.b ) );
    float rq = clamp( br - uThreshold + uKnee, 0.0, 2.0 * uKnee );
    rq = ( rq * rq ) / max( 4.0 * uKnee, 1e-5 );
    float contrib = max( rq, br - uThreshold ) / max( br, 1e-5 );
    return c * contrib;
  }

  float karisWeight( vec3 c ) {
    float luma = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
    return 1.0 / ( 1.0 + luma );
  }

  void main() {
    vec2 t = uTexelSize;
    vec3 A = softPrefilter( texture2D( tInput, vUv + vec2( -2.0, -2.0 ) * t ).rgb );
    vec3 B = softPrefilter( texture2D( tInput, vUv + vec2(  0.0, -2.0 ) * t ).rgb );
    vec3 C = softPrefilter( texture2D( tInput, vUv + vec2(  2.0, -2.0 ) * t ).rgb );
    vec3 D = softPrefilter( texture2D( tInput, vUv + vec2( -1.0, -1.0 ) * t ).rgb );
    vec3 E = softPrefilter( texture2D( tInput, vUv + vec2(  1.0, -1.0 ) * t ).rgb );
    vec3 F = softPrefilter( texture2D( tInput, vUv + vec2( -2.0,  0.0 ) * t ).rgb );
    vec3 G = softPrefilter( texture2D( tInput, vUv ).rgb );
    vec3 H = softPrefilter( texture2D( tInput, vUv + vec2(  2.0,  0.0 ) * t ).rgb );
    vec3 I = softPrefilter( texture2D( tInput, vUv + vec2( -1.0,  1.0 ) * t ).rgb );
    vec3 J = softPrefilter( texture2D( tInput, vUv + vec2(  1.0,  1.0 ) * t ).rgb );
    vec3 K = softPrefilter( texture2D( tInput, vUv + vec2( -2.0,  2.0 ) * t ).rgb );
    vec3 L = softPrefilter( texture2D( tInput, vUv + vec2(  0.0,  2.0 ) * t ).rgb );
    vec3 M = softPrefilter( texture2D( tInput, vUv + vec2(  2.0,  2.0 ) * t ).rgb );

    // 5 sub-quads with Karis average weighting to eliminate highlight strobing
    vec3 g0 = 0.25 * ( D + E + I + J );
    vec3 g1 = 0.25 * ( A + B + F + G );
    vec3 g2 = 0.25 * ( B + C + G + H );
    vec3 g3 = 0.25 * ( F + G + K + L );
    vec3 g4 = 0.25 * ( G + H + L + M );

    float w0 = karisWeight( g0 ) * 0.5;
    float w1 = karisWeight( g1 ) * 0.125;
    float w2 = karisWeight( g2 ) * 0.125;
    float w3 = karisWeight( g3 ) * 0.125;
    float w4 = karisWeight( g4 ) * 0.125;

    vec3 outCol = ( g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4 ) / max( w0 + w1 + w2 + w3 + w4, 1e-5 );
    gl_FragColor = vec4( outCol, 1.0 );
  }
`,$t=`
  uniform sampler2D tInput;
  uniform vec2 uTexelSize;
  varying vec2 vUv;

  void main() {
    vec2 t = uTexelSize;
    vec3 A = texture2D( tInput, vUv + vec2( -2.0, -2.0 ) * t ).rgb;
    vec3 B = texture2D( tInput, vUv + vec2(  0.0, -2.0 ) * t ).rgb;
    vec3 C = texture2D( tInput, vUv + vec2(  2.0, -2.0 ) * t ).rgb;
    vec3 D = texture2D( tInput, vUv + vec2( -1.0, -1.0 ) * t ).rgb;
    vec3 E = texture2D( tInput, vUv + vec2(  1.0, -1.0 ) * t ).rgb;
    vec3 F = texture2D( tInput, vUv + vec2( -2.0,  0.0 ) * t ).rgb;
    vec3 G = texture2D( tInput, vUv ).rgb;
    vec3 H = texture2D( tInput, vUv + vec2(  2.0,  0.0 ) * t ).rgb;
    vec3 I = texture2D( tInput, vUv + vec2( -1.0,  1.0 ) * t ).rgb;
    vec3 J = texture2D( tInput, vUv + vec2(  1.0,  1.0 ) * t ).rgb;
    vec3 K = texture2D( tInput, vUv + vec2( -2.0,  2.0 ) * t ).rgb;
    vec3 L = texture2D( tInput, vUv + vec2(  0.0,  2.0 ) * t ).rgb;
    vec3 M = texture2D( tInput, vUv + vec2(  2.0,  2.0 ) * t ).rgb;

    vec3 outCol = G * 0.125;
    outCol += ( A + C + K + M ) * 0.03125;
    outCol += ( B + F + H + L ) * 0.0625;
    outCol += ( D + E + I + J ) * 0.125;

    gl_FragColor = vec4( max( outCol, vec3( 0.0 ) ), 1.0 );
  }
`,Qt=`
  uniform sampler2D tLow;
  uniform sampler2D tHigh;
  uniform vec2 uTexelSize;
  uniform float uRadius;
  uniform float uScatter;
  varying vec2 vUv;

  void main() {
    vec2 d = uTexelSize * uRadius;
    vec3 up = vec3( 0.0 );
    up += texture2D( tLow, vUv + vec2( -d.x, -d.y ) ).rgb * 1.0;
    up += texture2D( tLow, vUv + vec2(  0.0, -d.y ) ).rgb * 2.0;
    up += texture2D( tLow, vUv + vec2(  d.x, -d.y ) ).rgb * 1.0;
    up += texture2D( tLow, vUv + vec2( -d.x,  0.0 ) ).rgb * 2.0;
    up += texture2D( tLow, vUv ).rgb * 4.0;
    up += texture2D( tLow, vUv + vec2(  d.x,  0.0 ) ).rgb * 2.0;
    up += texture2D( tLow, vUv + vec2( -d.x,  d.y ) ).rgb * 1.0;
    up += texture2D( tLow, vUv + vec2(  0.0,  d.y ) ).rgb * 2.0;
    up += texture2D( tLow, vUv + vec2(  d.x,  d.y ) ).rgb * 1.0;
    up *= ( 1.0 / 16.0 );

    vec3 high = texture2D( tHigh, vUv ).rgb;
    vec3 merged = mix( high, up, uScatter );
    gl_FragColor = vec4( max( merged, vec3( 0.0 ) ), 1.0 );
  }
`,Jt=`
  uniform sampler2D tScene;
  uniform sampler2D tBloom;
  uniform sampler2D tAdapt;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uExposureEV;
  uniform float uBodycamLens;
  uniform float uSharpness;
  uniform float uBloomStrength;
  uniform float uHdrOutput;
  uniform vec4 uSurvival;
  varying vec2 vUv;

  // Troy Sobotka / Three.js AgX Filmic Tone Mapping with subtle punchy contrast
  const mat3 AGX_INSET = mat3(
    0.842479062253094,  0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772,  0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104
  );

  const mat3 AGX_OUTSET = mat3(
     1.19687900512017,   -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368,  1.15190312990417,   -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433,  1.15107367264116
  );

  vec3 agxDefaultContrastApprox( vec3 x ) {
    vec3 x2 = x * x;
    vec3 x4 = x2 * x2;
    return + 15.5     * x4 * x2
           - 40.14    * x4 * x
           + 31.96    * x4
           - 6.868    * x2 * x
           + 0.4298   * x2
           + 0.1191   * x
           - 0.00232;
  }

  // Exact Three.js r185 AgX Filmic Tone Mapping (returns display-referred sRGB in [0..1])
  vec3 agxToneMapSrgb( vec3 color ) {
    const float MIN_EV = -12.47393;
    const float MAX_EV = 4.026069;

    color = max( color, vec3( 0.0 ) );
    color = AGX_INSET * color;
    color = max( color, vec3( 1e-10 ) );
    color = log2( color );
    color = ( color - MIN_EV ) / ( MAX_EV - MIN_EV );
    color = clamp( color, 0.0, 1.0 );
    color = agxDefaultContrastApprox( color );
    color = AGX_OUTSET * color;
    color = clamp( color, 0.0, 1.0 );

    // Subtle photographic "Afterlight" contrast & color richness in AgX display sRGB space
    color = pow( max( color, vec3( 0.0 ) ), vec3( 1.04 ) );
    float luma = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
    color = mix( vec3( luma ), color, 1.035 );
    return clamp( color, 0.0, 1.0 );
  }

  // Extended HDR filmic roll-off for WebGPU rgba16float extended output
  vec3 extendedHdrEncode( vec3 linearCol ) {
    vec3 c = max( linearCol, vec3( 0.0 ) );
    vec3 sdrSrgb = agxToneMapSrgb( c );
    vec3 sdrLin = pow( sdrSrgb, vec3( 2.2 ) );
    vec3 excess = max( c - vec3( 1.0 ), vec3( 0.0 ) );
    vec3 hdrHeadroom = ( excess * 1.45 ) / ( 1.0 + excess * 0.42 );
    vec3 extendedLin = sdrLin + hdrHeadroom;
    // Reversible transfer encoding for GPU-to-GPU copy into WGSL rgba16float canvas
    return extendedLin / ( 1.0 + extendedLin * 0.35 );
  }

  // Signed distance to a rounded rectangle in [-1..1] screen space for clean bodycam mask
  float sdRoundedBox( vec2 p, vec2 b, float r ) {
    vec2 q = abs( p ) - b + vec2( r );
    return min( max( q.x, q.y ), 0.0 ) + length( max( q, 0.0 ) ) - r;
  }

  // High-frequency photographic sensor grain hash
  float grainHash( vec2 p ) {
    vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
    p3 += dot( p3, p3.yzx + 33.33 );
    return fract( ( p3.x + p3.y ) * p3.z );
  }

  // Isolated, sparse beads on the glass. The impact clock is supplied by the
  // simulation (held while paused); two differently sized fields share it.
  float lensBead( vec2 uv, float seed, float dry ) {
    vec2 cell = floor( uv ) + seed;
    vec2 offset = (vec2( grainHash( cell ), grainHash( cell.yx + 4.7 ) ) - 0.5) * 0.62;
    vec2 delta = fract( uv ) - 0.5 - offset;
    float density = grainHash( cell + 2.74 );
    float radius = mix( 0.016, 0.118, density * density ) * ( 1.0 - 0.65 * dry );
    delta.y += dry * radius * 0.87;
    delta.y *= 0.79 + 0.16 * density;
    float dist = length( delta ) / max( radius, 0.001 );
    return (1.0 - smoothstep(0.58, 1.21, dist)) * smoothstep(0.38, 0.69, density);
  }

  vec3 survivalGrade( vec3 color, vec2 p, float aspect ) {
    float low = uSurvival.x, strike = uSurvival.y, blood = uSurvival.z, down = uSurvival.w;
    if ( max( max(low, strike), max(blood, down) ) <= 0.0 ) return color;
    float edge = smoothstep(0.37, 1.14, length( p * vec2( 0.93, 1.0 ) ));
    float beat = fract( uTime * 1.14 );
    float pulse = 1.0 - smoothstep(0.0, 0.16, abs(beat - 0.17));
    pulse += 0.48 * (1.0 - smoothstep(0.0, 0.12, abs(beat - 0.41)));
    float grey = dot( color, vec3(0.2126, 0.7152, 0.0722) );
    color = mix( color, vec3(grey), max(0.40 * down, strike * (0.78 + pulse * 0.09)) );
    float danger = max( low, max( strike * 0.75, down ) );
    color *= 1.0 - edge * danger * (0.14 + 0.23 * pulse);
    if ( blood > 0.0 && edge > 0.001 ) {
      vec2 film = p * vec2(aspect, 1.0);
      float bead = lensBead( film * 3.5, 1.7, 1.0 - blood );
      float flecks = lensBead( film * 9.7, 9.22, 1.0 - blood );
      float stain = max(bead, 0.68 * flecks) * edge * smoothstep(0.0, 0.85, blood);
      color = mix( color, color * vec3(0.48, 0.08, 0.07) + vec3(0.175, 0.004, 0.003), 0.84 * stain );
    }
    return color;
  }

  // Distort screen UV through subtle bodycam barrel optics
  vec2 distortLensUV( vec2 uv, float lens, float aspect ) {
    vec2 p = uv * 2.0 - 1.0;
    vec2 pa = vec2( p.x * aspect, p.y );
    float r2 = dot( pa, pa ) / ( 1.0 + aspect * aspect * 0.38 );
    // Forward k1 ≈ -0.055 corresponds to inverse sample expansion +0.055
    float k = 0.055 * lens;
    float zoom = 1.0 / ( 1.0 + k * 0.88 );
    vec2 warped = p * zoom * ( 1.0 + k * r2 );
    return warped * 0.5 + 0.5;
  }

  vec3 sampleHdrWithBloom( vec2 uv, float exposure ) {
    vec3 sceneCol = texture2D( tScene, clamp( uv, vec2( 0.0005 ), vec2( 0.9995 ) ) ).rgb;
    vec3 bloomCol = texture2D( tBloom, clamp( uv, vec2( 0.001 ), vec2( 0.999 ) ) ).rgb;
    return max( sceneCol + bloomCol * uBloomStrength, vec3( 0.0 ) ) * exposure;
  }

  void main() {
    float lens = clamp( uBodycamLens, 0.0, 1.0 );
    float aspect = uResolution.x / max( uResolution.y, 1.0 );

    // 1) Barrel lens UV warp
    vec2 uv = distortLensUV( vUv, lens, aspect );

    // 2) Auto-exposure meter * user EV shift
    float autoExp = texture2D( tAdapt, vec2( 0.5 ) ).r;
    if ( autoExp < 0.05 || autoExp > 20.0 ) autoExp = 1.15;
    float totalExposure = autoExp * exp2( uExposureEV );

    // 3) Edge-only radial chromatic fringe (zero at center, delicate photographic lens edge)
    vec2 centerDelta = uv - 0.5;
    float radialDist = length( centerDelta * vec2( aspect, 1.0 ) ) / max( 0.5 * aspect, 0.5 );
    float fringeWeight = smoothstep( 0.66, 1.19, radialDist ) * lens;
    vec2 caOffset = normalize( centerDelta + vec2( 1.0e-6 ) ) * (1.15 * fringeWeight) / uResolution;

    vec3 centerHdr;
    if ( fringeWeight > 0.001 ) {
      float rCh = sampleHdrWithBloom( uv + caOffset, totalExposure ).r;
      vec3 gSample = sampleHdrWithBloom( uv, totalExposure );
      float bCh = sampleHdrWithBloom( uv - caOffset, totalExposure ).b;
      centerHdr = vec3( rCh, gSample.g, bCh );
    } else {
      centerHdr = sampleHdrWithBloom( uv, totalExposure );
    }

    // 4) Tone mapping (AgX outputs display-referred sRGB directly — NO double gamma!)
    vec3 mappedSrgb = agxToneMapSrgb( centerHdr );
    vec3 mapped = uHdrOutput > 0.5 ? extendedHdrEncode( centerHdr ) : mappedSrgb;

    // 5) Adaptive unsharp-mask sharpening in perceptual sRGB space (crisp debris/stone, zero HDR ringing)
    if ( uSharpness > 0.005 ) {
      vec2 px = 1.0 / uResolution;
      vec3 nL = agxToneMapSrgb( sampleHdrWithBloom( uv + vec2( -px.x,  0.0 ), totalExposure ) );
      vec3 nR = agxToneMapSrgb( sampleHdrWithBloom( uv + vec2(  px.x,  0.0 ), totalExposure ) );
      vec3 nU = agxToneMapSrgb( sampleHdrWithBloom( uv + vec2(  0.0, -px.y ), totalExposure ) );
      vec3 nD = agxToneMapSrgb( sampleHdrWithBloom( uv + vec2(  0.0,  px.y ), totalExposure ) );
      vec3 blur = 0.25 * ( nL + nR + nU + nD );

      vec3 detail = mappedSrgb - blur;
      // Suppress sharpening halo on extreme bright specular edges while preserving micro-texture
      float localMax = max( max( nL.g, nR.g ), max( nU.g, nD.g ) );
      float localMin = min( min( nL.g, nR.g ), min( nU.g, nD.g ) );
      float edgeSoft = 1.0 - smoothstep( 0.36, 0.76, localMax - localMin );
      vec3 clampedDetail = clamp( detail, vec3( -0.07 ), vec3( 0.07 ) ) * ( 0.45 + 0.55 * edgeSoft );
      mapped = clamp( mapped + clampedDetail * ( uSharpness * 0.52 ), 0.0, 1.0 );
    }

    // 6) Optical bodycam vignette + iconic Afterlight rounded-corner frame mask
    vec2 screenP = vUv * 2.0 - 1.0;
    mapped = survivalGrade( mapped, screenP, aspect );
    float vigR = length( screenP * vec2( 0.92, 1.0 ) );
    float opticalVignette = 1.0 - ( 0.30 * lens * pow( clamp( vigR, 0.0, 1.45 ), 2.2 ) );
    mapped *= clamp( opticalVignette, 0.48, 1.0 );

    // Clean subtle dark rounded corners (matching Afterlight bodycam silhouette, disappears at lens=0)
    if ( lens > 0.01 ) {
      vec2 pAspect = vec2( screenP.x * aspect, screenP.y );
      vec2 boxHalf = vec2( aspect * 0.992, 0.988 );
      float cornerR = 0.095 * lens;
      float dBox = sdRoundedBox( pAspect, boxHalf, cornerR );
      float edgeFeather = max( 0.014, 4.5 / max( uResolution.y, 1.0 ) );
      float frameMask = 1.0 - smoothstep( -edgeFeather * 0.4, edgeFeather * 1.15, dBox );
      // Soft dark optical bezel falloff right inside corners
      float innerCornerGlow = 1.0 - smoothstep( -0.075 * lens, 0.005, dBox ) * ( 0.36 * lens );
      mapped *= mix( 1.0, frameMask * innerCornerGlow, smoothstep( 0.0, 0.22, lens ) );
    }

    // 7) Subtle shadow-weighted photographic sensor grain (stronger in shadows, clean in sunlight)
    float lumaOut = dot( mapped, vec3( 0.2126, 0.7152, 0.0722 ) );
    float shadowWeight = mix( 1.0, 0.14, smoothstep( 0.05, 0.52, lumaOut ) );
    float framePhase = fract( uTime * 24.0 ) * 173.13;
    float g1 = grainHash( gl_FragCoord.xy + vec2( framePhase, framePhase * 0.61 ) );
    float g2 = grainHash( gl_FragCoord.xy * 0.73 + vec2( -framePhase * 0.47, framePhase * 1.19 ) );
    float triNoise = ( g1 + g2 - 1.0 ); // triangular PDF centered at 0 for organic filmic grain
    float grainAmp = ( 0.009 + 0.008 * lens ) * shadowWeight;
    mapped = clamp( mapped + vec3( triNoise * grainAmp ), 0.0, 1.0 );

    // 8) Final output (AgX display sRGB for SDR, or encoded linear for WebGPU HDR presenter)
    gl_FragColor = vec4( mapped, 1.0 );
  }
`;function ne(e,a,{withDepth:n=!1,name:s=""}={}){const t={type:Et,format:ze,minFilter:pe,magFilter:pe,depthBuffer:n,stencilBuffer:!1,generateMipmaps:!1};if(n){const r=new Ct(e,a);r.type=Bt,r.format=_t,r.minFilter=Ke,r.magFilter=Ke,t.depthTexture=r}const m=new kt(e,a,t);return m.texture.name=s,m}function Ma(e,a,n={}){let s=1,t=1,m=!1;const r={exposureEV:Number.isFinite(n.exposureEV)?n.exposureEV:0,bodycamLens:Number.isFinite(n.bodycamLens)?n.bodycamLens:.85,sharpness:Number.isFinite(n.sharpness)?n.sharpness:.9,bloomStrength:Number.isFinite(n.bloomStrength)?n.bloomStrength:.24,hdrOutput:!!n.hdrOutput};let g=!0,c=null,l=null,x=null,b=null,M=null,u=null,y=null;const F=ne(64,64,{name:"AutoExposureLum64"}),E=[ne(1,1,{name:"AutoExposureAdaptA"}),ne(1,1,{name:"AutoExposureAdaptB"})];let D=0;{const I=new Pe;e.getClearColor(I);const q=e.getClearAlpha();e.setClearColor(new Pe(1.15,.2,1.15),1);for(const d of E)e.setRenderTarget(d),e.clear();e.setRenderTarget(null),e.setClearColor(I,q)}function w(){c&&(c.depthTexture?.dispose(),c.dispose(),c=null),l&&(l.dispose(),l=null);for(const I of[x,b,M,u,y])I?.dispose();x=b=M=u=y=null}function p(I,q){w(),s=Math.max(2,Math.floor(I)),t=Math.max(2,Math.floor(q));const d=Math.max(2,Math.ceil(s/2)),G=Math.max(2,Math.ceil(t/2)),H=Math.max(2,Math.ceil(s/4)),K=Math.max(2,Math.ceil(t/4)),J=Math.max(2,Math.ceil(s/8)),re=Math.max(2,Math.ceil(t/8));c=ne(s,t,{withDepth:!0,name:"SceneHDR16"}),l=ne(s,t,{name:"CompositeHDR16"}),l.depthBuffer=!0,x=ne(d,G,{name:"Bloom0_HalfDown"}),b=ne(H,K,{name:"Bloom1_QuarterDown"}),M=ne(J,re,{name:"Bloom2_EighthDown"}),u=ne(H,K,{name:"Bloom3_QuarterUp"}),y=ne(d,G,{name:"Bloom4_HalfUp"})}const P=new Ge(2,2),h=new lt(-1,1,1,-1,0,1),B=new ce({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tInput:{value:null},uTexelSize:{value:new ee(1/1280,1/800)}},vertexShader:De,fragmentShader:jt}),k=new ce({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tLum:{value:F.texture},tPrevAdapt:{value:E[0].texture},uDt:{value:.016},uSnap:{value:1}},vertexShader:De,fragmentShader:qt}),S=new ce({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tInput:{value:null},uTexelSize:{value:new ee(1/1280,1/800)},uThreshold:{value:.88},uKnee:{value:.56}},vertexShader:De,fragmentShader:Kt}),_=new ce({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tInput:{value:null},uTexelSize:{value:new ee(1/640,1/400)}},vertexShader:De,fragmentShader:$t}),T=new ce({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tLow:{value:null},tHigh:{value:null},uTexelSize:{value:new ee(1/160,1/100)},uRadius:{value:1.55},uScatter:{value:.62}},vertexShader:De,fragmentShader:Qt}),C=new ce({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tScene:{value:null},tBloom:{value:null},tAdapt:{value:E[0].texture},uResolution:{value:new ee(1280,800)},uTime:{value:0},uExposureEV:{value:r.exposureEV},uBodycamLens:{value:r.bodycamLens},uSharpness:{value:r.sharpness},uBloomStrength:{value:r.bloomStrength},uSurvival:{value:new se(0,0,0,0)},uHdrOutput:{value:r.hdrOutput?1:0}},vertexShader:De,fragmentShader:Jt}),V=new it(P,C);V.frustumCulled=!1;const U=new st;U.add(V);function Z(I,q){V.material=I,e.setRenderTarget(q),e.render(U,h)}const z=new ee;e.getDrawingBufferSize(z),p(z.x||window.innerWidth,z.y||window.innerHeight);function $(I,q){if(m)return;const d=Math.max(2,Math.floor(I)),G=Math.max(2,Math.floor(q));d===s&&G===t&&c||(p(d,G),C.uniforms.uResolution.value.set(s,t),a&&a.resize(s,t,s/Math.max(1,window.innerWidth)))}let v=null;function L(I){a=I,a?.resize(s,t,s/Math.max(1,window.innerWidth)),Q()}function Q(){g=!0}function ie(I,q,d=.016,G=0,H=null){if(m||!c)return;if(e.setRenderTarget(c),e.clear(),e.render(I,q),(a??(v??=Zt(e,null,{enabled:!1}))).renderPass(c.texture,c.depthTexture,s,t,q,l),H?.scene){const Ce=e.autoClear;try{e.autoClear=!1,e.clearDepth(),e.render(H.scene,H.camera??q)}finally{e.autoClear=Ce}}const J=l.texture;B.uniforms.tInput.value=J,B.uniforms.uTexelSize.value.set(1/s,1/t),Z(B,F);const re=D^1;k.uniforms.tPrevAdapt.value=E[D].texture,k.uniforms.uDt.value=Math.max(.001,Math.min(.2,d)),k.uniforms.uSnap.value=g?1:0,Z(k,E[re]),D=re,g=!1,S.uniforms.tInput.value=J,S.uniforms.uTexelSize.value.set(1/s,1/t),Z(S,x),_.uniforms.tInput.value=x.texture,_.uniforms.uTexelSize.value.set(1/x.width,1/x.height),Z(_,b),_.uniforms.tInput.value=b.texture,_.uniforms.uTexelSize.value.set(1/b.width,1/b.height),Z(_,M),T.uniforms.tLow.value=M.texture,T.uniforms.tHigh.value=b.texture,T.uniforms.uTexelSize.value.set(1/M.width,1/M.height),T.uniforms.uRadius.value=1.65,T.uniforms.uScatter.value=.65,Z(T,u),T.uniforms.tLow.value=u.texture,T.uniforms.tHigh.value=x.texture,T.uniforms.uTexelSize.value.set(1/u.width,1/u.height),T.uniforms.uRadius.value=1.5,T.uniforms.uScatter.value=.58,Z(T,y),C.uniforms.tScene.value=J,C.uniforms.tBloom.value=y.texture,C.uniforms.tAdapt.value=E[D].texture,C.uniforms.uResolution.value.set(s,t),C.uniforms.uTime.value=G,C.uniforms.uExposureEV.value=r.exposureEV,C.uniforms.uBodycamLens.value=r.bodycamLens,C.uniforms.uSharpness.value=r.sharpness,C.uniforms.uBloomStrength.value=r.bloomStrength,C.uniforms.uHdrOutput.value=r.hdrOutput?1:0,Z(C,null)}function ue(I){C.uniforms.uSurvival.value.set(ve.clamp(I?.low||0,0,1),I?.lastStrike?1:0,ve.clamp(I?.blood||0,0,1),I?.downed?1:0)}function ye(I){return r.exposureEV=Math.max(-2,Math.min(2,Number(I)||0)),r.exposureEV}function j(I){return r.bodycamLens=Math.max(0,Math.min(1,Number(I)||0)),r.bodycamLens}function fe(I){return r.sharpness=Math.max(0,Math.min(1.5,Number(I)||0)),r.sharpness}function ge(I){return r.hdrOutput=!!I,r.hdrOutput}function Se(){return{width:s,height:t}}function Me(){if(!c)return 0;let I=c.width*c.height*12;I+=l.width*l.height*12;for(const q of[x,b,M,u,y])q&&(I+=q.width*q.height*8);return I+=4096*8+16,I+(v?.getVramBytes()??0)}function Te(){m||(m=!0,a=null,v?.dispose(),v=null,w(),F.dispose(),E[0].dispose(),E[1].dispose(),P.dispose(),B.dispose(),k.dispose(),S.dispose(),_.dispose(),T.dispose(),C.dispose())}return{resize:$,render:ie,snapExposure:Q,setShafts:L,setSurvival:ue,setExposureEV:ye,setBodycamLens:j,setSharpness:fe,setHdrOutput:ge,getSettings:()=>({...r}),getResolution:Se,getSceneTarget:()=>c,getVramBytes:Me,dispose:Te}}const ea=`
  struct VsOut {
    @builtin(position) pos: vec4<f32>,
    @location(0) uv: vec2<f32>,
  };

  @vertex
  fn vs_main(@builtin(vertex_index) idx: u32) -> VsOut {
    var positions = array<vec2<f32>, 3>(
      vec2<f32>(-1.0, -1.0),
      vec2<f32>( 3.0, -1.0),
      vec2<f32>(-1.0,  3.0)
    );
    var uvs = array<vec2<f32>, 3>(
      vec2<f32>(0.0, 1.0),
      vec2<f32>(2.0, 1.0),
      vec2<f32>(0.0, -1.0)
    );
    var out: VsOut;
    out.pos = vec4<f32>(positions[idx], 0.0, 1.0);
    out.uv = uvs[idx];
    return out;
  }

  @group(0) @binding(0) var srcSampler: sampler;
  @group(0) @binding(1) var srcTexture: texture_2d<f32>;

  @fragment
  fn fs_main(in: VsOut) -> @location(0) vec4<f32> {
    let encoded = clamp(textureSample(srcTexture, srcSampler, in.uv).rgb, vec3<f32>(0.0), vec3<f32>(0.995));
    // Invert the reversible transfer encoding written by postprocess.js:
    //   encoded = linear / (1.0 + 0.35 * linear)  =>  linear = encoded / (1.0 - 0.35 * encoded)
    let linearHdr = encoded / max(vec3<f32>(0.12), vec3<f32>(1.0) - encoded * 0.35);
    return vec4<f32>(linearHdr, 1.0);
  }
`;function Da(e,{onStatusChange:a=()=>{}}={}){const n=typeof navigator<"u"&&!!navigator.gpu,s=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(dynamic-range: high)"):null;let t=!!s?.matches,m=!1,r=!1,g=!1,c=null,l=null,x=null,b=null,M=null,u=null,y=null,F=0,E=0;function D(){return n&&t&&m&&!!c}function w(){return!n||!t||!m?"16-bit scene · SDR tone mapping":r?"16-bit scene · WebGPU HDR (rgba16float)":"16-bit scene · SDR tone mapping (HDR ready)"}function p(){u&&(u.destroy(),u=null,y=null,F=0,E=0)}function P(C,V){if(!c||!x||!b||!M)return!1;const U=Math.max(2,Math.floor(C)),Z=Math.max(2,Math.floor(V));return u&&U===F&&Z===E||(p(),F=U,E=Z,l&&(l.width=U,l.height=Z),u=c.createTexture({label:"AfterlightWebGLCopySource",size:[U,Z,1],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),y=c.createBindGroup({layout:b.getBindGroupLayout(0),entries:[{binding:0,resource:M},{binding:1,resource:u.createView()}]})),!0}async function h(){if(!n||!t||g)return a({supported:!1,enabled:!1,statusText:w()}),!1;try{const C=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!C||g)return a({supported:!1,enabled:!1,statusText:w()}),!1;if(c=await C.requestDevice(),!c||g)return a({supported:!1,enabled:!1,statusText:w()}),!1;if(c.lost.then(()=>{g||(m=!1,r=!1,l&&(l.style.display="none"),a({supported:!1,enabled:!1,statusText:w()}))}),l=document.createElement("canvas"),l.id="hdr-presenter",l.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:1;",e.insertAdjacentElement("afterend",l),x=l.getContext("webgpu"),!x)return l.remove(),l=null,a({supported:!1,enabled:!1,statusText:w()}),!1;x.configure({device:c,format:"rgba16float",alphaMode:"opaque",toneMapping:{mode:"extended"}});const V=c.createShaderModule({code:ea});return b=c.createRenderPipeline({layout:"auto",vertex:{module:V,entryPoint:"vs_main"},fragment:{module:V,entryPoint:"fs_main",targets:[{format:"rgba16float"}]},primitive:{topology:"triangle-list"}}),M=c.createSampler({magFilter:"linear",minFilter:"linear"}),m=!0,a({supported:D(),enabled:r,statusText:w()}),!0}catch{return m=!1,r=!1,l&&(l.remove(),l=null),a({supported:!1,enabled:!1,statusText:w()}),!1}}function B(C){return D()?(r=!!C,l&&(l.style.display=r?"block":"none"),r&&P(e.width||window.innerWidth,e.height||window.innerHeight),a({supported:!0,enabled:r,statusText:w()}),r):(r=!1,l&&(l.style.display="none"),a({supported:!1,enabled:!1,statusText:w()}),!1)}function k(C,V){!r||!D()||P(C,V)}function S(){if(!r||!D()||!x||!e)return;const C=e.width,V=e.height;if(!(C<2||V<2)&&!(!P(C,V)||!u||!y))try{c.queue.copyExternalImageToTexture({source:e},{texture:u},[C,V]);const U=c.createCommandEncoder(),Z=x.getCurrentTexture().createView(),z=U.beginRenderPass({colorAttachments:[{view:Z,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:1}}]});z.setPipeline(b),z.setBindGroup(0,y),z.draw(3),z.end(),c.queue.submit([U.finish()])}catch{B(!1)}}function _(C){t=!!C.matches,!t&&r?B(!1):t&&n&&!m?h():a({supported:D(),enabled:r,statusText:w()})}s?.addEventListener&&s.addEventListener("change",_);function T(){g||(g=!0,s?.removeEventListener&&s.removeEventListener("change",_),p(),l&&(l.remove(),l=null),x=null,b=null,M=null,c=null)}return{init:h,isSupported:D,isEnabled:()=>r,getStatusText:w,setEnabled:B,resize:k,present:S,getCanvas:()=>r&&l?l:e,dispose:T}}const ta=4,ke=128,Ne=180,Ee=640,de=0,Le=1,aa=2,ra=3,oa=4,Ve=5,Oe=6,na=0,sa=1,la=2,ia=3,ua=4,et=5,He=new N(0,1,0),tt=new N(0,0,1),be=Math.PI*2,gt=`
float fxHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031,.103,.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float fxNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(fxHash(i), fxHash(i+vec2(1,0)),f.x),
             mix(fxHash(i+vec2(0,1)),fxHash(i+1.),f.x),f.y);
}
`;function ca(e){const a=new le({roughness:.81,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});e&&We(a,e);const n=a.onBeforeCompile,s=a.customProgramCacheKey();return a.customProgramCacheKey=()=>s+":impact-scar-03",a.onBeforeCompile=(t,m)=>{n.call(a,t,m),t.vertexShader=`attribute vec2 aScar; varying vec4 vScar;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vScar=vec4(uv*2.-1.,aScar);`),t.fragmentShader=`varying vec4 vScar;
`+gt+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 st = vScar.xy;
        float seed = vScar.w, kind = vScar.z;
        float n = fxNoise(st*7.7+seed), grain = fxNoise(st*33.+seed);
        float r = length(st), edge = r + .31*(n-.5) + .14*(grain-.5);
        float a = atan(st.y,st.x);
        float alpha = 1.-smoothstep(.59,.87,edge);
        vec3 pigment;
        if (kind < .5) {
          float border = smoothstep(.34,.55,edge);
          float bevel = .55+.24*cos(a+seed)+.28*grain;
          pigment = mix(vec3(.019,.015,.013),vec3(.69,.61,.48)*bevel,border);
          alpha *= .99 - .22*border;
        } else if (kind < 1.5) {
          float ring = 1.-smoothstep(.012,.13,abs(edge-.37));
          float bevel = .48 + .42*cos(a+seed);
          pigment = vec3(.016,.011,.009)+ring*bevel*vec3(.75,.72,.68);
          alpha *= 1.-.44*smoothstep(.35,.66,edge);
        } else if (kind < 2.5) {
          // Warp the azimuth in small steps and add concentric fracture arcs.
          float ray = (a+3.141593)*1.9098593+.37*sin(5.*a+seed);
          float d = abs(fract(ray+.36*n+.089*grain)-.5)*r;
          float radial = 1.-smoothstep(.003,.013,d);
          float web = abs(fract(r*4.+.55*n+seed+.16*sin(a*5.+r))-.5);
          float arcs = .46*(1.-smoothstep(.007,.044,web))*smoothstep(.23,.66,n);
          alpha = (1.-smoothstep(.55,.96,r))*max(max(.63*radial,arcs),1.-smoothstep(.054,.146,edge));
          pigment = mix(vec3(.032,.035,.04),vec3(.39,.5,.56),smoothstep(.045,.15,r));
        } else if (kind < 3.5) {
          pigment = vec3(.012,.007,.004);
          alpha = (1.-smoothstep(.24,.94,edge))*(.43+.4*grain);
        } else if (kind < 4.5) {
          pigment = vec3(.15,.004,.002);
          alpha = max(1.-smoothstep(.08,.38,edge),step(.74,grain)*step(.58,n))*(1.-smoothstep(.63,.98,r));
        } else {
          pigment = mix(vec3(.022,.007,.002),vec3(.52,.27,.11),smoothstep(.21,.57,edge));
        }
        if (alpha < .018) discard;
        diffuseColor = vec4(pigment,alpha);
      }`)},a}function ma(e){return new ce({transparent:!0,depthWrite:!1,toneMapped:!1,blending:e?ut:Rt,vertexShader:`
      attribute vec4 aLife;
      attribute vec3 aDrift;
      varying vec4 vLife;
      varying vec2 vFx;
      varying vec3 vTint;
      void main() {
        vec4 mv = modelViewMatrix * vec4(instanceMatrix[3].xyz,1.);
        vec2 axis = vec2(cos(aLife.w),sin(aLife.w));
        vec2 size = vec2(instanceMatrix[0].x,instanceMatrix[1].y);
        if (aLife.x == 1.) {
          vec3 vel = mat3(modelViewMatrix)*aDrift;
          vec2 dir = vel.xy - mv.xy*vel.z/min(-.015,mv.z);
          if (dot(dir,dir) > 1e-8) axis = normalize(dir);
          size.x *= clamp(length(dir)/max(.001,length(vel)),.13,1.);
        }
        vec2 p = position.xy * size;
        mv.xy += mat2(axis,vec2(-axis.y,axis.x))*p;
        gl_Position = projectionMatrix * mv;
        vLife = aLife;
        vFx = uv*2.-1.;
        vTint = instanceColor;
      }
    `,fragmentShader:`
      varying vec4 vLife;
      varying vec2 vFx;
      varying vec3 vTint;
      ${gt}
      void main() {
        float kind = vLife.x, age = vLife.y, alpha = vLife.z, roll = vLife.w;
        vec2 p = vFx;
        float r = length(p);
        vec3 rgb = vTint;
        if (kind == 1.) {
          alpha *= (1.-smoothstep(.15,.99,abs(p.x)))*(1.-smoothstep(.04,1.,abs(p.y)));
        } else if (kind == 2.) {
          float a = atan(p.y,p.x);
          float rays = pow(abs(cos(a*3.+roll)),15.)*.42+pow(abs(sin(a*5.+roll)),16.)*.26;
          float cloud = fxNoise(p*6.+roll*7.);
          alpha *= (1.-smoothstep(.33,1.,r))*(exp(-r*r*14.)+.66*rays*cloud+.23*cloud);
          rgb *= mix(vec3(1.,.52,.25),vec3(1.2,1.4,2.),1.-smoothstep(.0,.32,r));
        } else if (kind == 3.) {
          vec2 q = vec2(p.x*2.6,p.y*1.16-age*2.9)+roll*109.;
          float curl = fxNoise(q*1.85)-.5;
          q.x += curl*.81;
          float turbulence = fxNoise(q*2.7)*.64+.24*fxNoise(q*5.8)+.12*fxNoise(q*12.);
          float h = (p.y+1.)*.5;
          float tongue = abs(p.x+curl*(.2+.63*h)+.23*(turbulence-.5));
          float heat = (.88-.73*h)-tongue + (turbulence-.52)*(1.26+h) - .34*h;
          float shape = smoothstep(.015,.24,heat)*(1.-smoothstep(.52,.98,h));
          shape *= smoothstep(-1.,-.57,p.y)*(1.-smoothstep(.66,1.,abs(p.x)));
          rgb *= mix(vec3(.79,.13,.017),vec3(1.05,1.47,1.21),smoothstep(.08,.75,heat));
          alpha *= shape * (.21+.79*turbulence);
        } else if (kind == 4.) {
          alpha *= (1.-smoothstep(.008,.11,abs(r-.82)))*(.23+.77*fxNoise(p*7.+roll));
        } else if (kind == 5.) {
          alpha *= exp(-r*r*5.)*(1.-smoothstep(.52,.99,r));
        } else {
          float n = .56*fxNoise(p*3.+roll*29.+age)+.29*fxNoise(p*7.-roll*19.-age)+.15*fxNoise(p*18.);
          alpha *= (1.-smoothstep(.04,.96,r+.32*(n-.5)))*(.22+1.3*n);
          if (kind == 6.) alpha *= .46+.54*smoothstep(.37,.58,n);
        }
        gl_FragColor = vec4(rgb,clamp(alpha,0.,1.));
      }
    `})}function at(){return{p:new N,v:new N,color:new Pe,life:0,age:0}}function Ie(e,a){return new Wt(new Float32Array(a*e),e).setUsage(ct)}function Pa({group:e,sharedUniforms:a}){const n=new Lt;n.name="StationEffects",e.add(n);function s(i,f,o,A,W,O=!0){const R=new Ft(f,o,A);return R.name=i,R.renderOrder=W,R.frustumCulled=!1,R.count=0,R.instanceMatrix.setUsage(ct),O&&(R.instanceColor=Ie(3,A)),n.add(R),R}function t(i){const f=new Ge;return f.setAttribute("aLife",Ie(4,Ee)),f.setAttribute("aDrift",Ie(3,Ee)),s(i?"Incandescent":"SuspendedDust",f,ma(i),Ee,i?7:6)}const m=t(!1),r=t(!0),g=new le({roughness:.48,metalness:.08});a&&We(g,a);const c=s("Fractures",new At(1),g,Ne,0),l=new Ge;l.setAttribute("aScar",Ie(2,ke));const x=s("ImpactMarks",l,ca(a),ke,4,!1),b=Array.from({length:ke},()=>({body:null,local:new Ae})),M=new N(1,1,1),u=new Ae,y=[x,c,r,m],F=new Int32Array(y.length),E=Array.from({length:Ne},at),D=Array.from({length:Ee},at),w=Array.from({length:ta},()=>{const i=new zt(16751180,0,4,2);return n.add(i),i}),p=w.map(i=>({light:i,key:null,life:0,max:0,gain:0}));let P=0,h=0,B=0,k=!1,S=0;const _=new Ae,T=new N,C=new $e,V=new N,U=new N,Z=new It,z=new Pe,$=new N;function v(){return S=Math.imul(S,1664525)+1013904223>>>0,S/4294967296}function L(){return v()*2-1}function Q(i,f,o,A,W,O,R=.09){let X=p[0];for(let Y=0;Y<p.length;Y++){const te=p[Y];if(te.key===i){X=te;break}te.life<X.life&&(X=te)}X.key=i,X.life=X.max=R,X.gain=X.light.intensity=W,X.light.distance=O,X.light.color.setHex(A),X.light.position.copy(f),X.light.position.y+=o}function ie(i){return u.compose(U.copy(i.translation()),ye.copy(i.rotation()),M)}function ue(i,f,o,A,W=null){const O=B++%ke;$.copy(f).normalize(),$.lengthSq()<.5&&$.copy(He),C.setFromUnitVectors(tt,$),C.multiply(ye.setFromAxisAngle(tt,v()*be)),U.copy(i).addScaledVector($,.0028),T.set(A,A*(o===et?.38:.8+.33*v()),1),x.setMatrixAt(O,_.compose(U,C,T)),b[O].body=W,W&&b[O].local.multiplyMatrices(ie(W).invert(),_),x.geometry.attributes.aScar.setXY(O,o,v()*31),x.geometry.attributes.aScar.needsUpdate=x.instanceMatrix.needsUpdate=!0,x.count=Math.min(ke,B)}const ye=new $e;function j(i,f,o,A,W,O,R,X=0,Y=0,te=0){const ae=D[h++%Ee];return ae.p.copy(f),ae.v.set(0,0,0),ae.color.copy(O),ae.kind=i,ae.w=o,ae.h=A,ae.age=0,ae.life=W,ae.alpha=R,ae.gravity=Y,ae.grow=X,ae.roll=te,ae}function fe(i,f,o,A,W,O){const R=E[P++%Ne];R.p.copy(i).addScaledVector(f,.01),R.v.set(L(),v()+.14,L()).multiplyScalar(W).addScaledVector(f,W*(.48+v())),R.color.setHex(o?12580351:A?10844495:11905954).multiplyScalar(.55+v()),R.age=0,R.life=.39+.56*v(),R.roll=v()*be,R.w=O*(.54+v()),R.h=o?R.w*.16:R.w*.52}function ge(i,f,o,A=1){for(let W=0;W<o;W++){const O=1.4+v()*4.9,R=j(Le,i,(.04+.028*O)*A,.007+v()*.009,.11+v()*.38,z.setRGB(16+v()*12,2.5+v()*6,.32+v()*.8),.92,-.75,8.3);R.v.set(L(),L()+.52,L()).multiplyScalar(O*.68),R.v.addScaledVector(f,Math.max(0,O*.3-R.v.dot(f)))}}function Se(i,f,o,A){for(let W=0;W<o;W++)j(de,i,.13+.14*v(),.22,.42+v()*.62,z.setHex(A?11042913:13615017).multiplyScalar(.41+v()*.46),.54,2.1,0,v()*be).v.set(L()*.43,.08+L()*.4,L()*.43).addScaledVector(f,.24+v()*.57)}function Me(i,f,o,A=!0,W=!1,O=null,R=.4){const X=W?.38:1;if(i==="water"){for(let Y=0;Y<29*X;Y++)j(Le,f,.044+v()*.094,.009+.019*v(),.2+.39*v(),z.setRGB(1.2,1.7,2.4),.84,-.64,11).v.set(L()*1.34,.9+v()*2.9,L()*1.34);for(let Y=0;Y<7*X;Y++)j(Oe,f,.088+v()*.176,.25+v()*.49,.22+.29*v(),z.setRGB(.86,1.12,1.36),.79,.54,9,L()*.54).v.set(L()*.59,1.6+v()*1.62,L()*.59)}else if(i==="metal"||i==="armor")ge(f,o,22*X),j(Ve,f,.48,.48,.11,z.setRGB(17,4.2,.82),.9),(A||O)&&ue(f,o,sa,.125+v()*.045,O);else if(i==="glass"){for(let Y=0;Y<17*X;Y++)fe(f,o,!0,!1,1.6,.035);for(let Y=0;Y<10*X;Y++)j(Le,f,.042,.008,.17+v()*.28,z.setRGB(2.7,3.8,4.8),.9,-.8,8.5).v.set(L()*2,v()*3,L()*2).addScaledVector(o,.67);A&&R>.03&&ue(f,o,la,R)}else if(i==="flesh")for(let Y=0;Y<7*X;Y++)j(de,f,.14,.12,.19+.13*v(),z.setRGB(.11,.009,.006),.8,1.2,2.8,L()).v.set(L(),L()+.31,L()).addScaledVector(o,.42);else{const Y=i==="wood";for(let te=0;te<11*X;te++)fe(f,o,!1,Y,1.57,.026);Se(f,o,6*X,Y),Y||ge(f,o,4*X,.62),A&&ue(f,o,Y?et:na,.13+v()*.089)}}function Te(i,f){for(let o=0;o<17;o++){const A=o>4,W=A?.023+.055*v():.23+.18*v();j(A?Oe:de,i,W,W*.8,.18+v()*.23,z.setRGB(.16+.09*v(),.008,.005),.78,A?-.25:.98,A?8.6:.4,L()*be).v.set(L()*.88,L()*.63+.52,L()*.88).addScaledVector(f,.52+v()*(A?2.4:.7))}}function I(i,f){ue(i,f,ua,.32+.24*v())}function q(i,f,o=1){const A=(.29+.086*v())*o;Q("flash",i,0,16755804,19*o,5.5,.055);for(let W=0;W<3;W++)U.copy(i).addScaledVector(f,W*A*.23),j(aa,U,A,A,.058-W*.006,z.setRGB(18,9,3.6),.83,-.47,0,v()*be);for(let W=0;W<3;W++){const O=j(de,i,.081,.115,.39+.37*v(),z.setRGB(.29,.32,.36),.22,.98,0,v()*be);O.v.copy(f).multiplyScalar(.21+.34*v()),O.v.y+=.14,O.v.x+=L()*.07}}function d(i,f,o=.52){V.subVectors(f,i);const A=V.length();if(A<.48)return;U.copy(i).addScaledVector(V,.54),j(Le,U,Math.min(A*.34,.93),.008,.057,z.setRGB(5,2.6,.91),o).v.copy(V).normalize().multiplyScalar(Math.min(8,A*6))}function G(i,f,o){ue(i,f,ia,o)}function H(i){Q("pulse",i,.31,16750135,180,8,.27),j(oa,i,.6,.6,.43,z.setRGB(1.46,1.15,.84),.76,14),j(Ve,i,2,2,.28,z.setRGB(22,5.6,.6),.95,1.4);for(let f=0;f<31;f++)fe(i,He,!1,!1,4.2,.047),j(de,i,.64,.69,1+v()*.92,z.setRGB(.16,.14,.12),.76,1.9,1,v()*be).v.set(L()*1.7,.34+v()*1.81,L()*1.7);ge(i,He,80,1.2)}function K(i,f){j(Le,i,.033,.011,.44+v()*.57,z.setRGB(9,f?.31:2.6,.09),.86,-.77).v.set(L()*.54,.62+v()*1.79,L()*.54)}function J(i,f){const o=(.47+v()*.72)*f,A=j(ra,i,.63*o,.96*o,.21+v()*.21,z.setRGB(3.9,.65,.062),.73,-.28,0,L()*.38);if(A.p.y+=o*.27,A.p.x+=L()*.12,A.p.z+=L()*.12,A.v.set(L()*.34,.24+v()*.29,L()*.34),v()<.4&&K(i,!1),v()<.29){const W=j(de,i,.36,.46,1+v()*.63,z.setRGB(.106,.092,.084),.38,1.47,0,L());W.p.y+=.36,W.v.set(L()*.27,.81+v()*.73,L()*.27)}}function re(i,f){const o=f?.48:.22;j(Ve,i,o,o,.086,z.setRGB(10,.12,.02),.81),f&&(K(i,!0),j(de,i,.15,.22,1.09+v()*.57,z.setRGB(.62,.19,.14),.4,1.85,0,v()).v.set(L()*.12,.72+v()*.42,L()*.12))}function Ce(i){if(!i.count)return;i.instanceMatrix.needsUpdate=i.instanceColor.needsUpdate=!0;const f=i.geometry.attributes;f.aLife&&(f.aLife.needsUpdate=f.aDrift.needsUpdate=!0)}function xt(i){if(!k){for(let f=0;f<p.length;f++){const o=p[f];o.life>0&&(o.life=Math.max(0,o.life-i),o.light.intensity=o.gain*Math.min(1,o.life/o.max*1.6))}for(let f=0;f<x.count;f++){const o=b[f];o.body&&(x.setMatrixAt(f,_.multiplyMatrices(ie(o.body),o.local)),x.instanceMatrix.needsUpdate=!0)}r.count=m.count=c.count=0;for(let f=0;f<E.length;f++){const o=E[f];!o.life||(o.age+=i)>=o.life||(o.v.y-=9.81*i,o.p.addScaledVector(o.v,i),C.setFromEuler(Z.set(o.age*20+o.roll,o.age*26,o.roll+o.age*8)),T.set(o.w,o.h,o.w*.66).multiplyScalar(Math.min(1,(o.life-o.age)*7)),c.setMatrixAt(c.count,_.compose(o.p,C,T)),c.setColorAt(c.count++,o.color))}for(let f=0;f<D.length;f++){const o=D[f];if(!o.life||(o.age+=i)>=o.life)continue;const A=o.age/o.life,W=1+o.grow*A;o.v.y-=o.gravity*i,o.p.addScaledVector(o.v,i);const O=o.kind===de||o.kind===Oe?m:r,R=O.count++;O.setMatrixAt(R,_.makeScale(o.w*W,o.h*W,1).setPosition(o.p));const X=o.alpha*(1-A*A);O.geometry.attributes.aLife.setXYZW(R,o.kind,A,X,o.roll),O.geometry.attributes.aDrift.setXYZ(R,o.v.x,o.v.y,o.v.z),O.setColorAt(R,o.color)}Ce(r),Ce(m),Ce(c)}}function bt(i){for(let f=0;f<y.length;f++){const o=y[f];i?(F[f]=o.count,o.count=Math.max(o.count,1)):o.count=F[f]}}function wt(){let i=0;for(let f=0;f<w.length;f++)w[f].intensity>0&&i++;return{lights:i,decals:x.count,particles:r.count+m.count+c.count}}function qe(){for(const i of b)i.body=null;for(const i of E)i.life=0;for(const i of D)i.life=0;for(const i of y)i.count=0;for(const i of p)i.key=null,i.life=i.gain=i.light.intensity=0;S=P=B=h=0}function yt(){if(!k){k=!0,qe(),n.removeFromParent();for(const i of y)i.dispose(),i.geometry.dispose(),i.material.dispose();for(const i of w)i.dispose();n.clear()}}return{lights:w,lamp:Q,impact:Me,muzzle:q,tracer:d,scorch:G,stain:I,mist:Te,burst:H,flare:re,flame:J,update:xt,prewarm:bt,reset:qe,stats:wt,dispose:yt}}const rt=`
varying vec3 vMetroWorldPos;
varying vec3 vMetroWorldNormal;`,pa=`
uniform highp sampler3D uProbeVolume;
uniform vec3 uProbeMin, uProbeMax, uProbeDims;
uniform vec2 uFloorLevels;
uniform vec4 uVaultBox, uVaultShape, uNorthGuard, uSouthGuard, uPortal;
uniform float uProbeScale, uGiEnabled, uGiLoaded, uGiIntensity;
uniform float uBloodMask, uHitFlash, uSurfaceDamp;
${vt}
`,fa=`
#include <lights_fragment_maps>
{
  float strength = uGiEnabled * uGiLoaded * uGiIntensity;
  if (strength > 0.001) {
    vec3 n = inverseTransformDirection(normal, viewMatrix);
    vec3 eye = normalize(cameraPosition - vMetroWorldPos);
    float visibility;
    vec3 irradianceAtPoint = metroSampleProbeIrradiance(vMetroWorldPos, n, visibility);
    float occlusion = mix(0.58, 1.0, visibility);
    // The local view rig obscures part of the hemisphere itself. Preserve
    // resolved glints while suppressing the otherwise very broad sky veil.
    #ifdef METRO_VIEWMODEL
      occlusion *= mix(0.27, 0.49, smoothstep(-0.2, 0.9, n.y));
    #endif
    irradiance += irradianceAtPoint * (occlusion * strength);
    vec3 reflected = reflect(-eye, n);
    vec3 glossy = metroSampleProbeRadiance(vMetroWorldPos, normalize(mix(reflected, n, material.roughness * 0.45)));
    // Encoded probes are an ambient cube, not a sharp reflection map. Broad
    // rough metal retains a little wrap, polished edges use the reflection vector.
    radiance += mix(glossy, irradianceAtPoint, material.roughness * 0.35)
      * strength * occlusion * mix(0.86, 0.32, material.roughness);
  }
}`;function Ta(e,a,{viewmodel:n=!1,dampness:s=.16,blood:t={value:0},flash:m={value:0}}={}){if(!e.isMeshStandardMaterial||e.userData.metroCharacter)return e;const r=e.onBeforeCompile,g=e.customProgramCacheKey();return e.userData.metroCharacter={blood:t,flash:m},e.customProgramCacheKey=()=>g+":metro-character-v2:"+Number(n),e.onBeforeCompile=function(c,l){r.call(this,c,l),Object.assign(c.uniforms,a,{uSurfaceDamp:{value:s},uBloodMask:t,uHitFlash:m}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+rt).replace("#include <project_vertex>",`#include <project_vertex>
        vMetroWorldPos = (vec4(mvPosition.xyz, 1.0) * viewMatrix).xyz + cameraPosition;
        vMetroWorldNormal = inverseTransformDirection(transformedNormal, viewMatrix);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+(n?`#define METRO_VIEWMODEL 1
`:"")+rt+pa).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float droplets = smoothstep(0.15, 0.92, vMetroWorldNormal.y) * uSurfaceDamp;
        roughnessFactor = clamp(roughnessFactor * (1.0 - 0.4 * droplets - 0.25 * uBloodMask), 0.18, 1.0);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.43, 0.06, 0.04), uBloodMask);
        // Hold texture contrast through short contact pulses, especially
        // on dark cloth. The blood mask is not itself a light source.
        float detail = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
        totalEmissiveRadiance += vec3(0.58, 0.13, 0.046)
          * (0.12 + 0.88 * sqrt(clamp(detail, 0.0, 1.0))) * uHitFlash;`).replace("#include <lights_fragment_maps>",fa)},e.needsUpdate=!0,e}const da={"02_zavodskaya":{floorX:6.6,vaultX:3.4,halfZ:26,bottom:-1.15,top:3.25,arched:!0,texelsPerMetre:16,surfaces:["industrial_concrete","hazard_steel"],art:{sign:"sign_zavodskaya",warning:"high_voltage",direction:"pump_room",arcWarning:"substation",leakWarning:"burst_pipe",exit:"airlock_exit"}},"03_parkovaya":{floorX:6,vaultX:9.5,halfZ:25,bottom:-1.12,top:6.7,arched:!1,texelsPerMetre:13,surfaces:["moss_concrete","tarp_canvas"],art:{sign:"sign_parkovaya",warning:"quarantine",direction:"decon",emergency:"triage",rescue:"rescue"}},"04_uzlovaya":{floorX:8,vaultX:11,halfZ:28,bottom:-1.12,top:4.6,arched:!0,crownRise:4.6,texelsPerMetre:13,upper:"bridge",surfaces:["red_granite","tunnel_tubing"],art:{sign:"sign_uzlovaya",direction:"interchange",warning:"escalator",cabin:"signals",exit:"emergency_exit",train:"train_042"}},"05_vostok":{floorX:12,vaultX:12,halfZ:30,bottom:0,top:5.55,arched:!1,texelsPerMetre:13,upper:"catwalk",surfaces:["snow_ice","industrial_concrete"],art:{sign:"sign_vostok",direction:"evacuation",warning:"gate_warning",loco:"evak_04",gate:"gate",west:"bay_west",east:"bay_east",fuel:"diesel"}}};function va(e,a){const s=new Float64Array(257);for(let t=1;t<=256;t++){const m=Math.PI*(t-.5)/256;s[t]=s[t-1]+Math.hypot(e*Math.sin(m),a*Math.cos(m))*Math.PI/256}return{width:s[256],unit(t){const m=ve.clamp(t,0,1)*256,r=Math.min(255,Math.floor(m));return ve.lerp(s[r],s[r+1],m-r)/s[256]}}}function ha(e,a){const{floorX:n,vaultX:s,bottom:t,top:m,texelsPerMetre:r,arched:g}=e,c=[n*2,m-t,m-t,a?.width??s*(g?Math.PI:2)],l=["floor","west","east","ceiling"];e.upper==="bridge"&&(c.push(16),l.push("bridge")),e.upper==="catwalk"&&(c.push(2*2.5+20/r),l.push("catwalk"));let x=10;return l.map((b,M)=>{const u=x+Math.ceil(c[M]*r);if(u>1014)throw new RangeError("GI sheet overflow: "+b);const y=[b,x/1024,u/1024];return x=u+20,y})}function ga(e,a,n){e.updateWorldMatrix(!0,!0);const s=new N,t=[],m=n.crownRise?va(n.vaultX,n.crownRise):null,r=ha(n,m),g=n.halfZ*n.texelsPerMetre/1024;return e.traverse(c=>{if(!c.isMesh||!c.material)return;const{material:l}=c,x=l===a.bridge||l===a.wreck||l===a.catwalk;if(!x&&l!==a.floor&&l!==a.wall&&l!==a.ceiling)return;const b=c.geometry;b.boundingBox||b.computeBoundingBox();const M=b.boundingBox.getCenter(s).applyMatrix4(c.matrixWorld).x<0?1:2,u=x?4:l===a.floor?0:l===a.ceiling?3:M,[y,F,E]=r[u],D=l===a.wreck,w=D?"wreck":y,p=D?6:u+1,P=b.getAttribute("position"),h=new Ye(new Float32Array(P.count*2),2),B={uMin:1,vMin:1,uMax:0,vMax:0};for(let k=0;k<P.count;++k){s.fromBufferAttribute(P,k).applyMatrix4(c.matrixWorld);let S=u===1||u===2?(s.y-n.bottom)/(n.top-n.bottom):u===3&&n.arched?.5+Math.asin(ve.clamp(s.x/n.vaultX,-1,1))/Math.PI:.5+.5*s.x/(u===0||x?n.floorX:n.vaultX);if(u===3&&m&&(S=m.unit(S)),l===a.catwalk){const U=(s.x<0?s.x+12:12-s.x)/(5+20/n.texelsPerMetre);S=s.x<0?U:1-U}if(x&&(S<-1e-4||S>1.0001))throw new RangeError("Out-of-sheet upper deck: "+c.name);const _=ve.lerp(F,E,ve.clamp(S,0,1)),C=.5+(D?-10:l===a.bridge?10:0)/1024+g*ve.clamp(s.z/n.halfZ,-1,1);h.setXY(k,_,C),B.uMin=Math.min(B.uMin,_),B.uMax=Math.max(B.uMax,_),B.vMin=Math.min(B.vMin,C),B.vMax=Math.max(B.vMax,C)}b.setAttribute("uv1",h),c.userData.giChart=p,t.push({id:w,meshName:c.name,chartId:p,rect:B})}),t}function Ca(e,a){const n=da[e];if(!n)throw new RangeError("Unknown local surface library: "+e);const s=e==="03_parkovaya",t=[],m=[],r=[],g=typeof document>"u"?null:new Ze,c=a?.station?.graniteFloor?.map?.anisotropy||4,l=(w,p,P=0)=>{let h;return g?r.push(new Promise((B,k)=>{h=g.load(w,()=>B(),void 0,()=>k(new Error("Missing local map: "+w)))})):h=new Gt,h.name=w,h.colorSpace=p?je:he,P&&(h.wrapS=h.wrapT=Fe,h.repeat.set(1/P,1/P)),h.anisotropy=Math.min(8,c),t.push(h),h},x=(w,p)=>{const P="./surface/"+w,h=l(P+"-r.webp",!1,p);return{map:l(P+".webp",!0,p),normalMap:l(P+"-n.webp",!1,p),roughnessMap:h,metalnessMap:h,aoMap:h,aoMapIntensity:.77,normalScale:new ee(.74,.74),metalness:1,roughness:1}},b=e==="05_vostok",M=e==="04_uzlovaya",u=x(n.surfaces[0],b?4.5:3.6),y=M&&a?.station?.tunnelTubing,F=y?.map?{map:y.map,normalMap:y.normalMap,roughnessMap:y.roughnessMap,metalnessMap:y.metalnessMap,aoMap:y.aoMap,aoMapIntensity:.77,metalness:.76,roughness:1}:x(n.surfaces[1],b?3.6:s?1.55:1.32),E=(w,p,P={})=>{const h=new le({...w,...P});return p==="chart"&&(h.defines.USE_UV1=""),Ue(h,{giMode:p,sharedUniforms:a?.sharedUniforms,ormMap:!0,antiTiling:!0,grimeStrength:.34,puddleWetness:w===u}),m.push(h),h},D={floor:E(u,"chart",b?{color:12568008}:{}),wall:E(b?F:u,"chart"),ceiling:E(b||M?F:u,"chart",{side:oe}),concrete:E(b?F:u,"probe"),detail:E(b?u:F,"probe",s?{side:oe}:{}),stamp:w=>ga(w,D,n),get bytes(){return t.reduce((w,p)=>w+(p.image?.width||0)*(p.image?.height||0)*16/3,0)},dispose(){for(const w of m)w.dispose();for(const w of t)w.dispose();t.length=m.length=0}};M&&(D.pier=D.concrete,D.bridge=E(u,"chart",{color:13415836}),D.wreck=E(F,"chart",{color:11976896})),b&&(D.catwalk=E(F,"chart",{color:11843513}));for(const[w,p]of Object.entries(n.art)){const P=l("./art/"+e+"/"+p+".webp",!0),h=new le({map:P,roughness:.68,metalness:.08,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,emissiveMap:P,emissive:16777215,emissiveIntensity:w==="sign"?.16:.065});We(h,a?.sharedUniforms,.82),m.push(h),D[w]=h}return D.ready=Promise.all(r),D}export{Sa as Q,Ta as a,Zt as b,Pa as c,Ca as d,We as e,Ue as f,ya as g,Ma as h,Da as i,wa as l};
