# Arrest reference artwork mapping

The mapping below is based on visual comparison of every supplied template with the existing V1.8 character gallery. Source files remain in their original formats and filenames.

| Character | Character ID | Arrest / handcuff frame | Cell frame |
|---|---|---|---|
| Indigo | `human-indigo` | `character-templates/1000244914.webp` | `character-templates/1000244929.png` |
| Kai | `human-kai` | `character-templates/1000244913.webp` | `character-templates/1000244926.webp` |
| Mira | `human-mira` | `character-templates/1000244915.webp` | `character-templates/1000244930.webp` |
| Ren | `human-ren` | `character-templates/1000244916.webp` | `character-templates/1000244938.webp` |
| Zuri | `human-zuri` | `character-templates/1000244917.webp` | `character-templates/1000244939.webp` |
| Elliot | `human-elliot` | `character-templates/1000244918.webp` | `character-templates/1000244941.webp` |
| Foxley | `animal-fox` | `character-templates/1000244919.png` | `character-templates/1000244942.webp` |
| Mochi | `animal-cat` | `character-templates/1000244920.webp` | `character-templates/1000244943.webp` |
| Pip | `animal-panda` | `character-templates/1000244921.webp` | `character-templates/1000244944.webp` |
| Ash | `animal-wolf` | `character-templates/1000244922.webp` | `character-templates/1000244945.webp` |
| Clover | `animal-rabbit` | `character-templates/1000244923.webp` | `character-templates/1000244947.webp` |
| Sunny | `animal-dog` | `character-templates/1000244924.webp` | `character-templates/1000244948.webp` |

## Intended use of each pair

The first image in each pair shows the character being escorted or held by the officers, usually kneeling and crying with handcuffs visible. It is the arrest reveal / handcuffing beat. The second image shows the same character crying behind a locked jail cell door with handcuffs and bars. It is the jail result beat. These are two composed stills, not sprite frames; any transition between them should be treated as a cut or gentle scene transition unless additional animation artwork is supplied.

## Asset check

- The extracted pack contains 24 template images and the sample video.
- Each of the 12 gallery characters has one visually matching arrest image and one visually matching cell image.
- Human portraits match the gallery by hairstyle, clothing, and colour palette; animal portraits match by species, clothing, and colour palette.
- No template is left unassigned, and no template is assigned to more than one character.
- This mapping document does not modify the supplied artwork.

## Video choreography used

The sample video is preserved at `sample-arrest-video/1000244953.mp4`. Implementation follows the user's reviewed five-second timing: 0–1s street approach and approaching police lights; 1–2s officers surround and bring the imposter down; 2–3.5s handcuffing and crying; 3.5–5s transition to the jail-cell reveal. Video playback itself was unavailable in the workspace, so this choreography comes from the user's supplied review notes, not an independent frame-by-frame inspection.
