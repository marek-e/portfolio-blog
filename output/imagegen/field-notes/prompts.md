## letters

OpenAI image_gen with transparent_background set to false. The only reference was `public/melo/melo-studio-small.webp`. Original render stored separately at `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-aadece2d-e737-4f8d-8dda-831536db61b6.png`.

```text
Use case: stylized-concept. Create a landscape illustration sheet, aspect 3:2, made of precisely TWO equal horizontal panoramic artwork strips stacked edge to edge, each panorama 3:1. Top half is daytime, bottom half is the identical scene at NIGHT. No white gutters, no border, no typography or graphic design. Reference 1 is the exact character and art style reference for Melo the small purple feather-eared fox explorer and Orbi the flying companion with a round white body, black face, little golden smile, translucent winglets and a single luminous yellow ring. Preserve them faithfully. Change setting, pose and composition.
Two cinematic full bleed panoramic paintings for a website banner, matching the extremely refined warm luminous pastel storybook watercolor digital illustration style of the reference. On the FAR LEFT (inside left 32% of width of each panorama), nestled under the flowering branches of a wisteria tree among meadow wildflowers, Melo is sitting, writing a little cream postcard with a pen on a book, a small stack of leatherbound journals and sealed letters. Orbi hovers to Melo's left with a tiny sealed letter. Charming, tender, close up, characters occupy most of the strip height, both fully visible, delightful expression and details. BACKGROUND: The remaining right TWO THIRDS of each scene is very open dreamy misty sky, blending to very distant faint pastel purple mountain peaks along the bottom edge, wildflowers in bottom right corner. This generous softly colored negative space is essential. No other objects in this area, NO lettering, no cards or frames on right. Upper panorama has peach and blush morning light, pale airy clouds and sunlit lavender flowers. Lower panorama has indigo and deep violet night sky, star points, tiny fireflies, moonlit flowers and rich amber lantern light on Melo and Orbi. Exactly the same poses and framing in each half. No UI, absolutely no text or dividing line.
```

