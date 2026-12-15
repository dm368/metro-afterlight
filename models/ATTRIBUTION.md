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
