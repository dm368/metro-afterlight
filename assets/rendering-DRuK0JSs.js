import{T as at,D as Fe,R as rt,U as He,N as he,L as ce,C as ue,a as ot,b as ze,V as R,c as oe,d as J,e as St,M as pe,f as Me,S as nt,g as We,h as Mt,i as se,F as Dt,j as lt,O as st,k as ie,l as Ae,m as it,P as Ie,B as Pt,n as Xe,A as ut,o as Tt,p as Ct,q as Bt,r as Et,s as Ze,W as Lt,H as _t,t as je,G as At,u as zt,v as kt,I as Ft,w as ct,x as Wt,Q as qe,E as It,y as Gt}from"./engine-3iYWbElK.js";import{e as Rt}from"./assetManager-Ck1ZpEaJ.js";async function Ke(e,o){const c=await fetch(e,{signal:o});if(!c.ok)throw new Error(`Failed to fetch GI asset ${e}: HTTP ${c.status}`);const i=new Uint8Array(await c.arrayBuffer());if(!(i.byteLength>=2&&i[0]===31&&i[1]===139))return i;if(typeof DecompressionStream>"u")throw new Error('Browser does not support DecompressionStream("gzip")');const v=new DecompressionStream("gzip"),n=new Blob([i]).stream().pipeThrough(v),g=await new Response(n).arrayBuffer();return o?.throwIfAborted(),new Uint8Array(g)}function $e(e,o){return new Promise((c,i)=>{e.load(o,t=>{t.flipY=!1,t.colorSpace=he,t.minFilter=ce,t.magFilter=ce,t.generateMipmaps=!1,t.wrapS=ue,t.wrapT=ue,t.needsUpdate=!0,c(t)},void 0,t=>i(new Error(`Failed to load GI texture ${o}: ${t?.message||t}`)))})}function Ut(e,o,c=document.baseURI){const i=/^(?:\.\/)?light\//.test(e)?c:new URL(o,c);return new URL(e,i).href}async function va(e="./light/charts.json",{signal:o}={}){const c=await fetch(e,{signal:o});if(!c.ok)throw new Error(`Failed to load GI manifest ${e}: HTTP ${c.status}`);const i=await c.json(),t=new at,v=i.files||{},n=D=>Ut(D,e),{atlasWidth:g,atlasHeight:m,probeVolume:u}=i;if(!u||![g,m,...u.dims??[]].every(D=>Number.isInteger(D)&&D>0)||u.dims?.length!==3||![u.min,u.max].every(D=>D?.length===3&&D.every(Number.isFinite))||u.max.some((D,w)=>D<=u.min[w]))throw new Error("Invalid GI atlas or probe volume bounds");const[x,S,y]=u.dims,[f,b,U]=u.texDims??[x*6,S,y];if(f!==x*6||b!==S||U!==y)throw new Error("Invalid dimensions for the six-axis GI probe volume");const G=await Promise.allSettled([$e(t,n(v.irradiance||"irradiance.webp")),$e(t,n(v.specular||"specular.webp")),Ke(n(v.contactAo||"contact.bin.gz"),o),Ke(n(v.probeVolume||"volume.bin.gz"),o)]),[L,B,p,z]=G.map(D=>D.value);try{o?.throwIfAborted();const D=G.find(w=>w.status==="rejected");if(D)throw D.reason;for(const w of[L,B])if(w.image.width!==g||w.image.height!==m)throw new Error("GI lightmap dimensions do not match the manifest");if(p.byteLength!==g*m)throw new Error("GI contact AO atlas size mismatch");if(z.byteLength!==f*b*U*4)throw new Error("GI probe volume size mismatch")}catch(D){throw L?.dispose(),B?.dispose(),D}const E=new Fe(p,g,m,rt,He);E.flipY=!1,E.colorSpace=he,E.minFilter=ce,E.magFilter=ce,E.generateMipmaps=!1,E.wrapS=ue,E.wrapT=ue,E.unpackAlignment=1,E.needsUpdate=!0;const F=new ot(z,f,b,U);F.format=ze,F.type=He,F.colorSpace=he,F.minFilter=ce,F.magFilter=ce,F.generateMipmaps=!1,F.wrapS=ue,F.wrapT=ue,F.wrapR=ue,F.unpackAlignment=1,F.needsUpdate=!0;const _=g*m*4+g*m*4+g*m*1+f*b*U*4;let h=!1;return{manifest:i,irradianceMap:L,specularMap:B,contactAoMap:E,probeVolume:F,irradianceScale:i.irradianceScale??4,specularScale:i.specularScale??4,probeScale:u.scale??4,probeMin:new R(...u.min),probeMax:new R(...u.max),probeDims:new R(...u.dims),vramBytes:_,vramMB:_/(1024*1024),dispose(){h||(h=!0,L.dispose(),B.dispose(),E.dispose(),F.dispose())}}}const xe=8;let Ce=null,Be=null,ve=null;function mt(){return Ce||(Ce=new Fe(new Uint8Array([0,0,0,255]),1,1,ze),Ce.colorSpace=he,Ce.needsUpdate=!0,Be=new Fe(new Uint8Array([255]),1,1,rt),Be.colorSpace=he,Be.unpackAlignment=1,Be.needsUpdate=!0,ve=new ot(new Uint8Array([0,0,0,255]),1,1,1),ve.format=ze,ve.type=He,ve.colorSpace=he,ve.unpackAlignment=1,ve.needsUpdate=!0),{black2D:Ce,whiteAo2D:Be,black3D:ve}}function ft(e=[]){const o=mt(),c={uPuddleZones:{value:Array.from({length:xe},()=>new oe(0,0,1,1))},uPuddleCount:{value:0},uPuddleOutline:{value:Array.from({length:xe*8},()=>new oe(1,1,1,1))},uFloorLevels:{value:new J},uVaultBox:{value:new oe},uVaultShape:{value:new oe},uNorthGuard:{value:new oe},uSouthGuard:{value:new oe},uPortal:{value:new oe},uDampness:{value:new R},uContactProfile:{value:new R},uRunoffCenter:{value:new J},uBreachRunoff:{value:!1},uCabCenter:{value:new R},uCabReturn:{value:new R},uGiEnabled:{value:1},uGiLoaded:{value:0},uGiIntensity:{value:1.12},uIrradianceMap:{value:o.black2D},uSpecularMap:{value:o.black2D},uContactAoMap:{value:o.whiteAo2D},uProbeVolume:{value:o.black3D},uIrradianceScale:{value:1},uSpecularScale:{value:1},uProbeScale:{value:1},uProbeMin:{value:new R},uProbeMax:{value:new R(1,1,1)},uProbeDims:{value:new R(1,1,1)}};return pt(c,null),dt(c,e),c}function pt(e,o){const{platformY:c=0,trackBedY:i=c,vault:t,breach:v,dampness:n,contactAO:g}=o??{};if(e.uFloorLevels.value.set(c,i),t){e.uVaultBox.value.set(t.halfLength,t.halfWidth,t.wallX,t.columnRowX),e.uVaultShape.value.set(t.springY,t.centralApexY-t.springY,t.sideApexY-t.springY,t.tunnelMaxY);const{north:m,south:u}=t;e.uNorthGuard.value.set(m.minZ,m.halfWidth,m.maxY,0),e.uSouthGuard.value.set(u.maxZ,u.halfWidth,u.maxY,u.recessHalfWidth)}else e.uVaultBox.value.set(0,0,0,0),e.uVaultShape.value.set(0,0,0,0),e.uNorthGuard.value.set(0,0,0,0),e.uSouthGuard.value.set(0,0,0,0);if(v){const{centerX:m,centerZ:u,widthX:x,lengthZ:S}=v;e.uPortal.value.set(m-x/2,m+x/2,u-S/2,u+S/2)}else e.uPortal.value.set(0,0,0,0);e.uBreachRunoff.value=!!(o?.breachRunoff&&v),e.uRunoffCenter.value.fromArray(o?.runoffCenter??[v?.centerX??0,v?.centerZ??0]),e.uDampness.value.set(n?.platformHeight??.55,n?.trackHeight??.45,n?.strength??0),e.uContactProfile.value.set(g?.range??.42,g?.floor??.58,g?.underside??.62),e.uCabCenter.value.fromArray(o?.cabReturn?.center??[0,0,0]),e.uCabReturn.value.fromArray(o?.cabReturn?.radiance??[0,0,0])}function Nt(e,o){if(e){if(!o){const c=mt();e.uGiLoaded.value=0,e.uIrradianceMap.value=c.black2D,e.uSpecularMap.value=c.black2D,e.uContactAoMap.value=c.whiteAo2D,e.uProbeVolume.value=c.black3D,e.uProbeMin.value.set(0,0,0),e.uProbeMax.value.set(1,1,1),e.uProbeDims.value.set(1,1,1),e.uIrradianceScale.value=e.uSpecularScale.value=e.uProbeScale.value=1;return}e.uIrradianceMap.value=o.irradianceMap,e.uSpecularMap.value=o.specularMap,e.uContactAoMap.value=o.contactAoMap,e.uProbeVolume.value=o.probeVolume,e.uIrradianceScale.value=o.irradianceScale,e.uSpecularScale.value=o.specularScale,e.uProbeScale.value=o.probeScale,e.uProbeMin.value.copy(o.probeMin),e.uProbeMax.value.copy(o.probeMax),e.uProbeDims.value.copy(o.probeDims),e.uGiLoaded.value=1}}function dt(e,o=[]){if(!e?.uPuddleZones?.value)return;const c=e.uPuddleZones.value,i=Array.isArray(o)?o:[],t=Math.min(xe,i.length);for(let v=0;v<t;v++){const n=i[v],g=Number.isFinite(n?.centerX)?n.centerX:0,m=Number.isFinite(n?.centerZ)?n.centerZ:0,u=Math.max(.05,Number.isFinite(n?.radiusX)?n.radiusX:1),x=Math.max(.05,Number.isFinite(n?.radiusZ)?n.radiusZ:1);c[v].set(g,m,u,x);for(let S=0;S<32;S++){const y=n.outline?.[S];e.uPuddleOutline.value[v*8+(S>>2)].setComponent(S&3,Number.isFinite(y)?y:1)}}for(let v=t;v<xe;v++)c[v].set(0,0,1,1);e.uPuddleCount.value=t}function Oe(e,o={}){const{ormMap:c=!0,antiTiling:i=!0,dampness:t=!0,puddleWetness:v=!0,trainLivery:n=!1,giMode:g="probe",giStrength:m=1,uvScale:u=1,grimeStrength:x=.3,sharedUniforms:S=ft()}=o,y=g==="chart"?"C":g==="probe"?"P":"N";return e.customProgramCacheKey=()=>`metro_pbr_gi_v2_${c?1:0}${i?1:0}${t?1:0}${v?1:0}${n?1:0}_${y}_${Number(u).toFixed(2)}`,e.userData.metroShaderOptions={ormMap:c,antiTiling:i,dampness:t,puddleWetness:v,trainLivery:n,giMode:g,giStrength:m,uvScale:u,grimeStrength:x},e.onBeforeCompile=f=>{Object.assign(f.uniforms,S),f.uniforms.uGiStrength={value:m},f.uniforms.uUvScale={value:u},f.uniforms.uGrimeStrength={value:x},f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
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
}`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMetroWorldPos;
varying vec3 vMetroWorldNormal;
varying vec2 vMetroUv1;
uniform vec4 uPuddleZones[ ${xe} ];
uniform vec4 uPuddleOutline[ ${xe*8} ];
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

${vt}`),n&&(f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`vec4 metroTrainTex = vec4( 1.0 );
#ifdef USE_MAP
  metroTrainTex = texture2D( map, vMapUv );
#endif`));const b=["#include <color_fragment>","float metroMacroNoise = 0.5;","float metroDampMask = 0.0;","float metroWetMask = 0.0;","float metroContactAo = 1.0;"];n&&b.push(`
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
#endif`),c&&b.push(`
#ifdef USE_AOMAP
  float metroCrevice = texture2D( aoMap, vAoMapUv ).b;
  diffuseColor.rgb *= mix( 1.0, metroCrevice, uGrimeStrength );
#endif`),i&&b.push(`
metroMacroNoise = metroFbm3D( vMetroWorldPos * ( 0.32 * uUvScale ) );
float metroStreak = metroNoise2D( vec2( ( vMetroWorldPos.x + vMetroWorldPos.z * 0.83 ) * 3.5, vMetroWorldPos.y * 0.62 ) );
float metroDirection = 1.0 - smoothstep( 0.28, 0.84, abs( vMetroWorldNormal.y ) );
float metroDrainStain = metroDirection * smoothstep( 0.52, 0.86, metroStreak ) * (1.0 - smoothstep( 0.38, 0.76, metroMacroNoise ));
diffuseColor.rgb *= mix( 0.64, 1.13, smoothstep( 0.08, 0.92, metroMacroNoise ) ) * ( 1.0 - 0.21 * metroDrainStain );`),t&&b.push(`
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
}`),v&&b.push(`
if ( uPuddleCount > 0 && abs( vMetroWorldPos.y - uFloorLevels.x ) < 0.22 && vMetroWorldNormal.y > 0.35 ) {
  float metroEdgeNoise = ( metroFbm2D( vMetroWorldPos.xz * 4.1 + vec2( 5.1, -3.4 ) ) - 0.5 ) * 0.26;
  for ( int i = 0; i < ${xe}; i ++ ) {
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
}`),f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",b.join(`
`));const U=["float roughnessFactor = roughness;"];c?U.push(`
#ifdef USE_ROUGHNESSMAP
  vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
  roughnessFactor *= texelRoughness.r;
