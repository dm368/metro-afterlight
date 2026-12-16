import{T as qe,D as Ge,R as ft,U as Ze,N as xe,L as ve,C as de,a as mt,b as Ae,V as N,c as ue,d as J,e as zt,M as ce,f as Be,S as Ke,g as Fe,h as At,i as se,F as Ft,j as pt,O as dt,k as pe,l as ze,m as vt,P as Ue,B as Wt,n as je,A as ht,o as Rt,p as It,q as Gt,r as Ut,s as Je,W as Nt,H as Vt,t as ge,G as Ot,u as Ht,v as Xt,I as Yt,w as gt,x as Zt,y as jt,Q as et,E as qt,z as Kt}from"./engine-S-oJPog5.js";import{e as $t}from"./assetManager-U1BIF75k.js";async function tt(e,a){const o=await fetch(e,{signal:a});if(!o.ok)throw new Error(`Failed to fetch GI asset ${e}: HTTP ${o.status}`);const n=new Uint8Array(await o.arrayBuffer());if(!(n.byteLength>=2&&n[0]===31&&n[1]===139))return n;if(typeof DecompressionStream>"u")throw new Error('Browser does not support DecompressionStream("gzip")');const l=new DecompressionStream("gzip"),s=new Blob([n]).stream().pipeThrough(l),v=await new Response(s).arrayBuffer();return a?.throwIfAborted(),new Uint8Array(v)}function at(e,a){return new Promise((o,n)=>{e.load(a,t=>{t.flipY=!1,t.colorSpace=xe,t.minFilter=ve,t.magFilter=ve,t.generateMipmaps=!1,t.wrapS=de,t.wrapT=de,t.needsUpdate=!0,o(t)},void 0,t=>n(new Error(`Failed to load GI texture ${a}: ${t?.message||t}`)))})}function Qt(e,a,o=document.baseURI){const n=/^(?:\.\/)?light\//.test(e)?o:new URL(a,o);return new URL(e,n).href}async function Ea(e="./light/charts.json",{signal:a}={}){const o=await fetch(e,{signal:a});if(!o.ok)throw new Error(`Failed to load GI manifest ${e}: HTTP ${o.status}`);const n=await o.json(),t=new qe,l=n.files||{},s=k=>Qt(k,e),{atlasWidth:v,atlasHeight:c,probeVolume:i}=n;if(!i||![v,c,...i.dims??[]].every(k=>Number.isInteger(k)&&k>0)||i.dims?.length!==3||![i.min,i.max].every(k=>k?.length===3&&k.every(Number.isFinite))||i.max.some((k,T)=>k<=i.min[T]))throw new Error("Invalid GI atlas or probe volume bounds");const[x,b,M]=i.dims,[u,w,A]=i.texDims??[x*6,b,M];if(u!==x*6||w!==b||A!==M)throw new Error("Invalid dimensions for the six-axis GI probe volume");const F=await Promise.allSettled([at(t,s(l.irradiance||"irradiance.webp")),at(t,s(l.specular||"specular.webp")),tt(s(l.contactAo||"contact.bin.gz"),a),tt(s(l.probeVolume||"volume.bin.gz"),a)]),[P,S,f,D]=F.map(k=>k.value);try{a?.throwIfAborted();const k=F.find(T=>T.status==="rejected");if(k)throw k.reason;for(const T of[P,S])if(T.image.width!==v||T.image.height!==c)throw new Error("GI lightmap dimensions do not match the manifest");if(f.byteLength!==v*c)throw new Error("GI contact AO atlas size mismatch");if(D.byteLength!==u*w*A*4)throw new Error("GI probe volume size mismatch")}catch(k){throw P?.dispose(),S?.dispose(),k}const h=new Ge(f,v,c,ft,Ze);h.flipY=!1,h.colorSpace=xe,h.minFilter=ve,h.magFilter=ve,h.generateMipmaps=!1,h.wrapS=de,h.wrapT=de,h.unpackAlignment=1,h.needsUpdate=!0;const _=new mt(D,u,w,A);_.format=Ae,_.type=Ze,_.colorSpace=xe,_.minFilter=ve,_.magFilter=ve,_.generateMipmaps=!1,_.wrapS=de,_.wrapT=de,_.wrapR=de,_.unpackAlignment=1,_.needsUpdate=!0;const C=v*c*4+v*c*4+v*c*1+u*w*A*4;let y=!1;return{manifest:n,irradianceMap:P,specularMap:S,contactAoMap:h,probeVolume:_,irradianceScale:n.irradianceScale??4,specularScale:n.specularScale??4,probeScale:i.scale??4,probeMin:new N(...i.min),probeMax:new N(...i.max),probeDims:new N(...i.dims),vramBytes:C,vramMB:C/(1024*1024),dispose(){y||(y=!0,P.dispose(),S.dispose(),h.dispose(),_.dispose())}}}const Me=8;let _e=null,ke=null,ye=null;function xt(){return _e||(_e=new Ge(new Uint8Array([0,0,0,255]),1,1,Ae),_e.colorSpace=xe,_e.needsUpdate=!0,ke=new Ge(new Uint8Array([255]),1,1,ft),ke.colorSpace=xe,ke.unpackAlignment=1,ke.needsUpdate=!0,ye=new mt(new Uint8Array([0,0,0,255]),1,1,1),ye.format=Ae,ye.type=Ze,ye.colorSpace=xe,ye.unpackAlignment=1,ye.needsUpdate=!0),{black2D:_e,whiteAo2D:ke,black3D:ye}}function bt(e=[]){const a=xt(),o={uPuddleZones:{value:Array.from({length:Me},()=>new ue(0,0,1,1))},uPuddleCount:{value:0},uPuddleOutline:{value:Array.from({length:Me*8},()=>new ue(1,1,1,1))},uFloorLevels:{value:new J},uVaultBox:{value:new ue},uVaultShape:{value:new ue},uSideVaultDeck:{value:!1},uNorthGuard:{value:new ue},uSouthGuard:{value:new ue},uPortal:{value:new ue},uDampness:{value:new N},uContactProfile:{value:new N},uRunoffCenter:{value:new J},uBreachRunoff:{value:!1},uCabCenter:{value:new N},uCabReturn:{value:new N},uGiEnabled:{value:1},uGiLoaded:{value:0},uGiIntensity:{value:1.12},uIrradianceMap:{value:a.black2D},uSpecularMap:{value:a.black2D},uContactAoMap:{value:a.whiteAo2D},uProbeVolume:{value:a.black3D},uIrradianceScale:{value:1},uSpecularScale:{value:1},uProbeScale:{value:1},uProbeMin:{value:new N},uProbeMax:{value:new N(1,1,1)},uProbeDims:{value:new N(1,1,1)}};return wt(o,null),yt(o,e),o}function wt(e,a){const{platformY:o=0,trackBedY:n=o,vault:t,breach:l,dampness:s,contactAO:v}=a??{};if(e.uFloorLevels.value.set(o,n),e.uSideVaultDeck.value=!!t?.sideDeck,t){e.uVaultBox.value.set(t.halfLength,t.halfWidth,t.wallX,t.columnRowX),e.uVaultShape.value.set(t.springY,t.centralApexY-t.springY,t.sideApexY-t.springY,t.tunnelMaxY);const{north:c,south:i}=t;e.uNorthGuard.value.set(c.minZ,c.halfWidth,c.maxY,0),e.uSouthGuard.value.set(i.maxZ,i.halfWidth,i.maxY,i.recessHalfWidth)}else e.uVaultBox.value.set(0,0,0,0),e.uVaultShape.value.set(0,0,0,0),e.uNorthGuard.value.set(0,0,0,0),e.uSouthGuard.value.set(0,0,0,0);if(l){const{centerX:c,centerZ:i,widthX:x,lengthZ:b}=l;e.uPortal.value.set(c-x/2,c+x/2,i-b/2,i+b/2)}else e.uPortal.value.set(0,0,0,0);e.uBreachRunoff.value=!!(a?.breachRunoff&&l),e.uRunoffCenter.value.fromArray(a?.runoffCenter??[l?.centerX??0,l?.centerZ??0]),e.uDampness.value.set(s?.platformHeight??.55,s?.trackHeight??.45,s?.strength??0),e.uContactProfile.value.set(v?.range??.42,v?.floor??.58,v?.underside??.62),e.uCabCenter.value.fromArray(a?.cabReturn?.center??[0,0,0]),e.uCabReturn.value.fromArray(a?.cabReturn?.radiance??[0,0,0])}function Jt(e,a){if(e){if(!a){const o=xt();e.uGiLoaded.value=0,e.uIrradianceMap.value=o.black2D,e.uSpecularMap.value=o.black2D,e.uContactAoMap.value=o.whiteAo2D,e.uProbeVolume.value=o.black3D,e.uProbeMin.value.set(0,0,0),e.uProbeMax.value.set(1,1,1),e.uProbeDims.value.set(1,1,1),e.uIrradianceScale.value=e.uSpecularScale.value=e.uProbeScale.value=1;return}e.uIrradianceMap.value=a.irradianceMap,e.uSpecularMap.value=a.specularMap,e.uContactAoMap.value=a.contactAoMap,e.uProbeVolume.value=a.probeVolume,e.uIrradianceScale.value=a.irradianceScale,e.uSpecularScale.value=a.specularScale,e.uProbeScale.value=a.probeScale,e.uProbeMin.value.copy(a.probeMin),e.uProbeMax.value.copy(a.probeMax),e.uProbeDims.value.copy(a.probeDims),e.uGiLoaded.value=1}}function yt(e,a=[]){if(!e?.uPuddleZones?.value)return;const o=e.uPuddleZones.value,n=Array.isArray(a)?a:[],t=Math.min(Me,n.length);for(let l=0;l<t;l++){const s=n[l],v=Number.isFinite(s?.centerX)?s.centerX:0,c=Number.isFinite(s?.centerZ)?s.centerZ:0,i=Math.max(.05,Number.isFinite(s?.radiusX)?s.radiusX:1),x=Math.max(.05,Number.isFinite(s?.radiusZ)?s.radiusZ:1);o[l].set(v,c,i,x);for(let b=0;b<32;b++){const M=s.outline?.[b];e.uPuddleOutline.value[l*8+(b>>2)].setComponent(b&3,Number.isFinite(M)?M:1)}}for(let l=t;l<Me;l++)o[l].set(0,0,1,1);e.uPuddleCount.value=t}function Ne(e,a={}){const{ormMap:o=!0,antiTiling:n=!0,dampness:t=!0,puddleWetness:l=!0,trainLivery:s=!1,giMode:v="probe",giStrength:c=1,uvScale:i=1,grimeStrength:x=.3,sharedUniforms:b=bt()}=a,M=v==="chart"?"C":v==="probe"?"P":"N";return e.customProgramCacheKey=()=>`metro_pbr_gi_v2_${o?1:0}${n?1:0}${t?1:0}${l?1:0}${s?1:0}_${M}_${Number(i).toFixed(2)}`,e.userData.metroShaderOptions={ormMap:o,antiTiling:n,dampness:t,puddleWetness:l,trainLivery:s,giMode:v,giStrength:c,uvScale:i,grimeStrength:x},e.onBeforeCompile=u=>{Object.assign(u.uniforms,b),u.uniforms.uGiStrength={value:c},u.uniforms.uUvScale={value:i},u.uniforms.uGrimeStrength={value:x},u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
uniform vec4 uPuddleZones[ ${Me} ];
uniform vec4 uPuddleOutline[ ${Me*8} ];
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

${St}`),s&&(u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`vec4 metroTrainTex = vec4( 1.0 );
#ifdef USE_MAP
  metroTrainTex = texture2D( map, vMapUv );
#endif`));const w=["#include <color_fragment>","float metroMacroNoise = 0.5;","float metroDampMask = 0.0;","float metroWetMask = 0.0;","float metroContactAo = 1.0;"];s&&w.push(`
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
#endif`),o&&w.push(`
#ifdef USE_AOMAP
  float metroCrevice = texture2D( aoMap, vAoMapUv ).b;
  diffuseColor.rgb *= mix( 1.0, metroCrevice, uGrimeStrength );
#endif`),n&&w.push(`
metroMacroNoise = metroFbm3D( vMetroWorldPos * ( 0.32 * uUvScale ) );
float metroStreak = metroNoise2D( vec2( ( vMetroWorldPos.x + vMetroWorldPos.z * 0.83 ) * 3.5, vMetroWorldPos.y * 0.62 ) );
float metroDirection = 1.0 - smoothstep( 0.28, 0.84, abs( vMetroWorldNormal.y ) );
float metroDrainStain = metroDirection * smoothstep( 0.52, 0.86, metroStreak ) * (1.0 - smoothstep( 0.38, 0.76, metroMacroNoise ));
diffuseColor.rgb *= mix( 0.64, 1.13, smoothstep( 0.08, 0.92, metroMacroNoise ) ) * ( 1.0 - 0.21 * metroDrainStain );`),t&&w.push(`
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
}`),l&&w.push(`
if ( uPuddleCount > 0 && abs( vMetroWorldPos.y - uFloorLevels.x ) < 0.22 && vMetroWorldNormal.y > 0.35 ) {
  float metroEdgeNoise = ( metroFbm2D( vMetroWorldPos.xz * 4.1 + vec2( 5.1, -3.4 ) ) - 0.5 ) * 0.26;
  for ( int i = 0; i < ${Me}; i ++ ) {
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
}`),u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",w.join(`
`));const A=["float roughnessFactor = roughness;"];o?A.push(`
#ifdef USE_ROUGHNESSMAP
  vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
  roughnessFactor *= texelRoughness.r;
#endif`):A.push(`
#ifdef USE_ROUGHNESSMAP
  vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
  roughnessFactor *= texelRoughness.g;
#endif`),n&&A.push("roughnessFactor = clamp( roughnessFactor + ( metroMacroNoise - 0.5 ) * 0.24, 0.04, 1.0 );"),t&&A.push("roughnessFactor *= mix( 1.0, 0.55, metroDampMask );"),l&&A.push("roughnessFactor = min( roughnessFactor, mix(roughnessFactor, 0.39, metroWetMask) );"),u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",A.join(`
`)),o&&(u.fragmentShader=u.fragmentShader.replace("#include <metalnessmap_fragment>",`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
  vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
  metalnessFactor *= texelMetalness.g;
#endif`)),v==="chart"?u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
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
}`):v==="probe"&&(u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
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
}`));const F=o?"b":"r";u.fragmentShader=u.fragmentShader.replace("#include <aomap_fragment>",`{
  float ambientOcclusion = 1.0;
  #ifdef USE_AOMAP
    ambientOcclusion *= ( texture2D( aoMap, vAoMapUv ).${F} - 1.0 ) * aoMapIntensity + 1.0;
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
}`)},e.needsUpdate=!0,e}function We(e,a,o=1){return Ne(e,{ormMap:!1,antiTiling:!1,dampness:!1,puddleWetness:!1,trainLivery:!1,giMode:"probe",giStrength:o,sharedUniforms:a})}const St=`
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
`,ea={"./surface/granite_floor.webp":[1024,1024],"./surface/granite_floor-n.webp":[1024,1024],"./surface/granite_floor-r.webp":[1024,1024],"./surface/weathered_wood.webp":[512,512],"./surface/weathered_wood-n.webp":[512,512],"./surface/weathered_wood-r.webp":[512,512],"./surface/safety_strip.webp":[512,512],"./surface/safety_strip-n.webp":[512,512],"./surface/safety_strip-r.webp":[512,512],"./surface/marble_column.webp":[1024,1024],"./surface/marble_column-n.webp":[1024,1024],"./surface/marble_column-r.webp":[1024,1024],"./surface/vault_plaster.webp":[1024,1024],"./surface/vault_plaster-n.webp":[1024,1024],"./surface/vault_plaster-r.webp":[1024,1024],"./surface/wall_tile.webp":[1024,1024],"./surface/wall_tile-n.webp":[1024,1024],"./surface/wall_tile-r.webp":[1024,1024],"./surface/tunnel_tubing.webp":[512,512],"./surface/tunnel_tubing-n.webp":[512,512],"./surface/tunnel_tubing-r.webp":[512,512],"./surface/train_paint.webp":[1024,1024],"./surface/train_paint-n.webp":[1024,1024],"./surface/train_paint-r.webp":[1024,1024],"./surface/rusted_metal.webp":[512,512],"./surface/rusted_metal-n.webp":[512,512],"./surface/rusted_metal-r.webp":[512,512],"./surface/concrete_ballast.webp":[512,512],"./surface/concrete_ballast-n.webp":[512,512],"./surface/concrete_ballast-r.webp":[512,512],"./surface/broken_glass.webp":[512,512],"./surface/broken_glass-n.webp":[512,512],"./surface/broken_glass-r.webp":[512,512],"./art/sign_zarechnaya.webp":[1024,256],"./art/lightbox_exit.webp":[1024,256],"./art/lightbox_no_entry.webp":[1024,256],"./art/metro_map.webp":[1024,1024],"./art/stencil_blast_door.webp":[1024,512],"./art/stencil_warning.webp":[512,512],"./art/graffiti_train.webp":[1024,512],"./art/leak_streaks.webp":[512,1024]};function ta(e){const n=new Uint8Array(65536);for(let l=0;l<64;l++)for(let s=0;s<256;s++){const v=(l*256+s)*4,i=(s+Math.floor(l*.72))%32<16,x=(Math.imul(s*73856093^l*19349663,668265261)>>>24)/255-.5,b=l<7||l>=57?.72:1,M=Math.max(24,Math.min(200,Math.round((i?30:162)*b+x*16))),u=Math.max(24,Math.min(200,Math.round((i?31:124)*b+x*14))),w=Math.max(24,Math.min(200,Math.round((i?33:42)*b+x*10)));n[v]=M,n[v+1]=u,n[v+2]=w,n[v+3]=255}const t=new Ge(n,256,64,Ae);return t.colorSpace=Ke,t.wrapS=Fe,t.wrapT=Fe,t.generateMipmaps=!0,t.minFilter=At,t.magFilter=ve,t.anisotropy=e,t.channel=0,t.needsUpdate=!0,t.userData.vramDims=[256,64],t}function La(e,a={}){const o=e?.capabilities?.getMaxAnisotropy?.()||4,n=Math.min(8,o),t=a.sharedUniforms||bt(a.puddleZones||[]);let l;const s=new Promise(p=>{l=p});let v=0,c=0;const i=typeof a.onProgress=="function"?a.onProgress:null;let x=!1;const b=()=>{x||(x=!0,l({loaded:c,total:v}))},M=new zt(()=>b(),(p,R,O)=>{c=R,v=Math.max(v,O),i?.(R,O)},()=>{}),u=new qe(M),w=new Map,A=new Set,F=p=>(A.add(p),p),P=(p,{srgb:R=!0,repeat:O=!0}={})=>{if(w.has(p))return w.get(p);const $=ea[p]||[512,512],ae=u.load(p,oe=>{oe.image?.width&&oe.image?.height&&(oe.userData.vramDims=[oe.image.width,oe.image.height])});return ae.colorSpace=R?Ke:xe,ae.wrapS=O?Fe:de,ae.wrapT=O?Fe:de,ae.anisotropy=n,ae.channel=0,ae.userData.vramDims=$,w.set(p,ae),ae},S=p=>({map:P(`./surface/${p}.webp`,{srgb:!0,repeat:!0}),normalMap:P(`./surface/${p}-n.webp`,{srgb:!1,repeat:!0}),ormMap:P(`./surface/${p}-r.webp`,{srgb:!1,repeat:!0})}),f={graniteFloor:S("granite_floor"),safetyStrip:S("safety_strip"),marbleColumn:S("marble_column"),vaultPlaster:S("vault_plaster"),wallTile:S("wall_tile"),tunnelTubing:S("tunnel_tubing"),trainPaint:S("train_paint"),rustedMetal:S("rusted_metal"),concreteBallast:S("concrete_ballast"),brokenGlass:S("broken_glass"),weatheredWood:S("weathered_wood")},D=(p,R,O=R)=>{for(const $ of Object.values(p))$.repeat.set(1/R,1/O)};D(f.graniteFloor,3),D(f.wallTile,2.4),D(f.marbleColumn,1.65,1.84),D(f.vaultPlaster,3.8,4.3),D(f.trainPaint,2.4,2);const h={signZarechnaya:P("./art/sign_zarechnaya.webp",{srgb:!0,repeat:!1}),lightboxExit:P("./art/lightbox_exit.webp",{srgb:!0,repeat:!1}),lightboxNoEntry:P("./art/lightbox_no_entry.webp",{srgb:!0,repeat:!1}),metroMap:P("./art/metro_map.webp",{srgb:!0,repeat:!1}),stencilBlastDoor:P("./art/stencil_blast_door.webp",{srgb:!0,repeat:!1}),stencilWarning:P("./art/stencil_warning.webp",{srgb:!0,repeat:!1}),graffitiTrain:P("./art/graffiti_train.webp",{srgb:!0,repeat:!1}),leakStreaks:P("./art/leak_streaks.webp",{srgb:!0,repeat:!1})},_=ta(n);w.set("__procedural_hazard_stripe__",_);const C=(p,R={},O={})=>{const $=new ce({map:p.map,normalMap:p.normalMap,roughnessMap:p.ormMap,metalnessMap:p.ormMap,aoMap:p.ormMap,aoMapIntensity:.78,roughness:1,metalness:1,...O});return Ne($,{ormMap:!0,antiTiling:!0,dampness:!0,puddleWetness:!0,giMode:"probe",sharedUniforms:t,...R}),F($)},y=(p,R={},O={})=>{const $=new ce({normalMap:p.normalMap,roughnessMap:p.ormMap,metalnessMap:p.ormMap,aoMap:p.ormMap,aoMapIntensity:.75,roughness:1,metalness:1,...R});return Ne($,{ormMap:!0,antiTiling:!1,dampness:!1,puddleWetness:!1,giMode:"probe",sharedUniforms:t,...O}),F($)},k=(p,R={})=>{const O=new ce({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,alphaTest:.02,roughness:.76,metalness:.04,...R});return We(O,t,.92),F(O)},T=(p={},R=1)=>{const O=new ce(p);return We(O,t,R),F(O)},B={graniteFloor:C(f.graniteFloor,{grimeStrength:.49,giMode:"chart"}),safetyStrip:C(f.safetyStrip,{grimeStrength:.34,giMode:"chart"}),platformEdgeWall:C(f.concreteBallast,{grimeStrength:.36,giMode:"chart"},{color:10133670}),trackBed:C(f.concreteBallast,{grimeStrength:.38,giMode:"chart"}),marbleColumn:C(f.marbleColumn,{grimeStrength:.43,giMode:"probe"},{roughness:1.18,normalScale:new J(.68,.68)}),granitePlinth:C(f.graniteFloor,{grimeStrength:.34,giMode:"probe"},{color:10264741}),bronzeTrim:y(f.rustedMetal,{color:8809544,roughness:.86,metalness:1},{antiTiling:!0,grimeStrength:.25}),vaultPlaster:C(f.vaultPlaster,{grimeStrength:.47,giMode:"chart"},{shadowSide:se,normalScale:new J(.74,.74)}),vaultRib:C(f.vaultPlaster,{grimeStrength:.34,giMode:"probe"},{color:14210252}),outerTiledWall:C(f.wallTile,{grimeStrength:.46,giMode:"chart"}),outerTiledWallProbe:C(f.wallTile,{grimeStrength:.46,giMode:"probe"}),breachConcrete:C(f.concreteBallast,{grimeStrength:.36,giMode:"probe"},{color:12762290}),rustedIron:C(f.rustedMetal,{grimeStrength:.34,giMode:"probe"}),steelRail:y(f.rustedMetal,{color:7764610,roughness:.6,metalness:1},{antiTiling:!0,grimeStrength:.22}),sleeperWood:y(f.concreteBallast,{color:6048314,roughness:1,metalness:.08},{antiTiling:!0,dampness:!0,grimeStrength:.3}),thirdRailWood:y(f.concreteBallast,{color:8020550,roughness:1,metalness:.08},{antiTiling:!0,grimeStrength:.28}),tunnelTubing:C(f.tunnelTubing,{grimeStrength:.3,giMode:"probe",giStrength:1.15},{shadowSide:se,metalness:.76}),blastDoorSteel:C(f.rustedMetal,{grimeStrength:.3,giMode:"probe"},{color:13687522,roughness:.86}),rubberGasket:T({color:2237479,roughness:.92,metalness:.02}),hazardStripe:y(f.rustedMetal,{map:_,roughness:.92,metalness:.22},{antiTiling:!0,grimeStrength:.25}),vestibuleWall:C(f.vaultPlaster,{grimeStrength:.32,giMode:"probe"},{color:13028047}),vineOrganic:T({color:3095334,roughness:.9,metalness:0,side:se}),redLampGlow:F(new ce({color:5574924,emissive:14231068,emissiveIntensity:1.55,roughness:.3})),sconceGlow:F(new ce({color:9069627,emissive:16749117,emissiveIntensity:2.2,roughness:.25})),blastDoorStencil:k(h.stencilBlastDoor,{roughness:.78,metalness:.02})},G=(p=1,R=1)=>C(f.trainPaint,{antiTiling:!0,dampness:!1,puddleWetness:!1,trainLivery:!0,grimeStrength:.43},{vertexColors:!0,roughness:p,metalness:R}),V=T({vertexColors:!0,roughness:.85,metalness:.12,side:se},.58),H=V.onBeforeCompile,X=V.customProgramCacheKey;V.customProgramCacheKey=()=>X.call(V)+"_cab_soft_return",V.onBeforeCompile=function(p,R){H.call(this,p,R),p.fragmentShader=`uniform vec3 uCabCenter;
uniform vec3 uCabReturn;
`+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      // A low bounced return on actual recessed cabin surfaces, never on the pane.
      // Vary apparent depth by the position and facing of the material being shaded.
      vec3 cabDelta = (vMetroWorldPos - uCabCenter) / vec3(0.92, 0.91, 1.88);
      float cabReturn = 1.0 - smoothstep(0.12, 1.90, dot(cabDelta,cabDelta));
      float cabFacing = 0.33 + 0.67 * max(0.0, dot(normalize(vMetroWorldNormal), vec3(0.88, 0.30, -0.22)));
      totalEmissiveRadiance += diffuseColor.rgb * uCabReturn * cabReturn * cabFacing;
    `)};const q={leftUndercarriage:y(f.rustedMetal,{vertexColors:!0,roughness:1,metalness:.85},{antiTiling:!0}),leftLower:G(1,1),leftUpper:G(1,1),leftTrim:y(f.rustedMetal,{vertexColors:!0,roughness:.73,metalness:.89,normalScale:new J(.34,.34)}),leftInterior:V,leftGlass:y(f.brokenGlass,{map:f.brokenGlass.map,vertexColors:!0,roughness:1,metalness:1,transparent:!0,opacity:.78,side:se}),leftCabGlass:y(f.brokenGlass,{map:f.brokenGlass.map,emissiveMap:f.brokenGlass.map,emissive:7506578,emissiveIntensity:.16,vertexColors:!0,roughness:.86,metalness:.48,normalScale:new J(.38,.38),transparent:!0,opacity:.54,depthWrite:!1,side:Ft}),rightUndercarriage:y(f.rustedMetal,{vertexColors:!0,roughness:1,metalness:.8},{antiTiling:!0}),rightLower:G(1,1),rightUpper:G(1,1),rightTrim:y(f.rustedMetal,{vertexColors:!0,roughness:.73,metalness:.89,normalScale:new J(.34,.34)}),rightInterior:T({vertexColors:!0,roughness:.9,metalness:.08,side:se},.68),rightGlass:y(f.brokenGlass,{map:f.brokenGlass.map,vertexColors:!0,roughness:1,metalness:1,transparent:!0,opacity:.82,side:se}),instMetalMat:y(f.rustedMetal,{roughness:1,metalness:.9}),instRubberMat:T({roughness:.88,metalness:.08}),instChromeMat:T({roughness:.28,metalness:.82}),trainGraffiti:k(h.graffitiTrain,{roughness:.82,metalness:.02}),warningStencil:k(h.stencilWarning,{roughness:.74,metalness:.06})},ee={castIron:y(f.rustedMetal,{color:3883078,roughness:1,metalness:1}),weatheredWood:C(f.weatheredWood,{grimeStrength:.46,giMode:"probe",puddleWetness:!1},{normalScale:new J(.58,.84)}),cabinetSteel:y(f.rustedMetal,{color:4937810,roughness:.92,metalness:.85}),copperWire:T({color:8013868,roughness:.48,metalness:.55}),galvanizedDuct:y(f.rustedMetal,{color:8028806,roughness:.72,metalness:1}),rubblePlaster:y(f.vaultPlaster,{map:f.vaultPlaster.map,color:11841188,roughness:1,metalness:1}),rebarRust:y(f.rustedMetal,{map:f.rustedMetal.map,roughness:1,metalness:1}),backpackFabric:T({color:4738362,roughness:.9,metalness:.02}),coneOrange:T({color:10241309,roughness:.6,metalness:.04}),coneStripe:T({color:10198425,roughness:.46,metalness:.08}),exitSignFace:T({map:h.lightboxExit,emissiveMap:h.lightboxExit,emissive:new Be(16760181),emissiveIntensity:.82,roughness:.3,metalness:.05},.5),noEntrySignFace:T({map:h.lightboxNoEntry,emissiveMap:h.lightboxNoEntry,emissive:new Be(8938562),emissiveIntensity:.28,roughness:.42,metalness:.05},.7),enamelSignFace:T({map:h.signZarechnaya,roughness:.32,metalness:.18}),metroMapFace:T({map:h.metroMap,roughness:.58,metalness:.02}),crackedGlass:y(f.brokenGlass,{map:f.brokenGlass.map,color:12767188,roughness:1,metalness:1,transparent:!0,opacity:.62,side:se}),barricadeHazard:y(f.rustedMetal,{map:_,roughness:.92,metalness:.12}),warningStencil:k(h.stencilWarning,{roughness:.74,metalness:.06}),trainGraffiti:k(h.graffitiTrain,{roughness:.82,metalness:.02}),leakStreaks:k(h.leakStreaks,{roughness:.42,metalness:.02,alphaTest:.01})},Q={concrete_chunks:y(f.concreteBallast,{color:16777215,roughness:1,metalness:.06}),wall_tiles:y(f.wallTile,{color:16777215,roughness:1,metalness:.12}),glass_shards:y(f.brokenGlass,{map:f.brokenGlass.map,color:16777215,roughness:1,metalness:1,transparent:!0,opacity:.78}),paper_leaves:T({color:16777215,roughness:.88,metalness:0,side:se}),bolts_gravel:y(f.rustedMetal,{color:16777215,roughness:1,metalness:.55})};let te=0;const Y=()=>{let p=te;for(const R of w.values())p+=$t(R);return p},fe=()=>Y()/(1024*1024),g=()=>te/(1024*1024),W=p=>{yt(t,p)},he=p=>{wt(t,p),p||W([])},De=p=>{t.uGiEnabled.value=p?1:0},le=p=>{Jt(t,p),te=p?.vramBytes||0},be=()=>{for(const p of A)p.dispose()},K=()=>{le(null),he(null),be(),A.clear();for(const p of w.values())p.dispose();w.clear(),z.clear()},we=()=>{let p=0,R=0;for(const[O,$]of w.entries())O.startsWith("__")||(p++,$.image&&($.image.naturalWidth>0||$.image.width>0)&&R++);return{uploaded:R,total:p}},z=new Set(w.values());return{ownsMaterial:p=>A.has(p),releasePrograms:be,ownsTexture:p=>z.has(p),setStationProfile:he,station:B,trains:q,props:ee,debris:Q,sharedUniforms:t,ready:s,setPuddleZones:W,setGiEnabled:De,setBakedGI:le,getTextureVramBytes:Y,getTextureVramMB:fe,getGiVramMB:g,getTextureLoadStats:we,dispose:K}}function aa(e){let a=e>>>0;return function(){a|=0,a=a+1831565813|0;let n=Math.imul(a^a>>>15,1|a);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}const Mt={centerX:0,centerZ:0,widthX:0,lengthZ:0,ceilingY:0,shaftTopY:0};function ra(e,a,o,n){const t=a??Mt,{count:l,seed:s,min:v,max:c,beamFraction:i=0,sunTint:x,skyTint:b}=n,M=aa(s),u=new Float32Array(l*3),w=new Float32Array(l*4),A=e.x/Math.max(.1,e.y),F=e.z/Math.max(.1,e.y);for(let y=0;y<l;y++){const k=a&&y<Math.floor(l*i);let T,B,G;if(k){B=o+.16+M()*Math.max(0,t.shaftTopY-o-2.6);const V=t.ceilingY-B,H=t.widthX*.62+.55,X=t.lengthZ*.62+.65;T=t.centerX-V*A+(M()*2-1)*H,G=t.centerZ-V*F+(M()*2-1)*X}else T=v[0]+M()*(c[0]-v[0]),B=v[1]+M()*(c[1]-v[1]),G=v[2]+M()*(c[2]-v[2]);u[y*3]=T,u[y*3+1]=B,u[y*3+2]=G,w[y*4]=M()*Math.PI*2,w[y*4+1]=.55+M()*.9,w[y*4+2]=.38+Math.pow(M(),2.45)*1.27,w[y*4+3]=.3+Math.pow(M(),2.1)*.78}const P=new Wt;P.setAttribute("position",new je(u,3)),P.setAttribute("aSeed",new je(w,4));const S=t.centerX-t.widthX*.5,f=t.centerX+t.widthX*.5,D=t.centerZ-t.lengthZ*.5,h=t.centerZ+t.lengthZ*.5,_=new pe({transparent:!0,depthWrite:!1,depthTest:!0,blending:ht,toneMapped:!1,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uEnabled:{value:1},uDaylight:{value:a?1:0},uFloorY:{value:o},uSunTint:{value:new N(...x??[1,1,1])},uSkyTint:{value:new N(...b??[1,1,1])},uSunDir:{value:e.clone()},uBreachBounds:{value:new ue(S,f,D,h)},uCeilingY:{value:t.ceilingY},uShaftTopY:{value:t.shaftTopY},uFlashlightOn:{value:0},uFlashlightPos:{value:new N},uFlashlightDir:{value:new N(0,0,-1)}},vertexShader:`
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
    `}),C=new Rt(P,_);return C.name="BreachDustMotes",C.frustumCulled=!1,C.renderOrder=15,{points:C,material:_,geometry:P}}function rt(e,a,o={}){let t=o.enabled!==void 0?!!o.enabled:!0,l=!1;const{profile:s={}}=o,{portal:v,particles:c,columns:i,floorY:x=0}=s,b=new N(...s.sunDirection??[0,1,0]).normalize(),M=v??Mt,u=c?.count>0?ra(b,v,x,c):null;u&&(u.points.visible=t,a.add(u.points));const w=new pt,A=new dt(-1,1,1,-1,0,1),F=M.centerX-M.widthX*.5,P=M.centerX+M.widthX*.5,S=M.centerZ-M.lengthZ*.5,f=M.centerZ+M.lengthZ*.5,D=new pe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tColor:{value:null},tDepth:{value:null},uResolution:{value:new J(1,1)},uTime:{value:0},uShaftsEnabled:{value:t&&v?1:0},uFloorY:{value:x},uColumns:{value:new N(i?.rowX??0,i?.spacing??0,i?.topY??0)},uLattice:{value:!!s.lattice},uBeamColor:{value:new N(...s.beamColor??[1,1,1])},uSkyColor:{value:new N(...s.skyColor??[1,1,1])},uIntensity:{value:s.intensity??.066},uCameraPos:{value:new N},uCameraForward:{value:new N(0,0,-1)},uInvProjection:{value:new ze},uCameraWorldMatrix:{value:new ze},uCameraNear:{value:.08},uCameraFar:{value:120},uSunDir:{value:b.clone()},uBreachBounds:{value:new ue(F,P,S,f)},uCeilingY:{value:M.ceilingY},uShaftTopY:{value:M.shaftTopY}},vertexShader:`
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
    `}),h=new vt(new Ue(2,2),D);h.frustumCulled=!1,w.add(h);const _=new N,C=new N,y=new N;function k(X,q,ee=1){u&&(u.material.uniforms.uPixelRatio.value=Math.max(.65,ee)),D.uniforms.uResolution.value.set(Math.max(1,Math.floor(X)),Math.max(1,Math.floor(q)))}function T(X,q,ee=!1){D.uniforms.uTime.value=X,u&&(u.material.uniforms.uTime.value=X,u.material.uniforms.uFlashlightOn.value=ee?1:0,ee&&q&&(q.getWorldPosition(C),q.getWorldDirection(y),u.material.uniforms.uFlashlightPos.value.copy(C),u.material.uniforms.uFlashlightDir.value.copy(y)))}function B(X,q,ee,Q,te,Y){D.uniforms.tColor.value=X,D.uniforms.tDepth.value=q,D.uniforms.uResolution.value.set(ee,Q),te.updateMatrixWorld(),te.getWorldPosition(D.uniforms.uCameraPos.value),te.getWorldDirection(_),D.uniforms.uCameraForward.value.copy(_),D.uniforms.uInvProjection.value.copy(te.projectionMatrixInverse),D.uniforms.uCameraWorldMatrix.value.copy(te.matrixWorld),D.uniforms.uCameraNear.value=te.near,D.uniforms.uCameraFar.value=te.far,e.setRenderTarget(Y||null),e.render(w,A)}function G(X){return t=!!X,D.uniforms.uShaftsEnabled.value=t&&v?1:0,u&&(u.points.visible=t),t}function V(){return l?0:h.geometry.index.array.byteLength+Object.values(h.geometry.attributes).reduce((X,q)=>X+q.array.byteLength,0)}function H(){l||(l=!0,D.uniforms.tColor.value=D.uniforms.tDepth.value=null,D.dispose(),h.geometry.dispose(),w.remove(h),u&&(u.geometry.dispose(),u.material.dispose(),u.points.removeFromParent()))}return{dustMotes:u?.points??null,compilePass:(X,q)=>X(w,A,q),resize:k,update:T,renderPass:B,setEnabled:G,isEnabled:()=>t,getVramBytes:V,disposeStation:H,dispose:H}}const za={performance:{scale:.65,label:"Performance"},balanced:{scale:.85,label:"Balanced"},native:{scale:1,label:"Native"},ultra:{scale:1.25,label:"Ultra"}},Ce=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4( position.xy, 0.0, 1.0 );
  }
`,oa=`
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
`,na=`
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
`,sa=`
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
`,la=`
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
`,ia=`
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
`,ua=`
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
`;function ie(e,a,{withDepth:o=!1,name:n=""}={}){const t={type:Vt,format:Ae,minFilter:ve,magFilter:ve,depthBuffer:o,stencilBuffer:!1,generateMipmaps:!1};if(o){const s=new It(e,a);s.type=Gt,s.format=Ut,s.minFilter=Je,s.magFilter=Je,t.depthTexture=s}const l=new Nt(e,a,t);return l.texture.name=n,l}function Aa(e,a,o={}){let n=1,t=1,l=!1;const s={exposureEV:Number.isFinite(o.exposureEV)?o.exposureEV:0,bodycamLens:Number.isFinite(o.bodycamLens)?o.bodycamLens:.85,sharpness:Number.isFinite(o.sharpness)?o.sharpness:.9,bloomStrength:Number.isFinite(o.bloomStrength)?o.bloomStrength:.24,hdrOutput:!!o.hdrOutput};let v=!0,c=null,i=null,x=null,b=null,M=null,u=null,w=null;const A=ie(64,64,{name:"AutoExposureLum64"}),F=[ie(1,1,{name:"AutoExposureAdaptA"}),ie(1,1,{name:"AutoExposureAdaptB"})];let P=0;{const z=new Be;e.getClearColor(z);const p=e.getClearAlpha();e.setClearColor(new Be(1.15,.2,1.15),1);for(const R of F)e.setRenderTarget(R),e.clear();e.setRenderTarget(null),e.setClearColor(z,p)}function S(){c&&(c.depthTexture?.dispose(),c.dispose(),c=null),i&&(i.dispose(),i=null);for(const z of[x,b,M,u,w])z?.dispose();x=b=M=u=w=null}function f(z,p){S(),n=Math.max(2,Math.floor(z)),t=Math.max(2,Math.floor(p));const R=Math.max(2,Math.ceil(n/2)),O=Math.max(2,Math.ceil(t/2)),$=Math.max(2,Math.ceil(n/4)),ae=Math.max(2,Math.ceil(t/4)),oe=Math.max(2,Math.ceil(n/8)),Pe=Math.max(2,Math.ceil(t/8));c=ie(n,t,{withDepth:!0,name:"SceneHDR16"}),i=ie(n,t,{name:"CompositeHDR16"}),i.depthBuffer=!0,x=ie(R,O,{name:"Bloom0_HalfDown"}),b=ie($,ae,{name:"Bloom1_QuarterDown"}),M=ie(oe,Pe,{name:"Bloom2_EighthDown"}),u=ie($,ae,{name:"Bloom3_QuarterUp"}),w=ie(R,O,{name:"Bloom4_HalfUp"})}const D=new Ue(2,2),h=new dt(-1,1,1,-1,0,1),_=new pe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tInput:{value:null},uTexelSize:{value:new J(1/1280,1/800)}},vertexShader:Ce,fragmentShader:oa}),C=new pe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tLum:{value:A.texture},tPrevAdapt:{value:F[0].texture},uDt:{value:.016},uSnap:{value:1}},vertexShader:Ce,fragmentShader:na}),y=new pe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tInput:{value:null},uTexelSize:{value:new J(1/1280,1/800)},uThreshold:{value:.88},uKnee:{value:.56}},vertexShader:Ce,fragmentShader:sa}),k=new pe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tInput:{value:null},uTexelSize:{value:new J(1/640,1/400)}},vertexShader:Ce,fragmentShader:la}),T=new pe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tLow:{value:null},tHigh:{value:null},uTexelSize:{value:new J(1/160,1/100)},uRadius:{value:1.55},uScatter:{value:.62}},vertexShader:Ce,fragmentShader:ia}),B=new pe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tScene:{value:null},tBloom:{value:null},tAdapt:{value:F[0].texture},uResolution:{value:new J(1280,800)},uTime:{value:0},uExposureEV:{value:s.exposureEV},uBodycamLens:{value:s.bodycamLens},uSharpness:{value:s.sharpness},uBloomStrength:{value:s.bloomStrength},uSurvival:{value:new ue(0,0,0,0)},uHdrOutput:{value:s.hdrOutput?1:0}},vertexShader:Ce,fragmentShader:ua}),G=new vt(D,B);G.frustumCulled=!1;const V=new pt;V.add(G);function H(z,p){G.material=z,e.setRenderTarget(p),e.render(V,h)}function X(z){(a??(Q??=rt(e,null,{enabled:!1}))).compilePass(z,i);const R=G.material;try{G.material=[_,C,y,k,T],z(V,h,A),G.material=B,z(V,h,null)}finally{G.material=R}}const q=new J;e.getDrawingBufferSize(q),f(q.x||window.innerWidth,q.y||window.innerHeight);function ee(z,p){if(l)return;const R=Math.max(2,Math.floor(z)),O=Math.max(2,Math.floor(p));R===n&&O===t&&c||(f(R,O),B.uniforms.uResolution.value.set(n,t),a&&a.resize(n,t,n/Math.max(1,window.innerWidth)))}let Q=null;function te(z){a=z,a?.resize(n,t,n/Math.max(1,window.innerWidth)),Y()}function Y(){v=!0}function fe(z,p,R=.016,O=0,$=null){if(l||!c)return;if(e.setRenderTarget(c),e.clear(),e.render(z,p),(a??(Q??=rt(e,null,{enabled:!1}))).renderPass(c.texture,c.depthTexture,n,t,p,i),$?.scene){const Ve=e.autoClear;try{e.autoClear=!1,e.clearDepth(),e.render($.scene,$.camera??p)}finally{e.autoClear=Ve}}const oe=i.texture;_.uniforms.tInput.value=oe,_.uniforms.uTexelSize.value.set(1/n,1/t),H(_,A);const Pe=P^1;C.uniforms.tPrevAdapt.value=F[P].texture,C.uniforms.uDt.value=Math.max(.001,Math.min(.2,R)),C.uniforms.uSnap.value=v?1:0,H(C,F[Pe]),P=Pe,v=!1,y.uniforms.tInput.value=oe,y.uniforms.uTexelSize.value.set(1/n,1/t),H(y,x),k.uniforms.tInput.value=x.texture,k.uniforms.uTexelSize.value.set(1/x.width,1/x.height),H(k,b),k.uniforms.tInput.value=b.texture,k.uniforms.uTexelSize.value.set(1/b.width,1/b.height),H(k,M),T.uniforms.tLow.value=M.texture,T.uniforms.tHigh.value=b.texture,T.uniforms.uTexelSize.value.set(1/M.width,1/M.height),T.uniforms.uRadius.value=1.65,T.uniforms.uScatter.value=.65,H(T,u),T.uniforms.tLow.value=u.texture,T.uniforms.tHigh.value=x.texture,T.uniforms.uTexelSize.value.set(1/u.width,1/u.height),T.uniforms.uRadius.value=1.5,T.uniforms.uScatter.value=.58,H(T,w),B.uniforms.tScene.value=oe,B.uniforms.tBloom.value=w.texture,B.uniforms.tAdapt.value=F[P].texture,B.uniforms.uResolution.value.set(n,t),B.uniforms.uTime.value=O,B.uniforms.uExposureEV.value=s.exposureEV,B.uniforms.uBodycamLens.value=s.bodycamLens,B.uniforms.uSharpness.value=s.sharpness,B.uniforms.uBloomStrength.value=s.bloomStrength,B.uniforms.uHdrOutput.value=s.hdrOutput?1:0,H(B,null)}function g(z){B.uniforms.uSurvival.value.set(ge.clamp(z?.low||0,0,1),z?.lastStrike?1:0,ge.clamp(z?.blood||0,0,1),z?.downed?1:0)}function W(z){return s.exposureEV=Math.max(-2,Math.min(2,Number(z)||0)),s.exposureEV}function he(z){return s.bodycamLens=Math.max(0,Math.min(1,Number(z)||0)),s.bodycamLens}function De(z){return s.sharpness=Math.max(0,Math.min(1.5,Number(z)||0)),s.sharpness}function le(z){return s.hdrOutput=!!z,s.hdrOutput}function be(){return{width:n,height:t}}function K(){if(!c)return 0;let z=c.width*c.height*12;z+=i.width*i.height*12;for(const p of[x,b,M,u,w])p&&(z+=p.width*p.height*8);return z+=4096*8+16,z+(Q?.getVramBytes()??0)}function we(){l||(l=!0,a=null,Q?.dispose(),Q=null,S(),A.dispose(),F[0].dispose(),F[1].dispose(),D.dispose(),_.dispose(),C.dispose(),y.dispose(),k.dispose(),T.dispose(),B.dispose())}return{resize:ee,render:fe,compilePasses:X,snapExposure:Y,setShafts:te,setSurvival:g,setExposureEV:W,setBodycamLens:he,setSharpness:De,setHdrOutput:le,getSettings:()=>({...s}),getResolution:be,getSceneTarget:()=>c,getVramBytes:K,dispose:we}}const ca=`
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
`;function Fa(e,{onStatusChange:a=()=>{}}={}){const o=typeof navigator<"u"&&!!navigator.gpu,n=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(dynamic-range: high)"):null;let t=!!n?.matches,l=!1,s=!1,v=!1,c=null,i=null,x=null,b=null,M=null,u=null,w=null,A=0,F=0;function P(){return o&&t&&l&&!!c}function S(){return!o||!t||!l?"16-bit scene · SDR tone mapping":s?"16-bit scene · WebGPU HDR (rgba16float)":"16-bit scene · SDR tone mapping (HDR ready)"}function f(){u&&(u.destroy(),u=null,w=null,A=0,F=0)}function D(B,G){if(!c||!x||!b||!M)return!1;const V=Math.max(2,Math.floor(B)),H=Math.max(2,Math.floor(G));return u&&V===A&&H===F||(f(),A=V,F=H,i&&(i.width=V,i.height=H),u=c.createTexture({label:"AfterlightWebGLCopySource",size:[V,H,1],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),w=c.createBindGroup({layout:b.getBindGroupLayout(0),entries:[{binding:0,resource:M},{binding:1,resource:u.createView()}]})),!0}async function h(){if(!o||!t||v)return a({supported:!1,enabled:!1,statusText:S()}),!1;try{const B=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!B||v)return a({supported:!1,enabled:!1,statusText:S()}),!1;if(c=await B.requestDevice(),!c||v)return a({supported:!1,enabled:!1,statusText:S()}),!1;if(c.lost.then(()=>{v||(l=!1,s=!1,i&&(i.style.display="none"),a({supported:!1,enabled:!1,statusText:S()}))}),i=document.createElement("canvas"),i.id="hdr-presenter",i.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:1;",e.insertAdjacentElement("afterend",i),x=i.getContext("webgpu"),!x)return i.remove(),i=null,a({supported:!1,enabled:!1,statusText:S()}),!1;x.configure({device:c,format:"rgba16float",alphaMode:"opaque",toneMapping:{mode:"extended"}});const G=c.createShaderModule({code:ca});return b=c.createRenderPipeline({layout:"auto",vertex:{module:G,entryPoint:"vs_main"},fragment:{module:G,entryPoint:"fs_main",targets:[{format:"rgba16float"}]},primitive:{topology:"triangle-list"}}),M=c.createSampler({magFilter:"linear",minFilter:"linear"}),l=!0,a({supported:P(),enabled:s,statusText:S()}),!0}catch{return l=!1,s=!1,i&&(i.remove(),i=null),a({supported:!1,enabled:!1,statusText:S()}),!1}}function _(B){return P()?(s=!!B,i&&(i.style.display=s?"block":"none"),s&&D(e.width||window.innerWidth,e.height||window.innerHeight),a({supported:!0,enabled:s,statusText:S()}),s):(s=!1,i&&(i.style.display="none"),a({supported:!1,enabled:!1,statusText:S()}),!1)}function C(B,G){!s||!P()||D(B,G)}function y(){if(!s||!P()||!x||!e)return;const B=e.width,G=e.height;if(!(B<2||G<2)&&!(!D(B,G)||!u||!w))try{c.queue.copyExternalImageToTexture({source:e},{texture:u},[B,G]);const V=c.createCommandEncoder(),H=x.getCurrentTexture().createView(),X=V.beginRenderPass({colorAttachments:[{view:H,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:1}}]});X.setPipeline(b),X.setBindGroup(0,w),X.draw(3),X.end(),c.queue.submit([V.finish()])}catch{_(!1)}}function k(B){t=!!B.matches,!t&&s?_(!1):t&&o&&!l?h():a({supported:P(),enabled:s,statusText:S()})}n?.addEventListener&&n.addEventListener("change",k);function T(){v||(v=!0,n?.removeEventListener&&n.removeEventListener("change",k),f(),i&&(i.remove(),i=null),x=null,b=null,M=null,c=null)}return{init:h,isSupported:P,isEnabled:()=>s,getStatusText:S,setEnabled:_,resize:C,present:y,getCanvas:()=>s&&i?i:e,dispose:T}}const fa=4,Ee=128,Re=180,Te=640,Se=0,Le=1,ma=2,pa=3,da=4,ot=5,He=6,va=7,nt=8,ha=0,ga=1,xa=2,ba=3,wa=4,st=5,Xe=new N(0,1,0),lt=new N(0,0,1),me=Math.PI*2,Dt=`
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
`;function ya(e){const a=new ce({roughness:.81,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});e&&We(a,e);const o=a.onBeforeCompile,n=a.customProgramCacheKey();return a.customProgramCacheKey=()=>n+":impact-scar-03",a.onBeforeCompile=(t,l)=>{o.call(a,t,l),t.vertexShader=`attribute vec2 aScar; varying vec4 vScar;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vScar=vec4(uv*2.-1.,aScar);`),t.fragmentShader=`varying vec4 vScar;
`+Dt+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      }`)},a}function Sa(e){return new pe({transparent:!0,depthWrite:!1,toneMapped:!1,blending:e?ht:jt,vertexShader:`
      attribute vec4 aLife;
      attribute vec3 aDrift;
      varying vec4 vLife;
      varying vec3 vFx;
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
        vec2 offset = mat2(axis,vec2(-axis.y,axis.x))*p;
        if (aLife.x == 3.) {
          // A tongue stands upright on its actual support. Pivot about the
          // sample (not the particle centre), even from steep view angles.
          vec2 right = vec2(modelViewMatrix[0].x, modelViewMatrix[2].x);
          right *= inversesqrt(max(1.e-6,dot(right,right)));
          vec2 xz = right*(p.x + aLife.w*size.x*uv.y*uv.y);
          mv.xyz += mat3(modelViewMatrix)*vec3(xz.x,uv.y*size.y,xz.y);
        } else if (aLife.x == 4.) {
          // A broken footprint of light follows the floor, not the lens.
          mv.xyz += mat3(modelViewMatrix)*vec3(offset.x,0.,-offset.y);
        } else {
          mv.xy += offset;
        }
        gl_Position = projectionMatrix * mv;
        vLife = aLife;
        // The unused third scale stores the lift above the emitter. Project
        // each corner onto world up to soften contact without a depth copy.
        vFx = vec3(uv*2.-1.,instanceMatrix[2].z+dot(modelViewMatrix[1].xy,offset));
        vTint = instanceColor;
      }
    `,fragmentShader:`
      varying vec4 vLife;
      varying vec3 vFx;
      varying vec3 vTint;
      ${Dt}
      void main() {
        // Upright and ground-aligned quads have non-constant clip W. Round
        // the enum so perspective interpolation cannot select smoke on
        // alternating scanlines of a flame.
        float kind = floor(vLife.x+.5), age = vLife.y, alpha = vLife.z, roll = vLife.w;
        vec2 p = vFx.xy;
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
          float h = p.y*.5+.5;
          vec2 q = vec2(p.x*2.37,h*3.4-age*3.25)+roll*105.;
          float curl = fxNoise(q*1.21)-.5;
          q.x += curl*.89;
          float turbulence = fxNoise(q*2.45)*.64+.26*fxNoise(q*5.8)+.10*fxNoise(q*11.);
          float tongue = abs(p.x+curl*(.17+.59*h)+.24*(turbulence-.5));
          float heat = .84-h*1.07-tongue + (turbulence-.52)*(.77+1.6*h);
          float shape = smoothstep(.012,.22,heat)*(1.-smoothstep(.57,.98,h));
          shape *= smoothstep(.0,.062+.19*tongue*tongue,h)*(1.-smoothstep(.58,.98,abs(p.x)));
          rgb *= mix(vec3(.68,.09,.009),vec3(1.14,1.63,1.15),smoothstep(.13,.74,heat));
          alpha *= shape * (.17+.83*turbulence);
        } else if (kind == 4.) {
          float cinders = fxNoise(p*5.1+roll*37.+age*.58);
          float rim = r+.34*(cinders-.5);
          alpha *= (1.-smoothstep(.07,.82,rim))*(.21+.79*cinders);
        } else if (kind == 7. || kind == 8.) {
          float cloud = .66*fxNoise(p*3.5+roll*25.-age*1.4)+.34*fxNoise(p*8.6+roll*9.+age);
          float core = 1.-smoothstep(.04,.89,r+.32*(cloud-.5));
          alpha *= core*smoothstep(.0,.17+.18*cloud,vFx.z)*(.36+.92*cloud);
          if (kind == 7.) {
            rgb *= mix(vec3(.68,.19,.04),vec3(1.,1.62,2.),core*cloud);
          }
        } else if (kind == 5.) {
          alpha *= exp(-r*r*5.)*(1.-smoothstep(.52,.99,r));
        } else {
          float n = .56*fxNoise(p*3.+roll*29.+age)+.29*fxNoise(p*7.-roll*19.-age)+.15*fxNoise(p*18.);
          alpha *= (1.-smoothstep(.04,.96,r+.32*(n-.5)))*(.22+1.3*n);
          if (kind == 6.) alpha *= .46+.54*smoothstep(.37,.58,n);
        }
        gl_FragColor = vec4(rgb,clamp(alpha,0.,1.));
      }
    `})}function it(){return{p:new N,v:new N,color:new Be,life:0,age:0}}function Ie(e,a){return new Zt(new Float32Array(a*e),e).setUsage(gt)}function ut(e,a,o,n){for(let t=0;t<a.length;t++)for(let l=a[t];l;l&=l-1){const s=l&-l,v=e[(t<<5)+31-Math.clz32(s)];(v.age+=o)>=v.life?a[t]&=~s:n(v,o)}}function Ye(e){const{aLife:a,aDrift:o}=e.geometry.attributes,n=[e.instanceMatrix,e.instanceColor,a,o].filter(Boolean).map(t=>({attr:t,range:{start:0,count:0}}));return()=>{if(e.count)for(const{attr:t,range:l}of n)l.count=e.count*t.itemSize,t.updateRanges[0]=l,t.needsUpdate=!0}}function Wa({group:e,sharedUniforms:a}){const o=new Ot;o.name="StationEffects",e.add(o);function n(r,m,d,L,E,U=!0){const Z=new Yt(m,d,L);return Z.name=r,Z.renderOrder=E,Z.frustumCulled=!1,Z.count=0,Z.instanceMatrix.setUsage(gt),U&&(Z.instanceColor=Ie(3,L)),o.add(Z),Z}function t(r){const m=new Ue;return m.setAttribute("aLife",Ie(4,Te)),m.setAttribute("aDrift",Ie(3,Te)),n(r?"Incandescent":"SuspendedDust",m,Sa(r),Te,r?7:6)}const l=t(!1),s=t(!0),v=new ce({roughness:.48,metalness:.08});a&&We(v,a);const c=n("Fractures",new Ht(1),v,Re,0),i=new Ue;i.setAttribute("aScar",Ie(2,Ee));const x=n("ImpactMarks",i,ya(a),Ee,4,!1),b=Array.from({length:Ee},()=>({body:null,local:new ze})),M=new N(1,1,1),u=new ze,w=[x,c,s,l],A=new Int32Array(w.length),F=Array.from({length:Re},it),P=Array.from({length:Te},it),S=new Uint32Array(Math.ceil(Re/32)),f=new Uint32Array(Math.ceil(Te/32)),D=Ye(s),h=Ye(l),_=Ye(c),C=Array.from({length:fa},()=>{const r=new Xt(16751180,0,4,2);return o.add(r),r}),y=C.map(r=>({light:r,key:null,life:0,max:0,gain:0}));let k=0,T=0,B=0,G=!1,V=0;const H=new ze,X=new N,q=new et,ee=new N,Q=new N,te=new qt,Y=new Be,fe=new N;function g(){return V=Math.imul(V,1664525)+1013904223>>>0,V/4294967296}function W(){return g()*2-1}function he(r,m,d,L,E,U,Z=.09){let I=y[0];for(let j=0;j<y.length;j++){const ne=y[j];if(ne.key===r){I=ne;break}ne.life<I.life&&(I=ne)}I.key=r,I.life=I.max=Z,I.gain=I.light.intensity=E,I.light.distance=U,I.light.color.setHex(L),I.light.position.copy(m),I.light.position.y+=d}function De(r){return u.compose(r.translation(Q),r.rotation(be),M)}function le(r,m,d,L,E=null){const U=B++%Ee;fe.copy(m).normalize(),fe.lengthSq()<.5&&fe.copy(Xe),q.setFromUnitVectors(lt,fe),q.multiply(be.setFromAxisAngle(lt,g()*me)),Q.copy(r).addScaledVector(fe,.0028),X.set(L,L*(d===st?.38:.8+.33*g()),1),x.setMatrixAt(U,H.compose(Q,q,X)),b[U].body=E,E&&b[U].local.multiplyMatrices(De(E).invert(),H),x.geometry.attributes.aScar.setXY(U,d,g()*31),x.geometry.attributes.aScar.needsUpdate=x.instanceMatrix.needsUpdate=!0,x.count=Math.min(Ee,B)}const be=new et;function K(r,m,d,L,E,U,Z,I=0,j=0,ne=0){const Oe=T++%Te;f[Oe>>>5]|=1<<(Oe&31);const re=P[Oe];return re.p.copy(m),re.v.set(0,0,0),re.color.copy(U),re.kind=r,re.w=d,re.h=L,re.age=0,re.life=E,re.alpha=Z,re.gravity=j,re.grow=I,re.roll=ne,re.baseY=m.y,re}function we(r,m,d,L,E,U){const Z=k++%Re;S[Z>>>5]|=1<<(Z&31);const I=F[Z];I.p.copy(r).addScaledVector(m,.01),I.v.set(W(),g()+.14,W()).multiplyScalar(E).addScaledVector(m,E*(.48+g())),I.color.setHex(d?12580351:L?10844495:11905954).multiplyScalar(.55+g()),I.age=0,I.life=.39+.56*g(),I.roll=g()*me,I.w=U*(.54+g()),I.h=d?I.w*.16:I.w*.52}function z(r,m,d,L=1){for(let E=0;E<d;E++){const U=1.4+g()*4.9,Z=K(Le,r,(.04+.028*U)*L,.007+g()*.009,.11+g()*.38,Y.setRGB(16+g()*12,2.5+g()*6,.32+g()*.8),.92,-.75,8.3);Z.v.set(W(),W()+.52,W()).multiplyScalar(U*.68),Z.v.addScaledVector(m,Math.max(0,U*.3-Z.v.dot(m)))}}function p(r,m,d,L){for(let E=0;E<d;E++)K(Se,r,.13+.14*g(),.22,.42+g()*.62,Y.setHex(L?11042913:13615017).multiplyScalar(.41+g()*.46),.54,2.1,0,g()*me).v.set(W()*.43,.08+W()*.4,W()*.43).addScaledVector(m,.24+g()*.57)}function R(r,m,d,L=!0,E=!1,U=null,Z=.4){const I=E?.38:1;if(r==="water"){for(let j=0;j<29*I;j++)K(Le,m,.044+g()*.094,.009+.019*g(),.2+.39*g(),Y.setRGB(1.2,1.7,2.4),.84,-.64,11).v.set(W()*1.34,.9+g()*2.9,W()*1.34);for(let j=0;j<7*I;j++)K(He,m,.088+g()*.176,.25+g()*.49,.22+.29*g(),Y.setRGB(.86,1.12,1.36),.79,.54,9,W()*.54).v.set(W()*.59,1.6+g()*1.62,W()*.59)}else if(r==="metal"||r==="armor")z(m,d,22*I),K(ot,m,.48,.48,.11,Y.setRGB(17,4.2,.82),.9),(L||U)&&le(m,d,ga,.125+g()*.045,U);else if(r==="glass"){for(let j=0;j<17*I;j++)we(m,d,!0,!1,1.6,.035);for(let j=0;j<10*I;j++)K(Le,m,.042,.008,.17+g()*.28,Y.setRGB(2.7,3.8,4.8),.9,-.8,8.5).v.set(W()*2,g()*3,W()*2).addScaledVector(d,.67);L&&Z>.03&&le(m,d,xa,Z)}else if(r==="flesh")for(let j=0;j<7*I;j++)K(Se,m,.14,.12,.19+.13*g(),Y.setRGB(.11,.009,.006),.8,1.2,2.8,W()).v.set(W(),W()+.31,W()).addScaledVector(d,.42);else{const j=r==="wood";for(let ne=0;ne<11*I;ne++)we(m,d,!1,j,1.57,.026);p(m,d,6*I,j),j||z(m,d,4*I,.62),L&&le(m,d,j?st:ha,.13+g()*.089)}}function O(r,m){for(let d=0;d<17;d++){const L=d>4,E=L?.023+.055*g():.23+.18*g();K(L?He:Se,r,E,E*.8,.18+g()*.23,Y.setRGB(.16+.09*g(),.008,.005),.78,L?-.25:.98,L?8.6:.4,W()*me).v.set(W()*.88,W()*.63+.52,W()*.88).addScaledVector(m,.52+g()*(L?2.4:.7))}}function $(r,m){le(r,m,wa,.32+.24*g())}function ae(r,m,d=1){const L=(.29+.086*g())*d;he("flash",r,0,16755804,19*d,5.5,.055);for(let E=0;E<3;E++)Q.copy(r).addScaledVector(m,E*L*.23),K(ma,Q,L,L,.058-E*.006,Y.setRGB(18,9,3.6),.83,-.47,0,g()*me);for(let E=0;E<3;E++){const U=K(Se,r,.081,.115,.39+.37*g(),Y.setRGB(.29,.32,.36),.22,.98,0,g()*me);U.v.copy(m).multiplyScalar(.21+.34*g()),U.v.y+=.14,U.v.x+=W()*.07}}function oe(r,m,d=.52){ee.subVectors(m,r);const L=ee.length();if(L<.48)return;Q.copy(r).addScaledVector(ee,.54),K(Le,Q,Math.min(L*.34,.93),.008,.057,Y.setRGB(5,2.6,.91),d).v.copy(ee).normalize().multiplyScalar(Math.min(8,L*6))}function Pe(r,m,d){le(r,m,ba,d)}function Ve(r){he("pulse",r,.31,16750135,180,8,.27);for(let m=0;m<8;m++){const d=m*2.39996+W()*.31,L=.44+m*.52,E=1.14+g()*.84,U=K(va,r,E,E*.87,.24+g()*.19,Y.setRGB(6.7,1.56,.31),.82,.38,0,g()*me);U.v.set(Math.cos(d)*L,1.13+g()*2.13,Math.sin(d)*L),U.p.y+=.083}for(let m=0;m<31;m++)we(r,Xe,!1,!1,4.2,.047),K(nt,r,.64,.69,1+g()*.92,Y.setRGB(.16,.14,.12),.76,1.9,.45,g()*me).v.set(W()*1.7,.34+g()*1.81,W()*1.7);z(r,Xe,80,1.2)}function $e(r,m){K(Le,r,.033,.011,.44+g()*.57,Y.setRGB(9,m?.31:2.6,.09),.86,-.77).v.set(W()*.54,.62+g()*1.79,W()*.54)}function Pt(r,m){const d=(.47+g()*.72)*m,L=K(pa,r,.65*d,.96*d,.21+g()*.21,Y.setRGB(4.5,.91,.11),.81,-.15,0,W()*.54);if(L.p.x+=W()*.086,L.p.z+=W()*.086,L.p.y+=.004,m>.35){const E=K(da,L.p,.96*d,.76*d,.26,Y.setRGB(2.84,.39,.042),.58,.13,0,g()*me);E.p.y+=.009}if(g()<.4&&$e(r,!1),g()<.29){const E=K(Se,r,.36,.46,1+g()*.63,Y.setRGB(.106,.092,.084),.38,1.47,0,W());E.p.y+=.36,E.v.set(W()*.27,.81+g()*.73,W()*.27)}}function Ct(r,m){const d=m?.48:.22;K(ot,r,d,d,.086,Y.setRGB(10,.12,.02),.81),m&&($e(r,!0),K(Se,r,.15,.22,1.09+g()*.57,Y.setRGB(.62,.19,.14),.4,1.85,0,g()).v.set(W()*.12,.72+g()*.42,W()*.12))}function Tt(r,m){r.v.y-=9.81*m,r.p.addScaledVector(r.v,m),q.setFromEuler(te.set(r.age*20+r.roll,r.age*26,r.roll+r.age*8)),X.set(r.w,r.h,r.w*.66).multiplyScalar(Math.min(1,(r.life-r.age)*7)),c.setMatrixAt(c.count,H.compose(r.p,q,X)),c.setColorAt(c.count++,r.color)}function Bt(r,m){const d=r.age/r.life,L=1+r.grow*d;r.v.y-=r.gravity*m,r.p.addScaledVector(r.v,m);const E=r.kind===Se||r.kind===He||r.kind===nt?l:s,U=E.count++;E.setMatrixAt(U,H.makeScale(r.w*L,r.h*L,r.p.y-r.baseY).setPosition(r.p));const Z=r.alpha*(1-d*d);E.geometry.attributes.aLife.setXYZW(U,r.kind,d,Z,r.roll),E.geometry.attributes.aDrift.setXYZ(U,r.v.x,r.v.y,r.v.z),E.setColorAt(U,r.color)}function _t(r){if(!G){for(let m=0;m<y.length;m++){const d=y[m];d.life>0&&(d.life=Math.max(0,d.life-r),d.light.intensity=d.gain*Math.min(1,d.life/d.max*1.6))}for(let m=0;m<x.count;m++){const d=b[m];d.body&&(x.setMatrixAt(m,H.multiplyMatrices(De(d.body),d.local)),x.instanceMatrix.needsUpdate=!0)}s.count=l.count=c.count=0,ut(F,S,r,Tt),ut(P,f,r,Bt),D(),h(),_()}}function kt(r){for(let m=0;m<w.length;m++){const d=w[m];r?(A[m]=d.count,d.count=Math.max(d.count,1)):d.count=A[m]}}function Et(){let r=0;for(let m=0;m<C.length;m++)C[m].intensity>0&&r++;return{lights:r,decals:x.count,particles:s.count+l.count+c.count}}function Qe(){for(const r of b)r.body=null;S.fill(0),f.fill(0);for(const r of w)r.count=0;for(const r of y)r.key=null,r.life=r.gain=r.light.intensity=0;V=k=B=T=0}function Lt(){if(!G){G=!0,Qe(),o.removeFromParent();for(const r of w)r.dispose(),r.geometry.dispose(),r.material.dispose();for(const r of C)r.dispose();o.clear()}}return{lights:C,lamp:he,impact:R,muzzle:ae,tracer:oe,scorch:Pe,stain:$,mist:O,burst:Ve,flare:Ct,flame:Pt,update:_t,prewarm:kt,reset:Qe,stats:Et,dispose:Lt}}const ct=`