Export from the project root using ImageMagick.

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-aadece2d-e737-4f8d-8dda-831536db61b6.png -crop 1536x508+0+0 +repage -quality 86 public/images/blog/letters-day.webp
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-aadece2d-e737-4f8d-8dda-831536db61b6.png -crop 1536x508+0+516 +repage -quality 86 public/images/blog/letters-night.webp
```

## stories

OpenAI image_gen with transparent_background set to false. The only reference was `public/melo/melo-studio-small.webp`. Original render stored separately at `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-0f3c518b-31ce-443c-8a31-56813b460e8e.png`.

The JSON string preserves spaces before the line breaks in the original prompt.

```json
"Use case: stylized-concept. A 3:2 landscape sheet of FOUR richly illustrated rectangular landscape paintings, arranged as a precise 2 by 2 grid. All four paintings equal sized, 3:2 each, full bleed edge to edge, no frame, no dividing border or padding, no typography, logos or words. Original polished hand-painted adventure storybook illustrations. Reference 1 is the exact style and character reference for Melo the small lavender fox with feathered purple ears, cream face, glowing golden diamond forehead mark, navy hoodie and little leather explorer backpack, and Orbi the small flying robot with translucent winglets, glossy black face with a smiling golden expression, white round shell and thin luminous orbit ring. Keep their shapes and proportions. Every painting is a different moment and composition, strongly readable thumbnail silhouettes, gorgeous atmospheric depth, sunlit or moonlit edges, delicate brushwork and cinematic lighting.\nTOP LEFT: Coffee break. A sunny alpine cabin balcony, golden light with far peach and lavender mountains and pines. Closeup 3/4 view of happy Melo on left, taking a break holding a big steaming creamy mug of coffee in two paws. An open violet laptop on the right, with tiny glowing golden translucent stacked squares floating above it, arranged by Orbi. Sunbeams, purple flowers. \nTOP RIGHT: Cognitive debt. At night, Melo alone seen from behind on a hilltop beside a small brass telescope looking up in wonder at a bright glowing constellation tracing the unmistakable silhouette of a human brain in a deep indigo galaxy sky. Luminous star connections and a violet Milky Way, tiny astronomical observatory on right on distant mountain. \nBOTTOM LEFT: Hidden layers. Orbi alone peering curiously at two overlapping transparent floating blue glass panels suspended above a turquoise alpine lake, a bright big white mouse cursor on the front pane and a vivid coral red physical push button concealed on the back one. Emerald pines, bright summery blue mountains, sunny sky. Intriguing optical illusion, no text.\nBOTTOM RIGHT: An improvised outdoor cinema. Melo in profile at far left standing on a hill, presenting a slide with a luminous geometric mountain landscape graphic and a rising plotted line on a floating large cream rectangular projection screen on right. Golden dusk mountain peaks, fireflies. No text. All four cinematic paintings fill their quadrants with completely separate scenes."
```

Export from the project root using ImageMagick.

```sh
mkdir -p artifacts/field-notes-originals
cp -n public/images/blog/postcard-*.webp artifacts/field-notes-originals/
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-0f3c518b-31ce-443c-8a31-56813b460e8e.png -crop 762x506+3+3 +repage -quality 86 public/images/blog/postcard-0.webp
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-0f3c518b-31ce-443c-8a31-56813b460e8e.png -crop 762x506+771+3 +repage -quality 86 public/images/blog/postcard-1.webp
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-0f3c518b-31ce-443c-8a31-56813b460e8e.png -crop 762x506+3+515 +repage -quality 86 public/images/blog/postcard-2.webp
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-0f3c518b-31ce-443c-8a31-56813b460e8e.png -crop 762x506+771+515 +repage -quality 86 public/images/blog/postcard-3.webp
```

## poses

OpenAI image_gen with transparent_background set to true. The only reference was `public/melo/melo-studio-small.webp`. Original render stored separately at `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-ed2c8e52-656a-461e-9306-326db776b990.png`.

```text
Use case: stylized-concept. A wide 2:1 sprite sheet with exactly TWO separate detailed full body illustrations on a completely transparent background. Reference 1 is the character identity and style for Melo the tiny cream-faced purple fox explorer with big violet feathered ears, a cream forelock, glowing gold diamond mark on forehead, purple hoodie, leather backpack, and fluffy purple tail with ivory tip. Preserve precise character and softly painted storybook illustration quality with warm golden rim light. LEFT HALF: Melo crouches, detective style, looking curiously at us through a round brass magnifying glass in one paw, one eye enlarged by the lens, adorably puzzled. RIGHT HALF: same Melo quietly sitting reading a deep violet book with a golden star on the cover, eyes looking down at the pages, fluffy tail curled around feet. The full silhouettes are completely separate and centered within their square halves of the image with room above the ears and below feet. No floor, backgrounds, framing, shadows outside silhouettes, white outlines, words or typography, no robot. Transparent background.
```

Export from the project root using ImageMagick.

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-ed2c8e52-656a-461e-9306-326db776b990.png -crop 946x887+0+0 +repage -resize 380x -quality 87 public/images/blog/detective.webp
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-ed2c8e52-656a-461e-9306-326db776b990.png -crop 756x887+1000+0 +repage -resize 320x -quality 87 public/images/blog/reading.webp
```

The pre-export backup in artifacts/field-notes-originals was moved to /private/tmp/field-notes-originals-1703 after export.

## skills

OpenAI image_gen with transparent_background set to false. The only reference was `public/melo/melo-studio-small.webp`. Original render stored separately at `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-8ce0ec2e-850a-41de-ac54-25c529f64fb1.png`.

