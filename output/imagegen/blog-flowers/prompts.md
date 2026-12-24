# Field notes flora

## First attempt

OpenAI image_gen with transparent_background set to true. The tool returned HTTP 429 before rendering an image.

References in order

1. `public/melo/melo-studio-small.webp`
2. `public/images/blog/letters-day.webp`

```text
Use case: stylized-concept. A square transparent sprite sheet of four separate gorgeous botanical foreground illustrations in an exact 2 x 2 grid. Each separate drawing fits its own square quadrant with clear transparent gutters between sprites. No grid lines, no background. Use reference 1 for the soft illuminated leaves, wisteria and flowers at the window; reference 2 for the painterly art direction and the flowers in the lower right. Match the cinematic soft-focus pastel storybook art of that world, luminous peach-gold edge light on petals, cool mauve and indigo in the shadows, muted dusky blue-sage leaves. Soft broad strokes, little glowing edges, very simple forms that read beautifully small. Airy and restrained with lots of negative space between stems. Each vignette should feel like a nearby part of the actual landscape, with a couple gently out of focus foreground shapes, not a bouquet or a sticker. No thick outlines, ink, gritty paper, botanical engraving, floral patterned clipart, birds, logos, characters, borders or text.
TOP LEFT quadrant: trailing wisteria canopy from the upper left corner. A slender curved woody branch across the top with a few clusters of softly hanging lavender wisteria blossoms, warm sun filtering through translucent olive leaves. Longest on left and tapering off toward right.
TOP RIGHT quadrant: a small curved-top dusty terracotta countryside mailbox, open with one ivory envelope and tiny gold clasp, on a short wooden post with a few loose purple and cream wildflowers at its base. Isolated, full silhouette.
BOTTOM LEFT quadrant: A breezy wildflower patch growing diagonally from the bottom LEFT corner curving up and to the right, like the bottom right corner of reference 2 flipped. A few slender lilac lupines, two big pale peach cosmos with honey centers seen at angles, blades of golden grass and soft sage foliage. Stems all converge off the left edge, no horizontal ground edge. Keep it asymmetrical with distinct silhouettes.
BOTTOM RIGHT quadrant: A different airy wildflower patch growing diagonally from the bottom RIGHT corner, reaching left. A delicate spray of pale violet and blush five-petal flowers, small yellow buds, leaves in a few broad flowing curves in the foreground. All stems start on the right, no horizontal ground edge. Keep it open and poetic.
All four vignettes are on actual clear alpha. The two bottom drawings never touch each other or the ones above. No sky, backdrop, scenery, framing or typography.
```

## Retry

OpenAI image_gen with transparent_background set to true.

References in order

1. `public/melo/melo-studio-small.webp`
2. `public/images/blog/letters-day.webp`

```text
Use case: stylized-concept. A square transparent sprite sheet of four separate gorgeous botanical foreground illustrations in an exact 2 x 2 grid. Each separate drawing fits its own square quadrant with clear transparent gutters between sprites. No grid lines, no background. Use reference 1 for the soft illuminated leaves, wisteria and flowers at the window; reference 2 for the painterly art direction and the flowers in the lower right. Match the cinematic soft-focus pastel storybook art of that world, luminous peach-gold edge light on petals, cool mauve and indigo in the shadows, muted dusky blue-sage leaves. Soft broad strokes, little glowing edges, very simple forms that read beautifully small. Airy and restrained with lots of negative space between stems. Each vignette should feel like a nearby part of the actual landscape, with a couple gently out of focus foreground shapes, not a bouquet or a sticker. No thick outlines, ink, gritty paper, botanical engraving, floral patterned clipart, birds, logos, characters, borders or text.
TOP LEFT quadrant: trailing wisteria canopy from the upper left corner. A slender curved woody branch across the top with a few clusters of softly hanging lavender wisteria blossoms, warm sun filtering through translucent olive leaves. Longest on left and tapering off toward right.
TOP RIGHT quadrant: a small curved-top dusty terracotta countryside mailbox, open with one ivory envelope and tiny gold clasp, on a short wooden post with a few loose purple and cream wildflowers at its base. Isolated, full silhouette.
BOTTOM LEFT quadrant: A breezy wildflower patch growing diagonally from the bottom LEFT corner curving up and to the right, like the bottom right corner of reference 2 flipped. A few slender lilac lupines, two big pale peach cosmos with honey centers seen at angles, blades of golden grass and soft sage foliage. Stems all converge off the left edge, no horizontal ground edge. Keep it asymmetrical with distinct silhouettes.
BOTTOM RIGHT quadrant: A different airy wildflower patch growing diagonally from the bottom RIGHT corner, reaching left. A delicate spray of pale violet and blush five-petal flowers, small yellow buds, leaves in a few broad flowing curves in the foreground. All stems start on the right, no horizontal ground edge. Keep it open and poetic.
All four vignettes are on actual clear alpha. The two bottom drawings never touch each other or the ones above. No sky, backdrop, scenery, framing or typography.
```

