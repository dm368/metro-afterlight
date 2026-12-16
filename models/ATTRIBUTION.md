# Curated 3D Asset Attribution & License Registry (`public/models/`)

Every external skeletal `.glb` / `.gltf` model added in Phases 03, 04, and 09 (FPS weapons/hands, Common/Special Infected, Titan Boss, 3rd-Person Co-op Survivors) MUST be logged below with its verified free license (`CC0`, `Mixamo`, `MIT`, `Apache-2.0`, or `CC-BY 4.0`), source URL, triangle count, and texture dimensions.

| File Path | Asset Role | Source / Author | License | Triangles | Texture Size (`.webp`) | Notes |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| *(Populated in Phases 03, 04, 09)* | — | — | — | — | — | — |

## Campaign 03 — first-person inventory

All 14 camera props and the paired expedition gloves are original runtime art for
Afterlight: Line 4. No third-party artwork, extracted geometry, copied animations,
external texture files or network fetches. The shapes are stylized game silhouettes,
not engineering models. Source: `src/combat/weaponModels.js` (art direction and
articulated presentation roots) and `src/combat/modelAtelier.js` (procedural mesh
and surface generator). No separate asset licence or external attribution applies.

Three generated 256 × 256 PBR sets (brushed metal, cloth, wood) are shared across
the entire inventory. Each contains linear albedo variation, a tangent-space
normal from the height field and a roughness mask. They use 3 MiB in total
including mip levels, with no files on disk. Colors and trims are vertex painted.
The following bounds include hands, small details, and normally hidden animation
pieces such as the reload prop. Only the active pose is presented.

| Cosmetic rig | Triangles | Meshes |
| --- | ---: | ---: |
| deagle | 8,884 | 7 |
| pb | 9,392 | 7 |
| mp133 | 11,028 | 6 |
| aks74u | 10,084 | 7 |
| saiga12 | 10,852 | 6 |
| ak74m | 10,332 | 6 |
| vss | 12,560 | 7 |
| bat | 9,436 | 5 |
| axe | 7,956 | 5 |
| medkit | 6,524 | 4 |
| adrenaline | 3,300 | 2 |
| molotov | 3,898 | 4 |
| pipebomb | 3,804 | 4 |
| flare | 3,534 | 4 |

## Campaign 04 - the infected cast

All eight skinned meshes, the 14 clips, the pigments, scars, uniforms, enamel,
teeth, eyes, contaminated skin and the shape library are original procedural
Afterlight assets. No third-party model, texture, mocap, scan, copyrighted
character or restricted distribution was used. Sources are the local original
generators linked below. No separate third-party grant or source URL applies.
The GLBs embed geometry (EXT_meshopt_compression) and inverse bind frames.
The animation bank in shambler.glb is shared by all eight variants; material
maps are likewise loaded only once per pool. The generator bakes finite-range 34-direction cavity shading into each mesh. The shared atlas contains face,
canvas, skin and leather quadrants. Vertex colors carry the outfit pigments;
a separate scalar attribute masks eye/throat/parasite signal lighting.
The Phase 12 facial sculpt is one continuous surface per head, with asymmetric
lids, contoured brow, bridge, cheeks and a recessed mouth. The dental and iris
pigments are part of the shared atlas, not separate meshes. Bind-space head
variants and direct-light compression apply only to the infected material.

| File in infected/ | Role | Source | Licence | Tris | WebP maps |
| --- | --- | --- | --- | ---: | --- |
| shambler.glb | Civilian coat + shared clip bank | [Atelier](../../scripts/generate_infected.mjs) | Original, project-owned | 9,100 | Shared |
| sprinter.glb | Ragged tracksuit | Atelier | Original, project-owned | 9,132 | Shared |
| armored.glb | Helmeted transit worker | Atelier | Original, project-owned | 9,844 | Shared |
| pouncer.glb | Hood and pale eyes | Atelier | Original, project-owned | 9,552 | Shared |
| spitter.glb | Phosphorescent throat | Atelier | Original, project-owned | 10,388 | Shared |
| screamer.glb | Red vocal folds | Atelier | Original, project-owned | 9,980 | Shared |
| brute.glb | Heavy silhouette | Atelier | Original, project-owned | 12,526 | Shared |
| titan.glb | Exposed face, fractured ballast shoulder and back | Atelier | Original, project-owned | 16,926 | Shared |

**Shared WebP maps** ([map source](../../scripts/generate_infected_maps.py)):
patina.webp (1024 x 1024 sRGB), surface.webp (512 x 512 linear stain /
roughness / grime; matte garment quads), relief.webp (512 x 512 tangent-space normal). The
procedural normal and roughness relief is evaluated *after* deformation in
the station shader. The bone pivots use the same BIND table as the drop rig.

**Offline regeneration** is optional. Runtime loads the checked-in local GLBs
and maps, with Three's bundled decoder (no CDN). The generation-only dependency
meshoptimizer 0.24.0 (MIT, https://www.npmjs.com/package/meshoptimizer/v/0.24.0)
need not be installed for testing, running or building the game. With Node and
Python (NumPy 2, Pillow 13) available, run from the project root in PowerShell:

```powershell
npm install --prefix ./qa-screenshots/rig-tools --no-save --package-lock=false --ignore-scripts --no-audit --no-fund meshoptimizer@0.24.0
$env:NODE_PATH = (Resolve-Path ./qa-screenshots/rig-tools/node_modules).Path
python scripts/generate_infected_maps.py
node scripts/generate_infected.mjs
node scripts/verify_infected_rigs.mjs
```

## Campaign 09 - co-op survivor

| File | Role | Source | License | Triangles | Maps |
| :--- | :--- | :--- | :--- | ---: | :--- |
| [survivors/conductor.glb](survivors/conductor.glb) | Night-shift transit worker, 16 bones, 13 clips | [Original sculpt and animation](../../scripts/generate_survivor.mjs) | Original, project-owned | 11,480 | See below |

The cowl, inset smoked lenses, pleated rail coat, gaiters, roll-top bag, markings and
all motion are authored for Afterlight. No imported model, scans, external
texture, motion capture or third-party animation license. The offline
[atelier](../../scripts/skinnedAtelier.mjs) handles cavity shading, skinning
and Meshopt packing for both character families. The survivor is a separate
asset; it does not load the infected library. The four slot colours use a
garment mask. Carried props reuse the original Campaign 03 art.

[Procedural maps](../../scripts/generate_survivor_maps.py) under
`survivors/`: canvas.webp (1024 × 1024 sRGB), grain.webp (512 × 512
linear occlusion/roughness/wear) and weave.webp (512 × 512 tangent normal).
The colour, weave and wear maps are shared by all three remote avatars.

Optional regeneration with the Campaign 04 tools and `NODE_PATH` above:

```powershell
python scripts/generate_survivor_maps.py
node scripts/generate_survivor.mjs
node scripts/verify_09_survivor.mjs
node scripts/generate_infected.mjs --check
```