```text
Use case: stylized-concept. A single 3:2 landscape illustration, full bleed edge to edge, absolutely no words, borders or graphics. An editorial postcard titled The missing piece, illustrated only, no title printed. Use reference 1 for the exact lighting, design language, materials, purple palette, alpine mountains and Orbi the tiny silver wing-eared spherical robot with a glossy black face, glowing golden smile and thin luminous orbit. An intimate close-up of the fox explorer's OPEN leather and plum canvas backpack on a sun-drenched alpine meadow ledge covered in little purple gentian and golden wildflowers. The backpack takes up half the image at center-left. Inside is a perfectly organized set of little explorer tools in sewn pockets: tiny brass telescope, rolled parchment, compass, screwdriver, and blue sketchbook with a golden star. One empty leather loop. Orbi alone hovers on the right, levitating the missing little golden wrench above the loop in a warm shaft of magical light. Misty layers of alpine mountains, emerald valley and tiny river in the distance, bright peach sunrise, a few leaves at top. Beautiful readable silhouette, hand painted adventure storybook illustration with premium warm cinematic detail. No fox in this one, no human, no typography or watermark.
```

Export from the project root using ImageMagick.

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-8ce0ec2e-850a-41de-ac54-25c529f64fb1.png -resize 900x600 -quality 86 public/images/blog/postcard-4.webp
```

## Article-specific postcards

Each cover uses the built-in OpenAI image_gen tool with `transparent_background` set to `false`, no reference images, and no retries. The original renders are stored separately at the source paths below.

### Prompt caching

Source `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-dff149d0-5610-458f-8aea-c9f23541907a.png`

```text
Create a single full-bleed landscape editorial illustration, 3:2 horizontal. A beautiful, whimsical, hand-painted gouache print for a developer's illustrated field journal. Cinematic light, luminous color, confident blocks of shadow and warm rim light, tactile paper grain, visible brushwork, thoughtful graphic composition and atmospheric depth. One immediately readable visual metaphor, strong silhouettes and large shapes that work at thumbnail size. Rich and sophisticated, never corporate stock art. Keep the focal subject away from the top right corner, where a small real postmark will be placed later. The artwork extends all the way to all four edges. No frame, border, tape, stamp, letter, title, caption, legible text, watermark, signature or logo. No flowers, no animals, no cute characters, no mascots or floating robot companions.
Prompt caching and the price of a coffee break. A magical still life on a wooden developer's desk at sunrise. A BIG ivory ceramic cup of black coffee in the lower left foreground, golden reflections and fine curling steam. A striking brass hourglass just right of center, as tall as the cup is wide, filled with glowing golden pixel squares instead of grains of sand. Inside its lower glass chamber the pixels form a neat stack of translucent warm amber cache tiles, one tile crumbling away into the light. The symbolism of time running out must read instantly. In soft focus behind them is part of an open dark laptop with glowing teal and coral syntax strokes. Beautiful morning sun cuts diagonally across the scene through window blinds, burnt orange, buttery yellow, apricot and dark peacock-blue shadows. Close low three-quarter view. Do not populate with extra desk items.
```

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-dff149d0-5610-458f-8aea-c9f23541907a.png -resize 1080x720 -quality 86 public/images/blog/postcard-0.webp
```

### Cognitive debt

Source `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-3ca289d4-ef5f-4341-9bdb-9f1dcd5df3b7.png`