#endif`):U.push(`
#ifdef USE_ROUGHNESSMAP
  vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
  roughnessFactor *= texelRoughness.g;
#endif`),i&&U.push("roughnessFactor = clamp( roughnessFactor + ( metroMacroNoise - 0.5 ) * 0.24, 0.04, 1.0 );"),t&&U.push("roughnessFactor *= mix( 1.0, 0.55, metroDampMask );"),v&&U.push("roughnessFactor = min( roughnessFactor, mix(roughnessFactor, 0.39, metroWetMask) );"),f.fragmentShader=f.fragmentShader.replace("#include <roughnessmap_fragment>",U.join(`
`)),c&&(f.fragmentShader=f.fragmentShader.replace("#include <metalnessmap_fragment>",`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
  vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
  metalnessFactor *= texelMetalness.g;
#endif`)),g==="chart"?f.fragmentShader=f.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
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
}`):g==="probe"&&(f.fragmentShader=f.fragmentShader.replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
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
}`));const G=c?"b":"r";f.fragmentShader=f.fragmentShader.replace("#include <aomap_fragment>",`{
  float ambientOcclusion = 1.0;
  #ifdef USE_AOMAP
    ambientOcclusion *= ( texture2D( aoMap, vAoMapUv ).${G} - 1.0 ) * aoMapIntensity + 1.0;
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
}`)},e.needsUpdate=!0,e}function Ge(e,o,c=1){return Oe(e,{ormMap:!1,antiTiling:!1,dampness:!1,puddleWetness:!1,trainLivery:!1,giMode:"probe",giStrength:c,sharedUniforms:o})}const vt=`
// Room / trough guard-band clamping (prevents breach/sky or dark-void light leaks across walls & slabs)
vec3 metroGuardBandPos( vec3 wp, vec3 wn ) {
  vec3 p = wp + wn * 0.16;
  if ( uVaultBox.x <= 0.0 ) return clamp( p, uProbeMin, uProbeMax );
  float ax = abs( wp.x );
  float platform = uFloorLevels.x;
  float track = uFloorLevels.y + 0.14;
  float wall = uVaultBox.z - 0.18;
  if ( abs( wp.z ) < uVaultBox.x ) {
    if ( ax < uVaultBox.y - 0.04 && wp.y > platform - 0.14 ) {
      p.y = max( p.y, platform + 0.16 );
      float uVault = clamp( abs( p.x ) / uVaultBox.w, 0.0, 0.99 );
      float maxVaultY = uVaultShape.x + uVaultShape.y * sqrt( max( 0.0, 1.0 - uVault * uVault ) );
      bool inPortal = p.x > uPortal.x && p.x < uPortal.y && p.z > uPortal.z && p.z < uPortal.w;
      if ( !inPortal ) p.y = min( p.y, maxVaultY - 0.14 );
    } else {
      p.y = max( p.y, track );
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
`,Vt={"./surface/granite_floor.webp":[1024,1024],"./surface/granite_floor-n.webp":[1024,1024],"./surface/granite_floor-r.webp":[1024,1024],"./surface/weathered_wood.webp":[512,512],"./surface/weathered_wood-n.webp":[512,512],"./surface/weathered_wood-r.webp":[512,512],"./surface/safety_strip.webp":[512,512],"./surface/safety_strip-n.webp":[512,512],"./surface/safety_strip-r.webp":[512,512],"./surface/marble_column.webp":[1024,1024],"./surface/marble_column-n.webp":[1024,1024],"./surface/marble_column-r.webp":[1024,1024],"./surface/vault_plaster.webp":[1024,1024],"./surface/vault_plaster-n.webp":[1024,1024],"./surface/vault_plaster-r.webp":[1024,1024],"./surface/wall_tile.webp":[1024,1024],"./surface/wall_tile-n.webp":[1024,1024],"./surface/wall_tile-r.webp":[1024,1024],"./surface/tunnel_tubing.webp":[512,512],"./surface/tunnel_tubing-n.webp":[512,512],"./surface/tunnel_tubing-r.webp":[512,512],"./surface/train_paint.webp":[1024,1024],"./surface/train_paint-n.webp":[1024,1024],"./surface/train_paint-r.webp":[1024,1024],"./surface/rusted_metal.webp":[512,512],"./surface/rusted_metal-n.webp":[512,512],"./surface/rusted_metal-r.webp":[512,512],"./surface/concrete_ballast.webp":[512,512],"./surface/concrete_ballast-n.webp":[512,512],"./surface/concrete_ballast-r.webp":[512,512],"./surface/broken_glass.webp":[512,512],"./surface/broken_glass-n.webp":[512,512],"./surface/broken_glass-r.webp":[512,512],"./art/sign_zarechnaya.webp":[1024,256],"./art/lightbox_exit.webp":[1024,256],"./art/lightbox_no_entry.webp":[1024,256],"./art/metro_map.webp":[1024,1024],"./art/stencil_blast_door.webp":[1024,512],"./art/stencil_warning.webp":[512,512],"./art/graffiti_train.webp":[1024,512],"./art/leak_streaks.webp":[512,1024]};function Ht(e){const i=new Uint8Array(65536);for(let v=0;v<64;v++)for(let n=0;n<256;n++){const g=(v*256+n)*4,u=(n+Math.floor(v*.72))%32<16,x=(Math.imul(n*73856093^v*19349663,668265261)>>>24)/255-.5,S=v<7||v>=57?.72:1,y=Math.max(24,Math.min(200,Math.round((u?30:162)*S+x*16))),f=Math.max(24,Math.min(200,Math.round((u?31:124)*S+x*14))),b=Math.max(24,Math.min(200,Math.round((u?33:42)*S+x*10)));i[g]=y,i[g+1]=f,i[g+2]=b,i[g+3]=255}const t=new Fe(i,256,64,ze);return t.colorSpace=nt,t.wrapS=We,t.wrapT=We,t.generateMipmaps=!0,t.minFilter=Mt,t.magFilter=ce,t.anisotropy=e,t.channel=0,t.needsUpdate=!0,t.userData.vramDims=[256,64],t}function ga(e,o={}){const c=e?.capabilities?.getMaxAnisotropy?.()||4,i=Math.min(8,c),t=o.sharedUniforms||ft(o.puddleZones||[]);let v;const n=new Promise(s=>{v=s});let g=0,m=0;const u=typeof o.onProgress=="function"?o.onProgress:null;let x=!1;const S=()=>{x||(x=!0,v({loaded:m,total:g}))},y=new St(()=>S(),(s,W,O)=>{m=W,g=Math.max(g,O),u?.(W,O)},()=>{}),f=new at(y),b=new Map,U=new Set,G=s=>(U.add(s),s),L=(s,{srgb:W=!0,repeat:O=!0}={})=>{if(b.has(s))return b.get(s);const q=Vt[s]||[512,512],Q=f.load(s,ee=>{ee.image?.width&&ee.image?.height&&(ee.userData.vramDims=[ee.image.width,ee.image.height])});return Q.colorSpace=W?nt:he,Q.wrapS=O?We:ue,Q.wrapT=O?We:ue,Q.anisotropy=i,Q.channel=0,Q.userData.vramDims=q,b.set(s,Q),Q},B=s=>({map:L(`./surface/${s}.webp`,{srgb:!0,repeat:!0}),normalMap:L(`./surface/${s}-n.webp`,{srgb:!1,repeat:!0}),ormMap:L(`./surface/${s}-r.webp`,{srgb:!1,repeat:!0})}),p={graniteFloor:B("granite_floor"),safetyStrip:B("safety_strip"),marbleColumn:B("marble_column"),vaultPlaster:B("vault_plaster"),wallTile:B("wall_tile"),tunnelTubing:B("tunnel_tubing"),trainPaint:B("train_paint"),rustedMetal:B("rusted_metal"),concreteBallast:B("concrete_ballast"),brokenGlass:B("broken_glass"),weatheredWood:B("weathered_wood")},z=(s,W,O=W)=>{for(const q of Object.values(s))q.repeat.set(1/W,1/O)};z(p.graniteFloor,3),z(p.wallTile,2.4),z(p.marbleColumn,1.65,1.84),z(p.vaultPlaster,3.8,4.3),z(p.trainPaint,2.4,2);const E={signZarechnaya:L("./art/sign_zarechnaya.webp",{srgb:!0,repeat:!1}),lightboxExit:L("./art/lightbox_exit.webp",{srgb:!0,repeat:!1}),lightboxNoEntry:L("./art/lightbox_no_entry.webp",{srgb:!0,repeat:!1}),metroMap:L("./art/metro_map.webp",{srgb:!0,repeat:!1}),stencilBlastDoor:L("./art/stencil_blast_door.webp",{srgb:!0,repeat:!1}),stencilWarning:L("./art/stencil_warning.webp",{srgb:!0,repeat:!1}),graffitiTrain:L("./art/graffiti_train.webp",{srgb:!0,repeat:!1}),leakStreaks:L("./art/leak_streaks.webp",{srgb:!0,repeat:!1})},F=Ht(i);b.set("__procedural_hazard_stripe__",F);const _=(s,W={},O={})=>{const q=new pe({map:s.map,normalMap:s.normalMap,roughnessMap:s.ormMap,metalnessMap:s.ormMap,aoMap:s.ormMap,aoMapIntensity:.78,roughness:1,metalness:1,...O});return Oe(q,{ormMap:!0,antiTiling:!0,dampness:!0,puddleWetness:!0,giMode:"probe",sharedUniforms:t,...W}),G(q)},h=(s,W={},O={})=>{const q=new pe({normalMap:s.normalMap,roughnessMap:s.ormMap,metalnessMap:s.ormMap,aoMap:s.ormMap,aoMapIntensity:.75,roughness:1,metalness:1,...W});return Oe(q,{ormMap:!0,antiTiling:!1,dampness:!1,puddleWetness:!1,giMode:"probe",sharedUniforms:t,...O}),G(q)},D=(s,W={})=>{const O=new pe({map:s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,alphaTest:.02,roughness:.76,metalness:.04,...W});return Ge(O,t,.92),G(O)},w=(s={},W=1)=>{const O=new pe(s);return Ge(O,t,W),G(O)},M={graniteFloor:_(p.graniteFloor,{grimeStrength:.49,giMode:"chart"}),safetyStrip:_(p.safetyStrip,{grimeStrength:.34,giMode:"chart"}),platformEdgeWall:_(p.concreteBallast,{grimeStrength:.36,giMode:"chart"},{color:10133670}),trackBed:_(p.concreteBallast,{grimeStrength:.38,giMode:"chart"}),marbleColumn:_(p.marbleColumn,{grimeStrength:.43,giMode:"probe"},{roughness:1.18,normalScale:new J(.68,.68)}),granitePlinth:_(p.graniteFloor,{grimeStrength:.34,giMode:"probe"},{color:10264741}),bronzeTrim:h(p.rustedMetal,{color:8809544,roughness:.86,metalness:1},{antiTiling:!0,grimeStrength:.25}),vaultPlaster:_(p.vaultPlaster,{grimeStrength:.47,giMode:"chart"},{shadowSide:se,normalScale:new J(.74,.74)}),vaultRib:_(p.vaultPlaster,{grimeStrength:.34,giMode:"probe"},{color:14210252}),outerTiledWall:_(p.wallTile,{grimeStrength:.46,giMode:"chart"}),outerTiledWallProbe:_(p.wallTile,{grimeStrength:.46,giMode:"probe"}),breachConcrete:_(p.concreteBallast,{grimeStrength:.36,giMode:"probe"},{color:12762290}),rustedIron:_(p.rustedMetal,{grimeStrength:.34,giMode:"probe"}),steelRail:h(p.rustedMetal,{color:7764610,roughness:.6,metalness:1},{antiTiling:!0,grimeStrength:.22}),sleeperWood:h(p.concreteBallast,{color:6048314,roughness:1,metalness:.08},{antiTiling:!0,dampness:!0,grimeStrength:.3}),thirdRailWood:h(p.concreteBallast,{color:8020550,roughness:1,metalness:.08},{antiTiling:!0,grimeStrength:.28}),tunnelTubing:_(p.tunnelTubing,{grimeStrength:.3,giMode:"probe",giStrength:1.15},{shadowSide:se,metalness:.76}),blastDoorSteel:_(p.rustedMetal,{grimeStrength:.3,giMode:"probe"},{color:13687522,roughness:.86}),rubberGasket:w({color:2237479,roughness:.92,metalness:.02}),hazardStripe:h(p.rustedMetal,{map:F,roughness:.92,metalness:.22},{antiTiling:!0,grimeStrength:.25}),vestibuleWall:_(p.vaultPlaster,{grimeStrength:.32,giMode:"probe"},{color:13028047}),vineOrganic:w({color:3095334,roughness:.9,metalness:0,side:se}),redLampGlow:G(new pe({color:5574924,emissive:14231068,emissiveIntensity:1.55,roughness:.3})),sconceGlow:G(new pe({color:9069627,emissive:16749117,emissiveIntensity:2.2,roughness:.25})),blastDoorStencil:D(E.stencilBlastDoor,{roughness:.78,metalness:.02})},V=(s=1,W=1)=>_(p.trainPaint,{antiTiling:!0,dampness:!1,puddleWetness:!1,trainLivery:!0,grimeStrength:.43},{vertexColors:!0,roughness:s,metalness:W}),H=w({vertexColors:!0,roughness:.85,metalness:.12,side:se},.58),Z=H.onBeforeCompile,C=H.customProgramCacheKey;H.customProgramCacheKey=()=>C.call(H)+"_cab_soft_return",H.onBeforeCompile=function(s,W){Z.call(this,s,W),s.fragmentShader=`uniform vec3 uCabCenter;
uniform vec3 uCabReturn;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      // A low bounced return on actual recessed cabin surfaces, never on the pane.
      // Vary apparent depth by the position and facing of the material being shaded.
      vec3 cabDelta = (vMetroWorldPos - uCabCenter) / vec3(0.92, 0.91, 1.88);
      float cabReturn = 1.0 - smoothstep(0.12, 1.90, dot(cabDelta,cabDelta));
      float cabFacing = 0.33 + 0.67 * max(0.0, dot(normalize(vMetroWorldNormal), vec3(0.88, 0.30, -0.22)));
      totalEmissiveRadiance += diffuseColor.rgb * uCabReturn * cabReturn * cabFacing;
    `)};const K={leftUndercarriage:h(p.rustedMetal,{vertexColors:!0,roughness:1,metalness:.85},{antiTiling:!0}),leftLower:V(1,1),leftUpper:V(1,1),leftTrim:h(p.rustedMetal,{vertexColors:!0,roughness:.73,metalness:.89,normalScale:new J(.34,.34)}),leftInterior:H,leftGlass:h(p.brokenGlass,{map:p.brokenGlass.map,vertexColors:!0,roughness:1,metalness:1,transparent:!0,opacity:.78,side:se}),leftCabGlass:h(p.brokenGlass,{map:p.brokenGlass.map,emissiveMap:p.brokenGlass.map,emissive:7506578,emissiveIntensity:.16,vertexColors:!0,roughness:.86,metalness:.48,normalScale:new J(.38,.38),transparent:!0,opacity:.54,depthWrite:!1,side:Dt}),rightUndercarriage:h(p.rustedMetal,{vertexColors:!0,roughness:1,metalness:.8},{antiTiling:!0}),rightLower:V(1,1),rightUpper:V(1,1),rightTrim:h(p.rustedMetal,{vertexColors:!0,roughness:.73,metalness:.89,normalScale:new J(.34,.34)}),rightInterior:w({vertexColors:!0,roughness:.9,metalness:.08,side:se},.68),rightGlass:h(p.brokenGlass,{map:p.brokenGlass.map,vertexColors:!0,roughness:1,metalness:1,transparent:!0,opacity:.82,side:se}),instMetalMat:h(p.rustedMetal,{roughness:1,metalness:.9}),instRubberMat:w({roughness:.88,metalness:.08}),instChromeMat:w({roughness:.28,metalness:.82}),trainGraffiti:D(E.graffitiTrain,{roughness:.82,metalness:.02}),warningStencil:D(E.stencilWarning,{roughness:.74,metalness:.06})},d={castIron:h(p.rustedMetal,{color:3883078,roughness:1,metalness:1}),weatheredWood:_(p.weatheredWood,{grimeStrength:.46,giMode:"probe",puddleWetness:!1},{normalScale:new J(.58,.84)}),cabinetSteel:h(p.rustedMetal,{color:4937810,roughness:.92,metalness:.85}),copperWire:w({color:8013868,roughness:.48,metalness:.55}),galvanizedDuct:h(p.rustedMetal,{color:8028806,roughness:.72,metalness:1}),rubblePlaster:h(p.vaultPlaster,{map:p.vaultPlaster.map,color:11841188,roughness:1,metalness:1}),rebarRust:h(p.rustedMetal,{map:p.rustedMetal.map,roughness:1,metalness:1}),backpackFabric:w({color:4738362,roughness:.9,metalness:.02}),coneOrange:w({color:10241309,roughness:.6,metalness:.04}),coneStripe:w({color:10198425,roughness:.46,metalness:.08}),exitSignFace:w({map:E.lightboxExit,emissiveMap:E.lightboxExit,emissive:new Me(16760181),emissiveIntensity:.82,roughness:.3,metalness:.05},.5),noEntrySignFace:w({map:E.lightboxNoEntry,emissiveMap:E.lightboxNoEntry,emissive:new Me(8938562),emissiveIntensity:.28,roughness:.42,metalness:.05},.7),enamelSignFace:w({map:E.signZarechnaya,roughness:.32,metalness:.18}),metroMapFace:w({map:E.metroMap,roughness:.58,metalness:.02}),crackedGlass:h(p.brokenGlass,{map:p.brokenGlass.map,color:12767188,roughness:1,metalness:1,transparent:!0,opacity:.62,side:se}),barricadeHazard:h(p.rustedMetal,{map:F,roughness:.92,metalness:.12}),warningStencil:D(E.stencilWarning,{roughness:.74,metalness:.06}),trainGraffiti:D(E.graffitiTrain,{roughness:.82,metalness:.02}),leakStreaks:D(E.leakStreaks,{roughness:.42,metalness:.02,alphaTest:.01})},P={concrete_chunks:h(p.concreteBallast,{color:16777215,roughness:1,metalness:.06}),wall_tiles:h(p.wallTile,{color:16777215,roughness:1,metalness:.12}),glass_shards:h(p.brokenGlass,{map:p.brokenGlass.map,color:16777215,roughness:1,metalness:1,transparent:!0,opacity:.78}),paper_leaves:w({color:16777215,roughness:.88,metalness:0,side:se}),bolts_gravel:h(p.rustedMetal,{color:16777215,roughness:1,metalness:.55})};let $=0;const ne=()=>{let s=$;for(const W of b.values())s+=Rt(W);return s},le=()=>ne()/(1024*1024),be=()=>$/(1024*1024),j=s=>{dt(t,s)},me=s=>{pt(t,s),s||j([])},de=s=>{t.uGiEnabled.value=s?1:0},ye=s=>{Nt(t,s),$=s?.vramBytes||0},De=()=>{ye(null),me(null);for(const s of U)s.dispose();U.clear();for(const s of b.values())s.dispose();b.clear(),k.clear()},Pe=()=>{let s=0,W=0;for(const[O,q]of b.entries())O.startsWith("__")||(s++,q.image&&(q.image.naturalWidth>0||q.image.width>0)&&W++);return{uploaded:W,total:s}},k=new Set(b.values());return{ownsMaterial:s=>U.has(s),ownsTexture:s=>k.has(s),setStationProfile:me,station:M,trains:K,props:d,debris:P,sharedUniforms:t,ready:n,setPuddleZones:j,setGiEnabled:de,setBakedGI:ye,getTextureVramBytes:ne,getTextureVramMB:le,getGiVramMB:be,getTextureLoadStats:Pe,dispose:De}}function Ot(e){let o=e>>>0;return function(){o|=0,o=o+1831565813|0;let i=Math.imul(o^o>>>15,1|o);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const gt={centerX:0,centerZ:0,widthX:0,lengthZ:0,ceilingY:0,shaftTopY:0};function Yt(e,o,c,i){const t=o??gt,{count:v,seed:n,min:g,max:m,beamFraction:u=0,sunTint:x,skyTint:S}=i,y=Ot(n),f=new Float32Array(v*3),b=new Float32Array(v*4),U=e.x/Math.max(.1,e.y),G=e.z/Math.max(.1,e.y);for(let h=0;h<v;h++){const D=o&&h<Math.floor(v*u);let w,M,V;if(D){M=c+.16+y()*Math.max(0,t.shaftTopY-c-2.6);const H=t.ceilingY-M,Z=t.widthX*.62+.55,C=t.lengthZ*.62+.65;w=t.centerX-H*U+(y()*2-1)*Z,V=t.centerZ-H*G+(y()*2-1)*C}else w=g[0]+y()*(m[0]-g[0]),M=g[1]+y()*(m[1]-g[1]),V=g[2]+y()*(m[2]-g[2]);f[h*3]=w,f[h*3+1]=M,f[h*3+2]=V,b[h*4]=y()*Math.PI*2,b[h*4+1]=.55+y()*.9,b[h*4+2]=.38+Math.pow(y(),2.45)*1.27,b[h*4+3]=.3+Math.pow(y(),2.1)*.78}const L=new Pt;L.setAttribute("position",new Xe(f,3)),L.setAttribute("aSeed",new Xe(b,4));const B=t.centerX-t.widthX*.5,p=t.centerX+t.widthX*.5,z=t.centerZ-t.lengthZ*.5,E=t.centerZ+t.lengthZ*.5,F=new ie({transparent:!0,depthWrite:!1,depthTest:!0,blending:ut,toneMapped:!1,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uEnabled:{value:1},uDaylight:{value:o?1:0},uFloorY:{value:c},uSunTint:{value:new R(...x??[1,1,1])},uSkyTint:{value:new R(...S??[1,1,1])},uSunDir:{value:e.clone()},uBreachBounds:{value:new oe(B,p,z,E)},uCeilingY:{value:t.ceilingY},uShaftTopY:{value:t.shaftTopY},uFlashlightOn:{value:0},uFlashlightPos:{value:new R},uFlashlightDir:{value:new R(0,0,-1)}},vertexShader:`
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
    `}),_=new Tt(L,F);return _.name="BreachDustMotes",_.frustumCulled=!1,_.renderOrder=15,{points:_,material:F,geometry:L}}function Xt(e,o,c={}){let t=c.enabled!==void 0?!!c.enabled:!0,v=!1;const{profile:n={}}=c,{portal:g,particles:m,columns:u,floorY:x=0}=n,S=new R(...n.sunDirection??[0,1,0]).normalize(),y=g??gt,f=m?.count>0?Yt(S,g,x,m):null;f&&(f.points.visible=t,o.add(f.points));const b=new lt,U=new st(-1,1,1,-1,0,1),G=y.centerX-y.widthX*.5,L=y.centerX+y.widthX*.5,B=y.centerZ-y.lengthZ*.5,p=y.centerZ+y.lengthZ*.5,z=new ie({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tColor:{value:null},tDepth:{value:null},uResolution:{value:new J(1,1)},uTime:{value:0},uShaftsEnabled:{value:t&&g?1:0},uFloorY:{value:x},uColumns:{value:new R(u?.rowX??0,u?.spacing??0,u?.topY??0)},uLattice:{value:!!n.lattice},uBeamColor:{value:new R(...n.beamColor??[1,1,1])},uSkyColor:{value:new R(...n.skyColor??[1,1,1])},uIntensity:{value:n.intensity??.066},uCameraPos:{value:new R},uCameraForward:{value:new R(0,0,-1)},uInvProjection:{value:new Ae},uCameraWorldMatrix:{value:new Ae},uCameraNear:{value:.08},uCameraFar:{value:120},uSunDir:{value:S.clone()},uBreachBounds:{value:new oe(G,L,B,p)},uCeilingY:{value:y.ceilingY},uShaftTopY:{value:y.shaftTopY}},vertexShader:`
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
    `}),E=new it(new Ie(2,2),z);E.frustumCulled=!1,b.add(E);const F=new R,_=new R,h=new R;function D(C,K,d=1){f&&(f.material.uniforms.uPixelRatio.value=Math.max(.65,d)),z.uniforms.uResolution.value.set(Math.max(1,Math.floor(C)),Math.max(1,Math.floor(K)))}function w(C,K,d=!1){z.uniforms.uTime.value=C,f&&(f.material.uniforms.uTime.value=C,f.material.uniforms.uFlashlightOn.value=d?1:0,d&&K&&(K.getWorldPosition(_),K.getWorldDirection(h),f.material.uniforms.uFlashlightPos.value.copy(_),f.material.uniforms.uFlashlightDir.value.copy(h)))}function M(C,K,d,P,$,ne){z.uniforms.tColor.value=C,z.uniforms.tDepth.value=K,z.uniforms.uResolution.value.set(d,P),$.updateMatrixWorld(),$.getWorldPosition(z.uniforms.uCameraPos.value),$.getWorldDirection(F),z.uniforms.uCameraForward.value.copy(F),z.uniforms.uInvProjection.value.copy($.projectionMatrixInverse),z.uniforms.uCameraWorldMatrix.value.copy($.matrixWorld),z.uniforms.uCameraNear.value=$.near,z.uniforms.uCameraFar.value=$.far,e.setRenderTarget(ne||null),e.render(b,U)}function V(C){return t=!!C,z.uniforms.uShaftsEnabled.value=t&&g?1:0,f&&(f.points.visible=t),t}function H(){return v?0:E.geometry.index.array.byteLength+Object.values(E.geometry.attributes).reduce((C,K)=>C+K.array.byteLength,0)}function Z(){v||(v=!0,z.uniforms.tColor.value=z.uniforms.tDepth.value=null,z.dispose(),E.geometry.dispose(),b.remove(E),f&&(f.geometry.dispose(),f.material.dispose(),f.points.removeFromParent()))}return{dustMotes:f?.points??null,resize:D,update:w,renderPass:M,setEnabled:V,isEnabled:()=>t,getVramBytes:H,disposeStation:Z,dispose:Z}}const ha={performance:{scale:.65,label:"Performance"},balanced:{scale:.85,label:"Balanced"},native:{scale:1,label:"Native"},ultra:{scale:1.25,label:"Ultra"}},Se=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4( position.xy, 0.0, 1.0 );
  }
