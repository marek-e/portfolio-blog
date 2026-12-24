# Alpine footer

Use the [final exports](#compositing-and-export) for the website. To regenerate the artwork, follow the three stages below in order. The first sets the composition, the second matches the hero landscapes and the third refines Melo while keeping Orbi and the scenery in place.

All ten prompts used OpenAI `image_gen` with `transparent_background: false`. The tool did not report a model version. References under `public/` come from revision `b9b47b617a1459b185b19140bbfc25aa80f0e050`. The separate `footer-sources.zip` contains those references, the original renders, intermediate exports, mask and alignment maps. Paths inside the ZIP preserve the original folder names.

## Initial compositions

Source folder `output/imagegen/footer-v2/` in `footer-sources.zip`.

### Desktop day

Inputs in order are [the previous footer](../../../public/images/footer-day-v1.webp) and [the light hero](../../../public/bg-light-v3.webp). The result was `day.png`, 2172 × 724.

```text
Use case: stylized-concept
Create a fresh, extremely clean high resolution cinematic 3D render for a light theme website footer. Ultra-wide 3:1 panorama, 3840 x 1280. Render only the lower panoramic strip of the scene. The website supplies the empty sky above it.
Image 1 is the old footer. Keep its exact two mascot designs, warm mood, lake and valley composition. Frame ONLY its bottom 60 percent, keeping its entire width. Rebuild the scene from scratch with clean smooth forms, do not carry over any crunchy pixels or noisy painted textures. Image 2 is the artistic benchmark for the natural environment, atmospheric light, smooth gradients, simplified large masses and optical depth of field.
A breathtaking Alpine lake on the right, velvety green rolling hills stepping back into layers of luminous mist, pale lilac distant snow peaks, a few sculptural cliffs framing the far sides. Gentle low golden sunlight from behind the hills catches grass and fur. Pale pastel blue sky with wisps of peach cloud near the horizon. Keep the top 15 percent open sky across the full width. No visible sun. Fresh green meadow, a few clusters of soft pink and lilac flowers. Soft lens blur on flowers very close to camera along the bottom edge like image 2. Clean natural transitions, broad pools of light and shadow. Avoid tiny repetitive foliage, fussy textures, excessive detail and sharpness in the distance.
Tack sharp focal plane on the seated little lavender fox explorer and floating orb robot on a low mossy rock, viewed from behind like image 1. Fox centered at 52% of width, ears at 32% of height, seated at 74% of height. Cream-tipped fluffy tail curling to the left, tall ears with wing-like tufts, cream forelock, little gold code diamond on back of head, deep violet fabric adventure suit, crafted brown leather backpack with brass buckles. Just to its right at 63% of width, a much smaller hovering white round robot with little wing fins, glossy dark face with two happy amber arc eyes and tiny warm smile, a single thin glowing golden elliptical ring under it. Preserve the reference silhouettes, scale and poses. Beautifully groomed soft fur lit from behind, tangible fabrics and materials, smooth anti-aliased edges. Keep bottom 18 percent meadow below them.
Opaque full bleed artwork only. No UI, text, watermarks, borders, extra objects, people or extra characters. No grain, painterly brush strokes, outlines, glitter, halos on edges, heavy bloom or HDR.
```

### Desktop night

Inputs in order are `day.png`, [the previous night footer](../../../public/images/footer-night-v1.webp) and [the dark hero](../../../public/bg-dark-v3.webp). The result was `night.png`, 2172 × 724.

```text
Use case: lighting-weather
Edit image 1 into its night twin for a continuous website theme crossfade. Image 1 is the ONLY geometry and style target, 2172 x 724 ultra-wide 3:1. Image 2 is the old night footer for palette and star inspiration only. Image 3 is the quality benchmark for cinematic night lighting only. Keep the exact wide framing of image 1, same proportions, same scale, no added sky, no zoom. Change ONLY illumination, sky and reflections. Pixel registration with image 1 is important.
Make this a beautiful clear alpine night with a dark indigo upper edge, rich violet sky fading to a narrow lavender-pink afterglow just behind the peaks, a delicate diagonal misty band of the Milky Way with distinct sparkling stars crossing the open sky above the mountains. Allow dark gaps between stars, sparse at the very top. No moon, no sun. Soft cool silvery moonlight from off frame grazes the mountains, the rolling green hills, meadow flowers, the tips of the fox fur and its little backpack. Violet-blue layers of mist and calm purple reflections in the lake. Deep shadows with readable details, restrained contrast and natural color variation. The little robot's warm amber face and single golden ring cast a small warm glow near the fox, the warmest point in the scene. Clear, inviting and peaceful.
Keep the exact same seated lavender fox explorer and floating white robot, silhouettes, expression, markings, materials, pose, size, sharp focus and position as image 1. Lock every rock, meadow, cliff, peak, shoreline, flower and blade of grass in place. Preserve the smooth clean high-end 3D rendering, soft foreground lens blur and atmospheric depth. Avoid painted textures, harsh outlines, excessive bloom, crushed blacks, grain, starbursts and oversaturation. Opaque full bleed artwork only, no text, UI, borders, extra objects, characters or watermarks.
```

### Mobile day

The input was `day.png`. The result was `mobile-day.png`, 1536 × 1024.

```text
Use case: compositing
Make a mobile crop with extended foreground from the supplied panoramic artwork. Output a 3:2 landscape image. The website will crop the sides to a tall phone window, so keep BOTH companions fully contained in the center third of the width. Keep the scene identical, with the same lighting, level of detail, lens focus, colors and character designs. Reframe the center of the image and outpaint the foreground below the rock.
Precise layout: crop the extreme left and right sides of the reference. Center the PAIR as a group, with the fluffy lavender fox explorer at 46% of width and the hovering friendly white robot at 60%. The tips of the fox ears are a quarter of the way down the image. The base of its cream-tipped tail is 57% down the image. Keep the two characters and their rock together at this scale. Show the same pale blue sky, mountain peaks, misty hills, and reflective lake around them, with the same open sky at the top. Preserve the fox's exact pose sitting with its back to the viewer, tall feathered ears, cream forelock, gold code diamond on back of head, purple suit, leather backpack, and the robot's little amber smiling face and single golden ring exactly.
The bottom 40% is NEW foreground. Extend the mossy rock a little, then a soft out-of-focus meadow of deep green grass and scattered wildflowers, a few soft pink and lilac flowers around the sides, shaded and darker toward the bottom edge. Keep the bottom center shaded, low contrast and simple for overlay controls. Clean cinematic 3D rendering, natural warm sunlight, beautifully smooth bokeh. No additional objects, characters, text, controls, border or watermark. Full bleed opaque art only.
```

### Mobile night

Inputs in order are `mobile-day.png` and `night.png`. The result was `mobile-night.png`, 1536 × 1024.

```text
Use case: lighting-weather
Edit image 1 into its night twin for a continuous website theme crossfade. Output the exact same 1536 x 1024 landscape 3:2 framing of image 1, same proportions, same scale, no added sky, no zoom. Image 2 is the matching desktop night scene for color, atmosphere, star field, material and lighting reference only. Reproduce the night illumination from image 2 on image 1, preserving ALL geometry and framing of image 1.
Dark indigo upper edge, rich violet sky fading to a narrow lavender-pink afterglow just behind the peaks, a delicate diagonal misty band of the Milky Way with distinct sparkling stars crossing the open sky above the mountains. No moon, no sun. Soft cool silvery moonlight from off frame grazes the mountains, the rolling green hills, meadow flowers, the tips of the fox fur and its little backpack. Violet-blue layers of mist and calm purple reflections in the lake. Deep shadows with readable details, restrained contrast and natural color variation. The little robot's warm amber face and single golden ring cast a small warm glow near the fox. Keep the entire deep foreground meadow below the rock in shadow as dark out-of-focus grass with a few soft flowers.
Keep the exact same seated lavender fox explorer and floating white robot, silhouettes, expression, markings, materials, pose, size, sharp focus and position as image 1. Lock every rock, meadow, peak, shoreline, flower and blade of grass in place. Preserve the smooth clean high-end 3D rendering, soft foreground lens blur and atmospheric depth. Avoid painted textures, harsh outlines, excessive bloom, crushed blacks, grain, starbursts and oversaturation. Opaque full bleed artwork only, no text, UI, borders, extra objects, characters or watermarks.
```

### WebP exports

The crops align the characters for the theme switch. For a new generation, check the alignment again before exporting. Use Sharp 0.35.5 with `extract({ left, top, width, height })` followed by `webp({ quality: 93, effort: 6, smartSubsample: true })`. All values are in pixels.

| Intermediate export         | Left | Top | Width | Height |
| --------------------------- | ---: | --: | ----: | -----: |
| footer-day-v2.webp          |    5 |   2 |  2166 |    722 |
| footer-night-v2.webp        |    0 |   0 |  2166 |    722 |
| footer-mobile-day-v2.webp   |   40 |  17 |  1488 |    992 |
| footer-mobile-night-v2.webp |    6 |   8 |  1512 |   1008 |

## Hero landscapes

Source folder `output/imagegen/footer-v3/` in `footer-sources.zip`.

### Desktop daylight

Inputs in order

1. `output/imagegen/footer-v2/day.png`
2. `public/bg-light-v3.webp`

```text
Use case: compositing
Edit the first image. LOCK the two little characters and replace the entire landscape with a cinematic, naturalistic environment based closely on the second image. Output an ultra-wide 3:1 panorama like image 1, full bleed, highest possible resolution. Keep the camera and character framing of image 1.
Treat Melo and Orbi from image 1 as an untouched foreground plate. Preserve their exact pixels wherever possible: same size, position, silhouettes, poses, warm lighting, expression, fluffy violet fox tail, cream tufts, winged ears, tiny gold code diamond on back of head, purple outfit, leather backpack, white orb robot with warm smiling face and single delicate amber ring below. Both remain stylized. Keep the pair on a low weathered rock in the lower center with the same margin of meadow below.
Use image 2 as the art direction for EVERYTHING around them. A real cinematic landscape shot on a large format camera, looking from a wildflower meadow down into a vast mountain valley at golden sunrise. Monumental rugged limestone escarpments on the far left and right with fractured vertical rock faces and scattered wind-shaped trees on their rims. Wild grassy hills sculpted by erosion, pockets of dark brush, small irregular groves tapering into the distance. A clear alpine lake winds through the valley on the right, catching the warm peach sky in subtle ripples. Wisps of luminous ground fog drifting through hollows. Sun just out of frame behind the crags, oblique honey light grazing natural textures, soft shadow pools, warm peach haze and restrained lavender shadows. A pale open sky at the top center. Consecutive ridges lose contrast and dissolve into luminous air.
The near meadow should look photographed like image 2: irregular tufts, translucent fine grass blades and seed heads catching sunlight, delicate scattered pink and lilac flowers, and a few very close out-of-focus flowers with beautiful optical bokeh at the lower corners. Clean filmic tonal transitions, selective focus and physical scale. Make the terrain feel wild and lived in. Avoid the smooth bald hills and stacked triangular peaks of image 1. No airbrushed or plastic scenery, miniature diorama, painterly strokes, noisy texture, HDR, sharpening, lens flares, extra characters, buildings, text, interface, border or watermark.
```

Result `day.png`

### Desktop night

Inputs in order

1. `output/imagegen/footer-v3/day.png`
2. `public/bg-dark-v3.webp`
3. `output/imagegen/footer-v2/night.png`

```text
Use case: lighting-weather
Relight image 1 for night with the cinematic atmosphere of image 2. Image 1 is the exact edit target. Output the identical ultra-wide panorama, 2172 x 724, 3:1. This will crossfade with image 1. Lock the camera, silhouettes, shoreline, rocks, trees, mist, flowers, grass, shallow depth of field, poses and every object to the same pixel positions. No zoom, no change of composition. The only changes are nighttime lighting, sky and reflections.
Image 2 is the night hero, use it for the naturalism of the environment, cool silvery light through low pockets of mist, deep indigo-blue sky with fine star points, a delicate diffuse diagonal band of the Milky Way and layers of atmospheric perspective. Keep the moon outside the frame. Let the lavender light at the horizon give depth to the valley. Soft directional moonlight catches the fractured limestone faces, midnight green hills, silvery grass and subtle ripples on the lake. Realistic night exposure, readable rich shadows, deep blues, restrained violet, soft pink wildflowers. Keep details natural, irregular and filmic.
Image 3 is ONLY for the nighttime colors of the two characters. Keep Melo and Orbi from image 1 identically positioned, preserving their stylized designs, materials, expression and proportions, the little code diamond, cream tufts, purple suit, backpack buckles and fluffy two-tone tail. Preserve the small white flying robot's black face with happy amber eyes and smile, gold earpieces, wing fins and single elliptical ring below. Let the amber glow pool gently on the adjacent rock and sleeve, with soft cool light on the fur. No extra light sources, no sun, moon, buildings, new objects, characters, glitter, excessive bloom, painted textures, noise, text, interface, border or watermark. Full bleed opaque art.
```

Result `night.png`

### Mobile daylight

Inputs in order

1. `output/imagegen/footer-v2/mobile-day.png`
2. `output/imagegen/footer-v3/day.png`
3. `public/bg-light-v3.webp`

```text
Use case: compositing
Edit image 1. Preserve the two characters from image 1 exactly and replace their landscape with the lush cinematic valley in image 2. Image 3 is the artistic reference for realistic terrain, gentle volumetric light, grass, wildflowers, depth and bokeh. Output full bleed landscape 1536 x 1024, 3:2, identical framing to image 1. This will often be cropped to its central 40% on phones.
Keep the exact pixels of Melo and Orbi from image 1 wherever possible. Same positions, size, spacing, poses, warm lighting, silhouettes, expression, fluffy violet fox tail, cream tufts, winged ears, tiny gold code diamond on back of head, purple outfit, leather backpack, white orb robot with warm smiling face and single delicate amber ring below. Both remain stylized. The tip of the ears must stay at 26% from the top and the base of the tail at 60%. Retain the low rock and the generous lower 40% of grass below the pair.
Behind them create a vertical view into the world of image 2. A vast natural valley with fractured limestone escarpments, rugged green hills with little groves of trees, pockets of morning fog winding through the hollows, a clear lake on the right with soft peach-gold reflections. Bring the crags toward the center so part of a sunlit cliff is visible just to the LEFT of the fox even in a narrow central crop. Soft pale peach and lavender sky, golden sunrise glowing behind the hills with sun outside frame. Grazing honey light, translucent grass tips, subtle haze, realistic surface variation and filmic color. Photographic wildflower meadow in front with irregular clumps of grasses and a few soft pink and lilac flowers. Fall off into deep soft optical blur in the bottom third, especially in the bottom center where there should be simple dark green out-of-focus grass in shadow. No airbrushed hills, stacked triangular peaks, plastic scenery, diorama, noise, HDR, heavy bloom, text, interface, border, watermark, extra objects or new characters.
```

Result `mobile-day.png`

### Mobile night

Inputs in order

1. `output/imagegen/footer-v3/mobile-day.png`
2. `output/imagegen/footer-v3/night.png`
3. `public/bg-dark-v3.webp`

```text
Use case: lighting-weather
Edit only the illumination and sky of image 1 to night. Use image 2 as the precise color and character lighting match and image 3 as the natural cinematic environment lighting reference. The output must match the 1536 x 1024 landscape 3:2 framing of image 1 exactly. Preserve the full meadow below the characters and the differentiated focus from image 1. This will crossfade with image 1. No reframing or zoom.
Lock the location and scale of every element to image 1: the fox and hovering robot, rock, wildflowers, grasses, lake shoreline, mist, trees, cliffs and horizon. Keep the two stylized characters exactly as in image 1 with their original designs, materials, expression and proportions, the little code diamond, cream tufts, purple suit, backpack buckles and fluffy two-tone tail. Preserve the robot's black face with happy amber eyes and smile, gold earpieces, wing fins and single elliptical ring below. Let the amber glow pool gently on the adjacent rock and sleeve, with soft cool light on the fur.
Naturalistic, deep indigo-blue sky with fine star points, a delicate diffuse diagonal band of the Milky Way above the pair, a subtle lavender glow in the distance. Moon outside the frame. Soft silvery light through low pockets of mist and across craggy limestone faces. Dark green hills, silvery grass, reflections on the rippled lake. Night exposure with readable shadows, deep blues, restrained violet, soft pink wildflowers. Keep details organic, irregular and filmic. The bottom third should remain soft, dark, gently out-of-focus grass in shadow. No extra light sources, no sun, moon, buildings, new objects, characters, glitter, excessive bloom, painted textures, noise, text, interface, border or watermark. Full bleed opaque art.
```

Result `mobile-night.png`

### 2× exports

The archive includes four intermediate AVIFs. Start from the original PNGs, apply the crops in the next table and run the 2× RDN model in `@upscalerjs/esrgan-medium@1.0.0` on RGB values from 0 to 255. This step uses no text prompt.

The local run used TensorFlow.js 4.22.0 with the WASM backend. Each 160 × 160 tile included an additional 24 pixels of context on each side. Mirror the outer image edges, discard the 48-pixel margins after inference and round to 8-bit RGB. Encode with Sharp 0.35.5 using `avif({ quality: 70, effort: 5, chromaSubsampling: '4:4:4' })`.

| Scene   | Light                          | Dark                             | Dimensions  |
| ------- | ------------------------------ | -------------------------------- | ----------- |
| Desktop | `footer-day-v3-2x.avif`        | `footer-night-v3-2x.avif`        | 4332 × 1444 |
| Mobile  | `footer-mobile-day-v3-2x.avif` | `footer-mobile-night-v3-2x.avif` | 3000 × 2000 |

### Source crops and original WebP exports

The original panoramas measure 2172 × 724 and the mobile scenes measure 1536 × 1024. The small crop offsets align the two characters during theme previews. Check these offsets again if a later model changes the framing.

Use Sharp 0.35.5 with `extract({ left, top, width, height })` and `webp({ quality: 92, effort: 6, smartSubsample: true })`. Measurements are in pixels.

| Intermediate export         | Left | Top | Width | Height |
| --------------------------- | ---: | --: | ----: | -----: |
| footer-day-v3.webp          |    3 |   2 |  2166 |    722 |
| footer-night-v3.webp        |    2 |   0 |  2166 |    722 |
| footer-mobile-day-v3.webp   |   35 |  10 |  1500 |   1000 |
| footer-mobile-night-v3.webp |   34 |  10 |  1500 |   1000 |

## Melo and final exports

Source folder `output/imagegen/footer-v4/` in `footer-sources.zip`.

The two `melo-*.png` inputs are 832 × 832 crops at (1810, 450) from the upscaled v3 desktop scenes before AVIF encoding.

### Melo in daylight

Inputs in order

1. `output/imagegen/footer-v4/melo-day.png`
2. `public/melo/melo-explorer.webp`
3. `public/melo/melo-companion.webp`

```text
Use case: style-transfer
Image 1 is the exact square edit target, a close-up of Melo sitting with his back to the viewer. Retexture ONLY the seated character in image 1 to match the original storybook character illustrations in images 2 and 3. Use their delicate hand-painted brushwork and fur rendering, keeping the rear view in image 1. This is a material and brushwork pass. Preserve the character's existing silhouette, proportions, angle and all landmarks very precisely for compositing.
Replace the thick, puffy, molded shapes of the feather tufts on both ears with delicate overlapping tapered plumes, subtle curved fine brushstrokes following the growth and soft shadows between layers, like image 2. Fine soft directional brushed violet fur on the back of the head, wispy cream forelock and soft cheek. Preserve the tiny gold code diamond on the back of the head exactly. Render the tail with flowing, softly layered painterly locks with finely tapered strands, violet and cream as in image 3. Matte fabric with soft illustrated folds on the purple hoodie, warm softly textured leather backpack and its existing brass buckles. Honor the existing golden backlighting catching individual strands. Keep color, light direction, intensity and palette close to image 1. Soft, charming and richly illustrated at full size. Avoid sculpted clay, felt, plush toy textures, plastic, hard outlines, individual wiry hairs, grain or excess sharpening.
Lock the camera and preserve exact original framing and scale of image 1. No turn of the head, no face reveal, no change of costume, no new items. Leave the partially visible robot at right, lake, rock, mountains, sky and all pixels around the seated character unchanged. No map, text, interface, border or watermark. Opaque square image.
```

Result `day.png`

### Melo in moonlight

Inputs in order

1. `output/imagegen/footer-v4/day.png`
2. `output/imagegen/footer-v4/melo-night.png`
3. `public/melo/melo-explorer.webp`
4. `public/melo/melo-companion.webp`

```text
Use case: lighting-weather
Relight image 1 to match the night lighting and colors of image 2 exactly. Output a square 1254 x 1254 close-up of this same back view. Image 1 is the locked geometry. Preserve the exact framing and position of every detail, every tapered feather, every tuft, buckle, sleeve fold and fur marking in image 1 for a day/night crossfade. Keep the fine, hand-brushed fur and delicate overlapping plumes, matte cloth and textured leather of image 1, consistent with the original illustrated Melo character references in images 3 and 4. No change to pose, scale, silhouette, expression, outfit or camera.
Only change illumination. Use the exact same cool violet shadow colors, silvery lavender light along left edges, deep violet fabric, muted brown leather, pale cream tuft and tail tip and faint warm amber glint from lower right as image 2. Maintain legibility of the violet fur brushwork in shadows. Preserve the small gold code diamond on back of head. Match the night valley of image 2 behind the character, preserve the partial robot at right edge. No new objects, starbursts, outlines, grain, glow effects, moon, text, interface, border or watermark. Opaque full bleed square art.
```

Result `night.png`

### Compositing and export

Use the [upscaled scenes](#2-exports) before AVIF encoding as the base. Both layouts share the same two character edits. The feathered mask `mask.png` isolates Melo and leaves Orbi outside the edit.

Run these ImageMagick commands in the extracted `output/imagegen/footer-v4/` folder to match the night edit to the day pose and apply the mask. The point pairs depend on the generated images. Check them again if the model changes.

```sh
magick day.png -resize 832x832 melo-edit-day.png
magick night.png -virtual-pixel edge -distort Affine '430,100 449,95 845,100 862,94 655,504 670,497 166,944 165,944 1130,1046 1131,1046 690,1060 692,1060' -resize 832x832 melo-edit-night.png
for theme in day night; do
  magick "melo-edit-$theme.png" mask.png -alpha off -compose copyopacity -composite "melo-cut-$theme.png"
done
```

Place the matching cutout on the upscaled scene with Sharp 0.35.5 using `composite` at the coordinates below, measured from the top left. Encode the opaque result with `avif({ quality: 70, effort: 5, chromaSubsampling: '4:4:4' })`. The gradual sky fade comes from `Footer.astro`.

| Layout  | Left | Top | Dimensions  | Day                                                  | Night                                                    |
| ------- | ---: | --: | ----------- | ---------------------------------------------------- | -------------------------------------------------------- |
| Desktop | 1810 | 450 | 4332 × 1444 | [Day](../../../public/images/footer-day.avif)        | [Night](../../../public/images/footer-night.avif)        |
| Mobile  |  920 | 442 | 3000 × 2000 | [Day](../../../public/images/footer-mobile-day.avif) | [Night](../../../public/images/footer-mobile-night.avif) |

### Night alignment

The original night images had small local offsets from the day images. To keep the characters and terrain still during a crossfade, match the edges in the two scenes and shift the night pixels to the day coordinates. This step used no generation prompt. The archive includes the two night exports before alignment.

Apply the saved displacement map to each uncompressed night composite before the AVIF export above. Red encodes the horizontal sampling offset and green encodes the vertical offset at eight levels per pixel. The maps are specific to these renders.

```sh
magick desktop-source.png \( desktop-alignment.png -filter Cubic -resize '4332x1444!' \) -virtual-pixel edge -interpolate Catrom -compose Displace -define compose:args=15.9375x15.9375 -composite desktop-aligned.png
magick mobile-source.png \( mobile-alignment.png -filter Cubic -resize '3000x2000!' \) -virtual-pixel edge -interpolate Catrom -compose Displace -define compose:args=15.9375x15.9375 -composite mobile-aligned.png
```

## Blog masthead crops

Blog posts show only the top band of the landscape behind the title. These crops replace the full footer scenes there. Sources are the final footer exports in `public/images/`; outputs are in `public/images/blog/`. Run with Pillow 13 from the repository root.

```python
from PIL import Image

for theme in ('day', 'night'):
    scene = Image.open(f'public/images/footer-{theme}.avif').convert('RGB')
    scene.crop((722, 0, 3610, 542)).resize((2560, 480), Image.LANCZOS).save(
        f'public/images/blog/masthead-{theme}.webp', 'WEBP', quality=78, method=6
    )
    scene = Image.open(f'public/images/footer-mobile-{theme}.avif').convert('RGB')
    scene.crop((1000, 0, 2000, 600)).save(
        f'public/images/blog/masthead-mobile-{theme}.webp', 'WEBP', quality=78, method=6
    )
```

The post byline avatar is a crop of `public/images/portrait-pearl-v3-card.webp`:

```python
portrait = Image.open('public/images/portrait-pearl-v3-card.webp')
portrait.crop((0, 0, 512, 304)).resize((172, 102), Image.LANCZOS).save(
    'public/images/blog/author.webp', 'WEBP', quality=84, method=6
)
```