```text
Create a single full-bleed landscape editorial illustration, 3:2 horizontal. A beautiful, whimsical, hand-painted gouache print for a developer's illustrated field journal. Cinematic light, luminous color, confident blocks of shadow and warm rim light, tactile paper grain, visible brushwork, thoughtful graphic composition and atmospheric depth. One immediately readable visual metaphor, strong silhouettes and large shapes that work at thumbnail size. Rich and sophisticated, never corporate stock art. Keep the focal subject away from the top right corner, where a small real postmark will be placed later. The artwork extends all the way to all four edges. No frame, border, tape, stamp, letter, title, caption, legible text, watermark, signature or logo. No flowers, no animals, no cute characters, no mascots or floating robot companions.
Cognitive debt: keeping the ability to think when you delegate coding to AI. A poetic double exposure in a deep indigo night. One monumental, elegant dark inky silhouette of a human head and neck in side profile FACING LEFT in the center against a periwinkle twilight sky. Inside the silhouette ONLY, the mind is a vast winding labyrinth in midnight blue, seen in perspective, a single tiny warm lantern carried by a little silhouetted human explorer lighting one winding golden path through the maze towards a radiant star. The labyrinth forms the shape of the brain without literal anatomy. A few faint trails of digital squares disperse from the back of the head to the right into the night. One coherent, striking illustration with strong graphic negative space. No other faces. Luminous electric blue, indigo, golden lemon, violet dusk.
```

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-3ca289d4-ef5f-4341-9bdb-9f1dcd5df3b7.png -resize 1080x720 -quality 86 public/images/blog/postcard-1.webp
```

### Clickjacking

Source `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-7a142335-3db8-4e5a-8344-5fe7f46b4914.png`

```text
Create a single full-bleed landscape editorial illustration, 3:2 horizontal. A beautiful, whimsical, hand-painted gouache print for a developer's illustrated field journal. Cinematic light, luminous color, confident blocks of shadow and warm rim light, tactile paper grain, visible brushwork, thoughtful graphic composition and atmospheric depth. One immediately readable visual metaphor, strong silhouettes and large shapes that work at thumbnail size. Rich and sophisticated, never corporate stock art. Keep the focal subject away from the top right corner, where a small real postmark will be placed later. The artwork extends all the way to all four edges. No frame, border, tape, stamp, letter, title, caption, legible text, watermark, signature or logo. No flowers, no animals, no cute characters, no mascots or floating robot companions.
Clickjacking, the trick of a hidden UI layer. A bold optical illusion, two large parallel floating browser window panes at a dramatic three-quarter angle, offset from each other against a deep petrol-teal to turquoise studio backdrop, simple and clean. The front pane is transparent icy cyan glass and has a large inviting mint green pill button with a white check mark. Just behind it the second pane hides a vivid scarlet red button with a white five-point star. Show both buttons clearly, slightly offset to reveal the trick. A single oversized iconic white mouse arrow cursor with a dark outline in front, tip just touching the mint button with a tiny yellow click flash. Tiny dots on the window bars only, no words. Large, tactile forms, luminous rim light and refraction, mint and red-orange contrast. No scenery, human hands or eyes.
```

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-7a142335-3db8-4e5a-8344-5fe7f46b4914.png -resize 1080x720 -quality 86 public/images/blog/postcard-2.webp
```

### Slidev

Source `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-a6b1be18-5977-4f10-86e8-1fbb20b28399.png`