`,Zt=`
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
`,jt=`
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
`,qt=`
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
`,Kt=`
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
`,$t=`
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
`,Qt=`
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
`;function re(e,o,{withDepth:c=!1,name:i=""}={}){const t={type:_t,format:ze,minFilter:ce,magFilter:ce,depthBuffer:c,stencilBuffer:!1,generateMipmaps:!1};if(c){const n=new Ct(e,o);n.type=Bt,n.format=Et,n.minFilter=Ze,n.magFilter=Ze,t.depthTexture=n}const v=new Lt(e,o,t);return v.texture.name=i,v}function xa(e,o,c={}){let i=1,t=1,v=!1;const n={exposureEV:Number.isFinite(c.exposureEV)?c.exposureEV:0,bodycamLens:Number.isFinite(c.bodycamLens)?c.bodycamLens:.85,sharpness:Number.isFinite(c.sharpness)?c.sharpness:.9,bloomStrength:Number.isFinite(c.bloomStrength)?c.bloomStrength:.24,hdrOutput:!!c.hdrOutput};let g=!0,m=null,u=null,x=null,S=null,y=null,f=null,b=null;const U=re(64,64,{name:"AutoExposureLum64"}),G=[re(1,1,{name:"AutoExposureAdaptA"}),re(1,1,{name:"AutoExposureAdaptB"})];let L=0;{const k=new Me;e.getClearColor(k);const s=e.getClearAlpha();e.setClearColor(new Me(1.15,.2,1.15),1);for(const W of G)e.setRenderTarget(W),e.clear();e.setRenderTarget(null),e.setClearColor(k,s)}function B(){m&&(m.depthTexture?.dispose(),m.dispose(),m=null),u&&(u.dispose(),u=null);for(const k of[x,S,y,f,b])k?.dispose();x=S=y=f=b=null}function p(k,s){B(),i=Math.max(2,Math.floor(k)),t=Math.max(2,Math.floor(s));const W=Math.max(2,Math.ceil(i/2)),O=Math.max(2,Math.ceil(t/2)),q=Math.max(2,Math.ceil(i/4)),Q=Math.max(2,Math.ceil(t/4)),ee=Math.max(2,Math.ceil(i/8)),we=Math.max(2,Math.ceil(t/8));m=re(i,t,{withDepth:!0,name:"SceneHDR16"}),u=re(i,t,{name:"CompositeHDR16"}),u.depthBuffer=!0,x=re(W,O,{name:"Bloom0_HalfDown"}),S=re(q,Q,{name:"Bloom1_QuarterDown"}),y=re(ee,we,{name:"Bloom2_EighthDown"}),f=re(q,Q,{name:"Bloom3_QuarterUp"}),b=re(W,O,{name:"Bloom4_HalfUp"})}const z=new Ie(2,2),E=new st(-1,1,1,-1,0,1),F=new ie({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tInput:{value:null},uTexelSize:{value:new J(1/1280,1/800)}},vertexShader:Se,fragmentShader:Zt}),_=new ie({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tLum:{value:U.texture},tPrevAdapt:{value:G[0].texture},uDt:{value:.016},uSnap:{value:1}},vertexShader:Se,fragmentShader:jt}),h=new ie({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tInput:{value:null},uTexelSize:{value:new J(1/1280,1/800)},uThreshold:{value:.88},uKnee:{value:.56}},vertexShader:Se,fragmentShader:qt}),D=new ie({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tInput:{value:null},uTexelSize:{value:new J(1/640,1/400)}},vertexShader:Se,fragmentShader:Kt}),w=new ie({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tLow:{value:null},tHigh:{value:null},uTexelSize:{value:new J(1/160,1/100)},uRadius:{value:1.55},uScatter:{value:.62}},vertexShader:Se,fragmentShader:$t}),M=new ie({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tScene:{value:null},tBloom:{value:null},tAdapt:{value:G[0].texture},uResolution:{value:new J(1280,800)},uTime:{value:0},uExposureEV:{value:n.exposureEV},uBodycamLens:{value:n.bodycamLens},uSharpness:{value:n.sharpness},uBloomStrength:{value:n.bloomStrength},uSurvival:{value:new oe(0,0,0,0)},uHdrOutput:{value:n.hdrOutput?1:0}},vertexShader:Se,fragmentShader:Qt}),V=new it(z,M);V.frustumCulled=!1;const H=new lt;H.add(V);function Z(k,s){V.material=k,e.setRenderTarget(s),e.render(H,E)}const C=new J;e.getDrawingBufferSize(C),p(C.x||window.innerWidth,C.y||window.innerHeight);function K(k,s){if(v)return;const W=Math.max(2,Math.floor(k)),O=Math.max(2,Math.floor(s));W===i&&O===t&&m||(p(W,O),M.uniforms.uResolution.value.set(i,t),o&&o.resize(i,t,i/Math.max(1,window.innerWidth)))}let d=null;function P(k){o=k,o?.resize(i,t,i/Math.max(1,window.innerWidth)),$()}function $(){g=!0}function ne(k,s,W=.016,O=0,q=null){if(v||!m)return;if(e.setRenderTarget(m),e.clear(),e.render(k,s),(o??(d??=Xt(e,null,{enabled:!1}))).renderPass(m.texture,m.depthTexture,i,t,s,u),q?.scene){const Te=e.autoClear;try{e.autoClear=!1,e.clearDepth(),e.render(q.scene,q.camera??s)}finally{e.autoClear=Te}}const ee=u.texture;F.uniforms.tInput.value=ee,F.uniforms.uTexelSize.value.set(1/i,1/t),Z(F,U);const we=L^1;_.uniforms.tPrevAdapt.value=G[L].texture,_.uniforms.uDt.value=Math.max(.001,Math.min(.2,W)),_.uniforms.uSnap.value=g?1:0,Z(_,G[we]),L=we,g=!1,h.uniforms.tInput.value=ee,h.uniforms.uTexelSize.value.set(1/i,1/t),Z(h,x),D.uniforms.tInput.value=x.texture,D.uniforms.uTexelSize.value.set(1/x.width,1/x.height),Z(D,S),D.uniforms.tInput.value=S.texture,D.uniforms.uTexelSize.value.set(1/S.width,1/S.height),Z(D,y),w.uniforms.tLow.value=y.texture,w.uniforms.tHigh.value=S.texture,w.uniforms.uTexelSize.value.set(1/y.width,1/y.height),w.uniforms.uRadius.value=1.65,w.uniforms.uScatter.value=.65,Z(w,f),w.uniforms.tLow.value=f.texture,w.uniforms.tHigh.value=x.texture,w.uniforms.uTexelSize.value.set(1/f.width,1/f.height),w.uniforms.uRadius.value=1.5,w.uniforms.uScatter.value=.58,Z(w,b),M.uniforms.tScene.value=ee,M.uniforms.tBloom.value=b.texture,M.uniforms.tAdapt.value=G[L].texture,M.uniforms.uResolution.value.set(i,t),M.uniforms.uTime.value=O,M.uniforms.uExposureEV.value=n.exposureEV,M.uniforms.uBodycamLens.value=n.bodycamLens,M.uniforms.uSharpness.value=n.sharpness,M.uniforms.uBloomStrength.value=n.bloomStrength,M.uniforms.uHdrOutput.value=n.hdrOutput?1:0,Z(M,null)}function le(k){M.uniforms.uSurvival.value.set(je.clamp(k?.low||0,0,1),k?.lastStrike?1:0,je.clamp(k?.blood||0,0,1),k?.downed?1:0)}function be(k){return n.exposureEV=Math.max(-2,Math.min(2,Number(k)||0)),n.exposureEV}function j(k){return n.bodycamLens=Math.max(0,Math.min(1,Number(k)||0)),n.bodycamLens}function me(k){return n.sharpness=Math.max(0,Math.min(1.5,Number(k)||0)),n.sharpness}function de(k){return n.hdrOutput=!!k,n.hdrOutput}function ye(){return{width:i,height:t}}function De(){if(!m)return 0;let k=m.width*m.height*12;k+=u.width*u.height*12;for(const s of[x,S,y,f,b])s&&(k+=s.width*s.height*8);return k+=4096*8+16,k+(d?.getVramBytes()??0)}function Pe(){v||(v=!0,o=null,d?.dispose(),d=null,B(),U.dispose(),G[0].dispose(),G[1].dispose(),z.dispose(),F.dispose(),_.dispose(),h.dispose(),D.dispose(),w.dispose(),M.dispose())}return{resize:K,render:ne,snapExposure:$,setShafts:P,setSurvival:le,setExposureEV:be,setBodycamLens:j,setSharpness:me,setHdrOutput:de,getSettings:()=>({...n}),getResolution:ye,getSceneTarget:()=>m,getVramBytes:De,dispose:Pe}}const Jt=`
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
`;function ba(e,{onStatusChange:o=()=>{}}={}){const c=typeof navigator<"u"&&!!navigator.gpu,i=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(dynamic-range: high)"):null;let t=!!i?.matches,v=!1,n=!1,g=!1,m=null,u=null,x=null,S=null,y=null,f=null,b=null,U=0,G=0;function L(){return c&&t&&v&&!!m}function B(){return!c||!t||!v?"16-bit scene · SDR tone mapping":n?"16-bit scene · WebGPU HDR (rgba16float)":"16-bit scene · SDR tone mapping (HDR ready)"}function p(){f&&(f.destroy(),f=null,b=null,U=0,G=0)}function z(M,V){if(!m||!x||!S||!y)return!1;const H=Math.max(2,Math.floor(M)),Z=Math.max(2,Math.floor(V));return f&&H===U&&Z===G||(p(),U=H,G=Z,u&&(u.width=H,u.height=Z),f=m.createTexture({label:"AfterlightWebGLCopySource",size:[H,Z,1],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),b=m.createBindGroup({layout:S.getBindGroupLayout(0),entries:[{binding:0,resource:y},{binding:1,resource:f.createView()}]})),!0}async function E(){if(!c||!t||g)return o({supported:!1,enabled:!1,statusText:B()}),!1;try{const M=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!M||g)return o({supported:!1,enabled:!1,statusText:B()}),!1;if(m=await M.requestDevice(),!m||g)return o({supported:!1,enabled:!1,statusText:B()}),!1;if(m.lost.then(()=>{g||(v=!1,n=!1,u&&(u.style.display="none"),o({supported:!1,enabled:!1,statusText:B()}))}),u=document.createElement("canvas"),u.id="hdr-presenter",u.style.cssText="position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none;z-index:1;",e.insertAdjacentElement("afterend",u),x=u.getContext("webgpu"),!x)return u.remove(),u=null,o({supported:!1,enabled:!1,statusText:B()}),!1;x.configure({device:m,format:"rgba16float",alphaMode:"opaque",toneMapping:{mode:"extended"}});const V=m.createShaderModule({code:Jt});return S=m.createRenderPipeline({layout:"auto",vertex:{module:V,entryPoint:"vs_main"},fragment:{module:V,entryPoint:"fs_main",targets:[{format:"rgba16float"}]},primitive:{topology:"triangle-list"}}),y=m.createSampler({magFilter:"linear",minFilter:"linear"}),v=!0,o({supported:L(),enabled:n,statusText:B()}),!0}catch{return v=!1,n=!1,u&&(u.remove(),u=null),o({supported:!1,enabled:!1,statusText:B()}),!1}}function F(M){return L()?(n=!!M,u&&(u.style.display=n?"block":"none"),n&&z(e.width||window.innerWidth,e.height||window.innerHeight),o({supported:!0,enabled:n,statusText:B()}),n):(n=!1,u&&(u.style.display="none"),o({supported:!1,enabled:!1,statusText:B()}),!1)}function _(M,V){!n||!L()||z(M,V)}function h(){if(!n||!L()||!x||!e)return;const M=e.width,V=e.height;if(!(M<2||V<2)&&!(!z(M,V)||!f||!b))try{m.queue.copyExternalImageToTexture({source:e},{texture:f},[M,V]);const H=m.createCommandEncoder(),Z=x.getCurrentTexture().createView(),C=H.beginRenderPass({colorAttachments:[{view:Z,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:1}}]});C.setPipeline(S),C.setBindGroup(0,b),C.draw(3),C.end(),m.queue.submit([H.finish()])}catch{F(!1)}}function D(M){t=!!M.matches,!t&&n?F(!1):t&&c&&!v?E():o({supported:L(),enabled:n,statusText:B()})}i?.addEventListener&&i.addEventListener("change",D);function w(){g||(g=!0,i?.removeEventListener&&i.removeEventListener("change",D),p(),u&&(u.remove(),u=null),x=null,S=null,y=null,m=null)}return{init:E,isSupported:L,isEnabled:()=>n,getStatusText:B,setEnabled:F,resize:_,present:h,getCanvas:()=>n&&u?u:e,dispose:w}}const ea=4,Ee=128,Re=180,Le=640,fe=0,_e=1,ta=2,aa=3,ra=4,Ue=5,Ne=6,oa=0,na=1,la=2,sa=3,ia=4,Qe=5,Ve=new R(0,1,0),Je=new R(0,0,1),ge=Math.PI*2,ht=`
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
`;function ua(e){const o=new pe({roughness:.81,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});e&&Ge(o,e);const c=o.onBeforeCompile,i=o.customProgramCacheKey();return o.customProgramCacheKey=()=>i+":impact-scar-03",o.onBeforeCompile=(t,v)=>{c.call(o,t,v),t.vertexShader=`attribute vec2 aScar; varying vec4 vScar;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vScar=vec4(uv*2.-1.,aScar);`),t.fragmentShader=`varying vec4 vScar;
`+ht+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      }`)},o}function ca(e){return new ie({transparent:!0,depthWrite:!1,toneMapped:!1,blending:e?ut:Gt,vertexShader:`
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
      ${ht}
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
    `})}function et(){return{p:new R,v:new R,color:new Me,life:0,age:0}}function ke(e,o){return new Wt(new Float32Array(o*e),e).setUsage(ct)}function ya({group:e,sharedUniforms:o}){const c=new At;c.name="StationEffects",e.add(c);function i(r,l,a,T,A,N=!0){const I=new Ft(l,a,T);return I.name=r,I.renderOrder=A,I.frustumCulled=!1,I.count=0,I.instanceMatrix.setUsage(ct),N&&(I.instanceColor=ke(3,T)),c.add(I),I}function t(r){const l=new Ie;return l.setAttribute("aLife",ke(4,Le)),l.setAttribute("aDrift",ke(3,Le)),i(r?"Incandescent":"SuspendedDust",l,ca(r),Le,r?7:6)}const v=t(!1),n=t(!0),g=new pe({roughness:.48,metalness:.08});o&&Ge(g,o);const m=i("Fractures",new zt(1),g,Re,0),u=new Ie;u.setAttribute("aScar",ke(2,Ee));const x=i("ImpactMarks",u,ua(o),Ee,4,!1),S=Array.from({length:Ee},()=>({body:null,local:new Ae})),y=new R(1,1,1),f=new Ae,b=[x,m,n,v],U=new Int32Array(b.length),G=Array.from({length:Re},et),L=Array.from({length:Le},et),B=Array.from({length:ea},()=>{const r=new kt(16751180,0,4,2);return c.add(r),r}),p=B.map(r=>({light:r,key:null,life:0,max:0,gain:0}));let z=0,E=0,F=0,_=!1,h=0;const D=new Ae,w=new R,M=new qe,V=new R,H=new R,Z=new It,C=new Me,K=new R;function d(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}function P(){return d()*2-1}function $(r,l,a,T,A,N,I=.09){let Y=p[0];for(let X=0;X<p.length;X++){const te=p[X];if(te.key===r){Y=te;break}te.life<Y.life&&(Y=te)}Y.key=r,Y.life=Y.max=I,Y.gain=Y.light.intensity=A,Y.light.distance=N,Y.light.color.setHex(T),Y.light.position.copy(l),Y.light.position.y+=a}function ne(r){return f.compose(H.copy(r.translation()),be.copy(r.rotation()),y)}function le(r,l,a,T,A=null){const N=F++%Ee;K.copy(l).normalize(),K.lengthSq()<.5&&K.copy(Ve),M.setFromUnitVectors(Je,K),M.multiply(be.setFromAxisAngle(Je,d()*ge)),H.copy(r).addScaledVector(K,.0028),w.set(T,T*(a===Qe?.38:.8+.33*d()),1),x.setMatrixAt(N,D.compose(H,M,w)),S[N].body=A,A&&S[N].local.multiplyMatrices(ne(A).invert(),D),x.geometry.attributes.aScar.setXY(N,a,d()*31),x.geometry.attributes.aScar.needsUpdate=x.instanceMatrix.needsUpdate=!0,x.count=Math.min(Ee,F)}const be=new qe;function j(r,l,a,T,A,N,I,Y=0,X=0,te=0){const ae=L[E++%Le];return ae.p.copy(l),ae.v.set(0,0,0),ae.color.copy(N),ae.kind=r,ae.w=a,ae.h=T,ae.age=0,ae.life=A,ae.alpha=I,ae.gravity=X,ae.grow=Y,ae.roll=te,ae}function me(r,l,a,T,A,N){const I=G[z++%Re];I.p.copy(r).addScaledVector(l,.01),I.v.set(P(),d()+.14,P()).multiplyScalar(A).addScaledVector(l,A*(.48+d())),I.color.setHex(a?12580351:T?10844495:11905954).multiplyScalar(.55+d()),I.age=0,I.life=.39+.56*d(),I.roll=d()*ge,I.w=N*(.54+d()),I.h=a?I.w*.16:I.w*.52}function de(r,l,a,T=1){for(let A=0;A<a;A++){const N=1.4+d()*4.9,I=j(_e,r,(.04+.028*N)*T,.007+d()*.009,.11+d()*.38,C.setRGB(16+d()*12,2.5+d()*6,.32+d()*.8),.92,-.75,8.3);I.v.set(P(),P()+.52,P()).multiplyScalar(N*.68),I.v.addScaledVector(l,Math.max(0,N*.3-I.v.dot(l)))}}function ye(r,l,a,T){for(let A=0;A<a;A++)j(fe,r,.13+.14*d(),.22,.42+d()*.62,C.setHex(T?11042913:13615017).multiplyScalar(.41+d()*.46),.54,2.1,0,d()*ge).v.set(P()*.43,.08+P()*.4,P()*.43).addScaledVector(l,.24+d()*.57)}function De(r,l,a,T=!0,A=!1,N=null,I=.4){const Y=A?.38:1;if(r==="water"){for(let X=0;X<29*Y;X++)j(_e,l,.044+d()*.094,.009+.019*d(),.2+.39*d(),C.setRGB(1.2,1.7,2.4),.84,-.64,11).v.set(P()*1.34,.9+d()*2.9,P()*1.34);for(let X=0;X<7*Y;X++)j(Ne,l,.088+d()*.176,.25+d()*.49,.22+.29*d(),C.setRGB(.86,1.12,1.36),.79,.54,9,P()*.54).v.set(P()*.59,1.6+d()*1.62,P()*.59)}else if(r==="metal"||r==="armor")de(l,a,22*Y),j(Ue,l,.48,.48,.11,C.setRGB(17,4.2,.82),.9),(T||N)&&le(l,a,na,.125+d()*.045,N);else if(r==="glass"){for(let X=0;X<17*Y;X++)me(l,a,!0,!1,1.6,.035);for(let X=0;X<10*Y;X++)j(_e,l,.042,.008,.17+d()*.28,C.setRGB(2.7,3.8,4.8),.9,-.8,8.5).v.set(P()*2,d()*3,P()*2).addScaledVector(a,.67);T&&I>.03&&le(l,a,la,I)}else if(r==="flesh")for(let X=0;X<7*Y;X++)j(fe,l,.14,.12,.19+.13*d(),C.setRGB(.11,.009,.006),.8,1.2,2.8,P()).v.set(P(),P()+.31,P()).addScaledVector(a,.42);else{const X=r==="wood";for(let te=0;te<11*Y;te++)me(l,a,!1,X,1.57,.026);ye(l,a,6*Y,X),X||de(l,a,4*Y,.62),T&&le(l,a,X?Qe:oa,.13+d()*.089)}}function Pe(r,l){for(let a=0;a<17;a++){const T=a>4,A=T?.023+.055*d():.23+.18*d();j(T?Ne:fe,r,A,A*.8,.18+d()*.23,C.setRGB(.16+.09*d(),.008,.005),.78,T?-.25:.98,T?8.6:.4,P()*ge).v.set(P()*.88,P()*.63+.52,P()*.88).addScaledVector(l,.52+d()*(T?2.4:.7))}}function k(r,l){le(r,l,ia,.32+.24*d())}function s(r,l,a=1){const T=(.29+.086*d())*a;$("flash",r,0,16755804,19*a,5.5,.055);for(let A=0;A<3;A++)H.copy(r).addScaledVector(l,A*T*.23),j(ta,H,T,T,.058-A*.006,C.setRGB(18,9,3.6),.83,-.47,0,d()*ge);for(let A=0;A<3;A++){const N=j(fe,r,.081,.115,.39+.37*d(),C.setRGB(.29,.32,.36),.22,.98,0,d()*ge);N.v.copy(l).multiplyScalar(.21+.34*d()),N.v.y+=.14,N.v.x+=P()*.07}}function W(r,l,a=.52){V.subVectors(l,r);const T=V.length();if(T<.48)return;H.copy(r).addScaledVector(V,.54),j(_e,H,Math.min(T*.34,.93),.008,.057,C.setRGB(5,2.6,.91),a).v.copy(V).normalize().multiplyScalar(Math.min(8,T*6))}function O(r,l,a){le(r,l,sa,a)}function q(r){$("pulse",r,.31,16750135,180,8,.27),j(ra,r,.6,.6,.43,C.setRGB(1.46,1.15,.84),.76,14),j(Ue,r,2,2,.28,C.setRGB(22,5.6,.6),.95,1.4);for(let l=0;l<31;l++)me(r,Ve,!1,!1,4.2,.047),j(fe,r,.64,.69,1+d()*.92,C.setRGB(.16,.14,.12),.76,1.9,1,d()*ge).v.set(P()*1.7,.34+d()*1.81,P()*1.7);de(r,Ve,80,1.2)}function Q(r,l){j(_e,r,.033,.011,.44+d()*.57,C.setRGB(9,l?.31:2.6,.09),.86,-.77).v.set(P()*.54,.62+d()*1.79,P()*.54)}function ee(r,l){const a=(.47+d()*.72)*l,T=j(aa,r,.63*a,.96*a,.21+d()*.21,C.setRGB(3.9,.65,.062),.73,-.28,0,P()*.38);if(T.p.y+=a*.27,T.p.x+=P()*.12,T.p.z+=P()*.12,T.v.set(P()*.34,.24+d()*.29,P()*.34),d()<.4&&Q(r,!1),d()<.29){const A=j(fe,r,.36,.46,1+d()*.63,C.setRGB(.106,.092,.084),.38,1.47,0,P());A.p.y+=.36,A.v.set(P()*.27,.81+d()*.73,P()*.27)}}function we(r,l){const a=l?.48:.22;j(Ue,r,a,a,.086,C.setRGB(10,.12,.02),.81),l&&(Q(r,!0),j(fe,r,.15,.22,1.09+d()*.57,C.setRGB(.62,.19,.14),.4,1.85,0,d()).v.set(P()*.12,.72+d()*.42,P()*.12))}function Te(r){if(!r.count)return;r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0;const l=r.geometry.attributes;l.aLife&&(l.aLife.needsUpdate=l.aDrift.needsUpdate=!0)}function xt(r){if(!_){for(let l=0;l<p.length;l++){const a=p[l];a.life>0&&(a.life=Math.max(0,a.life-r),a.light.intensity=a.gain*Math.min(1,a.life/a.max*1.6))}for(let l=0;l<x.count;l++){const a=S[l];a.body&&(x.setMatrixAt(l,D.multiplyMatrices(ne(a.body),a.local)),x.instanceMatrix.needsUpdate=!0)}n.count=v.count=m.count=0;for(let l=0;l<G.length;l++){const a=G[l];!a.life||(a.age+=r)>=a.life||(a.v.y-=9.81*r,a.p.addScaledVector(a.v,r),M.setFromEuler(Z.set(a.age*20+a.roll,a.age*26,a.roll+a.age*8)),w.set(a.w,a.h,a.w*.66).multiplyScalar(Math.min(1,(a.life-a.age)*7)),m.setMatrixAt(m.count,D.compose(a.p,M,w)),m.setColorAt(m.count++,a.color))}for(let l=0;l<L.length;l++){const a=L[l];if(!a.life||(a.age+=r)>=a.life)continue;const T=a.age/a.life,A=1+a.grow*T;a.v.y-=a.gravity*r,a.p.addScaledVector(a.v,r);const N=a.kind===fe||a.kind===Ne?v:n,I=N.count++;N.setMatrixAt(I,D.makeScale(a.w*A,a.h*A,1).setPosition(a.p));const Y=a.alpha*(1-T*T);N.geometry.attributes.aLife.setXYZW(I,a.kind,T,Y,a.roll),N.geometry.attributes.aDrift.setXYZ(I,a.v.x,a.v.y,a.v.z),N.setColorAt(I,a.color)}Te(n),Te(v),Te(m)}}function bt(r){for(let l=0;l<b.length;l++){const a=b[l];r?(U[l]=a.count,a.count=Math.max(a.count,1)):a.count=U[l]}}function yt(){let r=0;for(let l=0;l<B.length;l++)B[l].intensity>0&&r++;return{lights:r,decals:x.count,particles:n.count+v.count+m.count}}function Ye(){for(const r of S)r.body=null;for(const r of G)r.life=0;for(const r of L)r.life=0;for(const r of b)r.count=0;for(const r of p)r.key=null,r.life=r.gain=r.light.intensity=0;h=z=F=E=0}function wt(){if(!_){_=!0,Ye(),c.removeFromParent();for(const r of b)r.dispose(),r.geometry.dispose(),r.material.dispose();for(const r of B)r.dispose();c.clear()}}return{lights:B,lamp:$,impact:De,muzzle:s,tracer:W,scorch:O,stain:k,mist:Pe,burst:q,flare:we,flame:ee,update:xt,prewarm:bt,reset:Ye,stats:yt,dispose:wt}}const tt=`
varying vec3 vMetroWorldPos;
varying vec3 vMetroWorldNormal;`,ma=`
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
}`;function wa(e,o,{viewmodel:c=!1,dampness:i=.16,blood:t={value:0},flash:v={value:0}}={}){if(!e.isMeshStandardMaterial||e.userData.metroCharacter)return e;const n=e.onBeforeCompile,g=e.customProgramCacheKey();return e.userData.metroCharacter={blood:t,flash:v},e.customProgramCacheKey=()=>g+":metro-character-v2:"+Number(c),e.onBeforeCompile=function(m,u){n.call(this,m,u),Object.assign(m.uniforms,o,{uSurfaceDamp:{value:i},uBloodMask:t,uHitFlash:v}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
`+tt).replace("#include <project_vertex>",`#include <project_vertex>
        vMetroWorldPos = (vec4(mvPosition.xyz, 1.0) * viewMatrix).xyz + cameraPosition;
        vMetroWorldNormal = inverseTransformDirection(transformedNormal, viewMatrix);`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
`+(c?`#define METRO_VIEWMODEL 1
`:"")+tt+ma).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float droplets = smoothstep(0.15, 0.92, vMetroWorldNormal.y) * uSurfaceDamp;
        roughnessFactor = clamp(roughnessFactor * (1.0 - 0.4 * droplets - 0.25 * uBloodMask), 0.18, 1.0);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.43, 0.06, 0.04), uBloodMask);
        // Hold texture contrast through short contact pulses, especially
        // on dark cloth. The blood mask is not itself a light source.
        float detail = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
        totalEmissiveRadiance += vec3(0.58, 0.13, 0.046)
          * (0.12 + 0.88 * sqrt(clamp(detail, 0.0, 1.0))) * uHitFlash;`).replace("#include <lights_fragment_maps>",fa)},e.needsUpdate=!0,e}export{ha as Q,wa as a,Ge as b,ya as c,Xt as d,Oe as e,ga as f,xa as g,ba as h,va as l};