varying vec3 vMetroWorldPos;
varying vec3 vMetroWorldNormal;`,Ma=`
uniform highp sampler3D uProbeVolume;
uniform vec3 uProbeMin, uProbeMax, uProbeDims;
uniform vec2 uFloorLevels;
uniform vec4 uVaultBox, uVaultShape, uNorthGuard, uSouthGuard, uPortal;
uniform float uProbeScale, uGiEnabled, uGiLoaded, uGiIntensity;
uniform float uBloodMask, uHitFlash, uSurfaceDamp;
${St}
`,Da=`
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
}`;function Ra(e,a,{viewmodel:o=!1,dampness:n=.16,blood:t={value:0},flash:l={value:0}}={}){if(!e.isMeshStandardMaterial||e.userData.metroCharacter)return e;const s=e.onBeforeCompile,v=e.customProgramCacheKey();return e.userData.metroCharacter={blood:t,flash:l},e.customProgramCacheKey=()=>v+":metro-character-v2:"+Number(o),e.onBeforeCompile=function(c,i){s.call(this,c,i),Object.assign(c.uniforms,a,{uSurfaceDamp:{value:n},uBloodMask:t,uHitFlash:l}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+ct).replace("#include <project_vertex>",`#include <project_vertex>
        vMetroWorldPos = (vec4(mvPosition.xyz, 1.0) * viewMatrix).xyz + cameraPosition;
        vMetroWorldNormal = inverseTransformDirection(transformedNormal, viewMatrix);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+(o?`#define METRO_VIEWMODEL 1
`:"")+ct+Ma).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float droplets = smoothstep(0.15, 0.92, vMetroWorldNormal.y) * uSurfaceDamp;
        roughnessFactor = clamp(roughnessFactor * (1.0 - 0.4 * droplets - 0.25 * uBloodMask), 0.18, 1.0);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.43, 0.06, 0.04), uBloodMask);
        // Hold texture contrast through short contact pulses, especially
        // on dark cloth. The blood mask is not itself a light source.
        float detail = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
        totalEmissiveRadiance += vec3(0.58, 0.13, 0.046)
          * (0.12 + 0.88 * sqrt(clamp(detail, 0.0, 1.0))) * uHitFlash;`).replace("#include <lights_fragment_maps>",Da)},e.needsUpdate=!0,e}function Ia(e,{grain:a=!0}={}){const o=e.onBeforeCompile,n=e.customProgramCacheKey();e.customProgramCacheKey=()=>n+":field-finish-"+Number(a),e.onBeforeCompile=function(t,l){o.call(this,t,l),a&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFinishPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFinishPos = position;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vFinishPos;
          float fieldGrain(vec3 p) {
            vec3 q = fract(floor(p) * vec3(.1031,.11369,.13787));
            q += dot(q, q.yzx + 31.32);
            return fract((q.x + q.y) * q.z);
          }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
          float wear = fieldGrain(vFinishPos * vec3(93.,29.,87.));
          float fleck = fieldGrain(vFinishPos * vec3(391.,227.,451.));
          float thread = .5 + .5 * sin(dot(vFinishPos,vec3(310.,1830.,475.)));
          float localDetail = 1. - smoothstep(2.1,5.2,length(vViewPosition));
          diffuseColor.rgb *= mix(.91, .61 + .22*wear + .23*fleck + .12*thread, localDetail);
          roughnessFactor = clamp(roughnessFactor + .19*(wear-.46) - .08*fleck, .4, .95);`)),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      {
        const vec3 luma = vec3(.2126,.7152,.0722);
        float pigment = dot(material.diffuseColor,luma);
        float flux = dot(reflectedLight.directDiffuse,luma) / max(.0002,pigment);
        float scatter = .51 * max(0.,flux-.68);
        float close = 1. - smoothstep(3.,7.,length(vViewPosition));
        reflectedLight.directDiffuse *= mix(1.,1./(1.+scatter),close);
        float peak = dot(reflectedLight.directSpecular,luma);
        float glaze = mix(.29,1.,smoothstep(.002,.056,pigment));
        reflectedLight.directSpecular *= mix(1.,glaze/(1.+scatter+1.6*peak),close);
      }`)}}const Pa={"02_zavodskaya":{floorX:6.6,vaultX:3.4,halfZ:26,bottom:-1.15,top:3.25,arched:!0,texelsPerMetre:16,surfaces:["industrial_concrete","hazard_steel"],art:{sign:"sign_zavodskaya",warning:"high_voltage",direction:"pump_room",arcWarning:"substation",leakWarning:"burst_pipe",exit:"airlock_exit"}},"03_parkovaya":{floorX:6,vaultX:9.5,halfZ:25,bottom:-1.12,top:6.7,arched:!1,texelsPerMetre:13,surfaces:["moss_concrete","tarp_canvas"],art:{sign:"sign_parkovaya",warning:"quarantine",direction:"decon",emergency:"triage",rescue:"rescue"}},"04_uzlovaya":{floorX:8,vaultX:11,halfZ:28,bottom:-1.12,top:4.6,arched:!0,crownRise:4.6,texelsPerMetre:13,upper:"bridge",surfaces:["red_granite","tunnel_tubing"],art:{sign:"sign_uzlovaya",direction:"interchange",warning:"escalator",cabin:"signals",exit:"emergency_exit",train:"train_042"}},"05_vostok":{floorX:12,vaultX:12,halfZ:30,bottom:0,top:5.55,arched:!1,texelsPerMetre:13,upper:"catwalk",surfaces:["snow_ice","industrial_concrete"],art:{sign:"sign_vostok",direction:"evacuation",warning:"gate_warning",loco:"evak_04",gate:"gate",west:"bay_west",east:"bay_east",fuel:"diesel"}}};function Ca(e,a){const n=new Float64Array(257);for(let t=1;t<=256;t++){const l=Math.PI*(t-.5)/256;n[t]=n[t-1]+Math.hypot(e*Math.sin(l),a*Math.cos(l))*Math.PI/256}return{width:n[256],unit(t){const l=ge.clamp(t,0,1)*256,s=Math.min(255,Math.floor(l));return ge.lerp(n[s],n[s+1],l-s)/n[256]}}}function Ta(e,a){const{floorX:o,vaultX:n,bottom:t,top:l,texelsPerMetre:s,arched:v}=e,c=[o*2,l-t,l-t,a?.width??n*(v?Math.PI:2)],i=["floor","west","east","ceiling"];e.upper==="bridge"&&(c.push(16),i.push("bridge")),e.upper==="catwalk"&&(c.push(2*2.5+20/s),i.push("catwalk"));let x=10;return i.map((b,M)=>{const u=x+Math.ceil(c[M]*s);if(u>1014)throw new RangeError("GI sheet overflow: "+b);const w=[b,x/1024,u/1024];return x=u+20,w})}function Ba(e,a,o){e.updateWorldMatrix(!0,!0);const n=new N,t=[],l=o.crownRise?Ca(o.vaultX,o.crownRise):null,s=Ta(o,l),v=o.halfZ*o.texelsPerMetre/1024;return e.traverse(c=>{if(!c.isMesh||!c.material)return;const{material:i}=c,x=i===a.bridge||i===a.wreck||i===a.catwalk;if(!x&&i!==a.floor&&i!==a.wall&&i!==a.ceiling)return;const b=c.geometry;b.boundingBox||b.computeBoundingBox();const M=b.boundingBox.getCenter(n).applyMatrix4(c.matrixWorld).x<0?1:2,u=x?4:i===a.floor?0:i===a.ceiling?3:M,[w,A,F]=s[u],P=i===a.wreck,S=P?"wreck":w,f=P?6:u+1,D=b.getAttribute("position"),h=new je(new Float32Array(D.count*2),2),_={uMin:1,vMin:1,uMax:0,vMax:0};for(let C=0;C<D.count;++C){n.fromBufferAttribute(D,C).applyMatrix4(c.matrixWorld);let y=u===1||u===2?(n.y-o.bottom)/(o.top-o.bottom):u===3&&o.arched?.5+Math.asin(ge.clamp(n.x/o.vaultX,-1,1))/Math.PI:.5+.5*n.x/(u===0||x?o.floorX:o.vaultX);if(u===3&&l&&(y=l.unit(y)),i===a.catwalk){const V=(n.x<0?n.x+12:12-n.x)/(5+20/o.texelsPerMetre);y=n.x<0?V:1-V}if(x&&(y<-1e-4||y>1.0001))throw new RangeError("Out-of-sheet upper deck: "+c.name);const k=ge.lerp(A,F,ge.clamp(y,0,1)),B=.5+(P?-10:i===a.bridge?10:0)/1024+v*ge.clamp(n.z/o.halfZ,-1,1);h.setXY(C,k,B),_.uMin=Math.min(_.uMin,k),_.uMax=Math.max(_.uMax,k),_.vMin=Math.min(_.vMin,B),_.vMax=Math.max(_.vMax,B)}b.setAttribute("uv1",h),c.userData.giChart=f,t.push({id:S,meshName:c.name,chartId:f,rect:_})}),t}function Ga(e,a){const o=Pa[e];if(!o)throw new RangeError("Unknown local surface library: "+e);const n=e==="03_parkovaya",t=[],l=[],s=[],v=typeof document>"u"?null:new qe,c=a?.station?.graniteFloor?.map?.anisotropy||4,i=(S,f,D=0)=>{let h;return v?s.push(new Promise((_,C)=>{h=v.load(S,()=>_(),void 0,()=>C(new Error("Missing local map: "+S)))})):h=new Kt,h.name=S,h.colorSpace=f?Ke:xe,D&&(h.wrapS=h.wrapT=Fe,h.repeat.set(1/D,1/D)),h.anisotropy=Math.min(8,c),t.push(h),h},x=(S,f)=>{const D="./surface/"+S,h=i(D+"-r.webp",!1,f);return{map:i(D+".webp",!0,f),normalMap:i(D+"-n.webp",!1,f),roughnessMap:h,metalnessMap:h,aoMap:h,aoMapIntensity:.77,normalScale:new J(.74,.74),metalness:1,roughness:1}},b=e==="05_vostok",M=e==="04_uzlovaya",u=x(o.surfaces[0],b?4.5:3.6),w=M&&a?.station?.tunnelTubing,A=w?.map?{map:w.map,normalMap:w.normalMap,roughnessMap:w.roughnessMap,metalnessMap:w.metalnessMap,aoMap:w.aoMap,aoMapIntensity:.77,metalness:.76,roughness:1}:x(o.surfaces[1],b?3.6:n?1.55:1.32),F=(S,f,D={})=>{const h=new ce({...S,...D});return f==="chart"&&(h.defines.USE_UV1=""),Ne(h,{giMode:f,sharedUniforms:a?.sharedUniforms,ormMap:!0,antiTiling:!0,grimeStrength:.34,puddleWetness:S===u}),l.push(h),h},P={floor:F(u,"chart",b?{color:12568008}:{}),wall:F(b?A:u,"chart"),ceiling:F(b||M?A:u,"chart",{side:se}),concrete:F(b?A:u,"probe"),detail:F(b?u:A,"probe",n?{side:se}:{}),stamp:S=>Ba(S,P,o),get bytes(){return t.reduce((S,f)=>S+(f.image?.width||0)*(f.image?.height||0)*16/3,0)},dispose(){for(const S of l)S.dispose();for(const S of t)S.dispose();t.length=l.length=0}};M&&(P.pier=P.concrete,P.bridge=F(u,"chart",{color:13415836}),P.wreck=F(A,"chart",{color:11976896})),b&&(P.catwalk=F(A,"chart",{color:11843513}));for(const[S,f]of Object.entries(o.art)){const D=i("./art/"+e+"/"+f+".webp",!0),h=new ce({map:D,roughness:.68,metalness:.08,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,emissiveMap:D,emissive:16777215,emissiveIntensity:S==="sign"?.16:.065});We(h,a?.sharedUniforms,.82),l.push(h),P[S]=h}return P.ready=Promise.all(s),P}export{za as Q,Ra as a,rt as b,Wa as c,Ga as d,We as e,Ia as f,Ne as g,La as h,Aa as i,Fa as j,Ea as l};