```text
Create a single full-bleed landscape editorial illustration, 3:2 horizontal. A beautiful, whimsical, hand-painted gouache print for a developer's illustrated field journal. Cinematic light, luminous color, confident blocks of shadow and warm rim light, tactile paper grain, visible brushwork, thoughtful graphic composition and atmospheric depth. One immediately readable visual metaphor, strong silhouettes and large shapes that work at thumbnail size. Rich and sophisticated, never corporate stock art. Keep the focal subject away from the top right corner, where a small real postmark will be placed later. The artwork extends all the way to all four edges. No frame, border, tape, stamp, letter, title, caption, legible text, watermark, signature or logo. No flowers, no animals, no cute characters, no mascots or floating robot companions.
Slidev, turning code into beautiful interactive talks. An intimate evening cinema in a developer's conference hall. A small laptop at the lower left with colorful abstract syntax lines sends a luminous triangular projector beam diagonally across the composition, transforming little fragments of code into a brilliant giant widescreen presentation slide floating above the stage in the center-right. The slide is a striking geometric mountain range rendered in faceted coral, ochre and violet with a large pale round setting sun and a few minimal graphic bars, no legible text. Silhouettes of heads of the seated audience along the very bottom, warm amber stage lights in the rafters, curved rows of seats, dark wine-colored theatre, rich ultramarine shadows. Clear sense of performance. The slide is the hero.
```

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-a6b1be18-5977-4f10-86e8-1fbb20b28399.png -resize 1080x720 -quality 86 public/images/blog/postcard-3.webp
```

### Agent skills

Source `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-a3fbb4d0-8048-4c90-b65b-c48facd3a0db.png`

```text
Create a single full-bleed landscape editorial illustration, 3:2 horizontal. A beautiful, whimsical, hand-painted gouache print for a developer's illustrated field journal. Cinematic light, luminous color, confident blocks of shadow and warm rim light, tactile paper grain, visible brushwork, thoughtful graphic composition and atmospheric depth. One immediately readable visual metaphor, strong silhouettes and large shapes that work at thumbnail size. Rich and sophisticated, never corporate stock art. Keep the focal subject away from the top right corner, where a small real postmark will be placed later. The artwork extends all the way to all four edges. No frame, border, tape, stamp, letter, title, caption, legible text, watermark, signature or logo. No flowers, no animals, no cute characters, no mascots or floating robot companions.
Reusable skills for AI coding agents: an overhead view of a beautifully organized craftsperson's case of modular instruction cards, on a dark forest green drafting table. Three chunky ivory square cards with color tabs, each with a single big hand-printed symbol (a wrench, branching git nodes, and code angle brackets) and a few painted lines suggesting instructions. The central hero object is a large ochre-gold jigsaw puzzle piece engraved with the code symbol </> hovering exactly over its matching empty slot in the middle of a partially assembled dark teal circuit board in the right foreground. Tiny golden contact paths on the board, glint of light beneath the hovering piece. Make the puzzle fit and the idea of inserting the missing skill visually obvious. Beautiful raking sunlight. Antique brass fittings, cyan ink, buttery parchment and dark jade. No literal words.
```

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-a3fbb4d0-8048-4c90-b65b-c48facd3a0db.png -resize 1080x720 -quality 86 public/images/blog/postcard-4.webp
```

### Hello World

Source `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-6d49950d-d03e-4401-91b6-bed78dbd7061.png`

```text
Create a single full-bleed landscape editorial illustration, 3:2 horizontal. A beautiful, whimsical, hand-painted gouache print for a developer's illustrated field journal. Cinematic light, luminous color, confident blocks of shadow and warm rim light, tactile paper grain, visible brushwork, thoughtful graphic composition and atmospheric depth. One immediately readable visual metaphor, strong silhouettes and large shapes that work at thumbnail size. Rich and sophisticated, never corporate stock art. Keep the focal subject away from the top right corner, where a small real postmark will be placed later. The artwork extends all the way to all four edges. No frame, border, tape, stamp, letter, title, caption, legible text, watermark, signature or logo. No flowers, no animals, no cute characters, no mascots or floating robot companions.
Hello World. Launching a developer's personal blog. A wide-open laptop with a simple glowing code editor showing just a few small abstract colored syntax marks, a single white paper airplane emerging from the luminous screen soaring towards an open studio window that looks over a sunrise and receding blue hills. A generous airy, quiet composition, soft sky blue shadows, peaches and cream highlights, warm maple desktop, paper textures. No humans. The soaring paper plane is the main subject.
```

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-6d49950d-d03e-4401-91b6-bed78dbd7061.png -resize 1080x720 -quality 86 public/images/blog/postcard-5.webp
```

## Postcard locations

The exports above wrote to `public/images/blog/postcard-<n>.webp`. The files were then moved next to each post's assets, unchanged:

```sh
git mv public/images/blog/postcard-0.webp src/assets/blog/prompt-caching-claude-code/postcard.webp
git mv public/images/blog/postcard-1.webp src/assets/blog/cognitive-debt/postcard.webp
git mv public/images/blog/postcard-2.webp src/assets/blog/clickjacking/postcard.webp
git mv public/images/blog/postcard-3.webp src/assets/blog/slidev-ai-stunning-presentations-as-a-developer/postcard.webp
git mv public/images/blog/postcard-4.webp src/assets/blog/agent-skills-the-missing-piece-of-your-ai-workflow/postcard.webp
git mv public/images/blog/postcard-5.webp src/assets/blog/postcard.webp
```

New postcards export to `src/assets/blog/<slug>/postcard.webp`.