The original transparent render is stored separately at `$HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-ca53d399-ae09-4bef-898e-0f1138622990.png`. The following ImageMagick export keeps the four quadrants together and removes the faint transparency haze at the edges.

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-ca53d399-ae09-4bef-898e-0f1138622990.png -channel A -level 65%,96% +channel -resize 1000x1000 -quality 88 public/images/blog/botanical.webp
```

## Citrus and meadow revision

Built-in OpenAI image_gen with transparent_background set to true and `public/melo/melo-studio-small.webp` as the sole reference.

```text
Create a single square transparent PNG sprite sheet of FOUR isolated garden illustrations, arranged in a precise 2 by 2 grid. All four equally sized quadrants are square. Use the attached studio illustration only as the reference for painterly brushwork, luminous golden backlighting and charming illustrated storybook mood. Invent entirely new plants. Use a sunny citrus, meadow and sea-green palette. Strictly NO PURPLE, NO VIOLET, NO LAVENDER, NO WISTERIA anywhere in this sprite sheet. No long hanging flower clusters. No characters, buildings, backgrounds, lettering or grid lines. True clean transparent negative space between all stems and petals. No haze, no white border, no glow outside silhouettes. Use large readable forms, fine expressive painterly details inside and warm translucent rim light. These should be soft painted fragments of landscape to frame a beautiful blog, never icons or stickers.
TOP LEFT quadrant only: a sweet mandarin tree branch framing the top left corner, sweeping in from the left across the top and tapering off toward the right. Two small round golden-orange mandarins of different sizes hanging near the LEFT, three delicate white five-petal citrus blossoms with golden stamens, a few buds, curved rich jade green leaves with sunlit edges. A few leaves droop lower only at the far left. Leave bottom right of this quadrant empty. No vines.
TOP RIGHT quadrant only: A whimsical vintage seafoam teal metal rural mailbox with its coral-red flag up, open with one ivory envelope and golden seal inside, on a short wooden post with tiny white daisies and fresh grass at its foot. Isolate the whole silhouette, centered with padding.
BOTTOM LEFT quadrant only: a windswept patch of two vermilion red-orange poppies with fluttering translucent crinkled petals and dark centers, one curved poppy bud and delicate golden oat stems and feathery foliage growing from bottom LEFT toward the right. Place the main poppy heads near the middle of this quadrant, not at the leftmost edge. Airy and light. Leave upper right empty.
BOTTOM RIGHT quadrant only: a loose spray of sunny butter-yellow black-eyed Susan flowers with dark brown centers, one larger face near CENTER and two smaller angled blooms, and long slender sage leaves and wild grass, flowing gracefully from the bottom RIGHT corner towards the left. Leave upper left empty.
Each drawing fills its own quadrant, with a slim transparent safety gutter separating all four. Keep all four completely separate on transparent alpha, no overlap.
```

The export uses the alpha channel and chroma to clear the pale margins around the stems while preserving the white flowers and envelope in the top row.

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-61fc63a3-ea46-4d68-98a1-4fc0be6fcc54.png \( +clone -alpha extract -level 83%,95% \) \( -clone 0 -alpha off -colorspace HCL -channel G -separate +channel -level 10%,23% \) \( -clone 1,2 -compose Multiply -composite \) \( -clone 0 -alpha extract -level 94%,96% -fill black -draw 'rectangle 0,627 1254,1254' \) \( -clone 3,4 -compose Lighten -composite \) -delete 1-4 -alpha off -compose CopyOpacity -composite -resize 1000x1000 -quality 88 public/images/blog/botanical.webp
```

## Branch and mailbox export

The index uses only the top row of the previous citrus render. This export reuses its original source, prompt and settings without a new generation.

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-61fc63a3-ea46-4d68-98a1-4fc0be6fcc54.png \( +clone -alpha extract -level 83%,95% \) \( -clone 0 -alpha off -colorspace HCL -channel G -separate +channel -level 10%,23% \) \( -clone 1,2 -compose Multiply -composite \) \( -clone 0 -alpha extract -level 94%,96% -fill black -draw 'rectangle 0,627 1254,1254' \) \( -clone 3,4 -compose Lighten -composite \) -delete 1-4 -alpha off -compose CopyOpacity -composite -crop 1254x627+0+0 +repage -resize 1000x500 -quality 88 public/images/blog/botanical.webp
```

## Archive mailbox export

The citrus branch has been removed from the hero. This export retains only the mailbox from the original render above, with the same prompt and settings and no new generation.

```sh
magick $HOME/.codex/generated_images/01a28ef5-5cbc-7a53-93ab-82838dd85dfe/exec-61fc63a3-ea46-4d68-98a1-4fc0be6fcc54.png \( +clone -alpha extract -level 83%,95% \) \( -clone 0 -alpha off -colorspace HCL -channel G -separate +channel -level 10%,23% \) \( -clone 1,2 -compose Multiply -composite \) \( -clone 0 -alpha extract -level 94%,96% -fill black -draw 'rectangle 0,627 1254,1254' \) \( -clone 3,4 -compose Lighten -composite \) -delete 1-4 -alpha off -compose CopyOpacity -composite -crop 627x627+627+0 +repage -resize 400x400 -quality 88 public/images/blog/botanical.webp
```
