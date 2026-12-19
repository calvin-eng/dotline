# Dotline asset recovery

The images were subsequently optimized. See `src/imageAssets.ts` and
`docs/assets.json` for current paths. Original-format backups are in
`assets-originals/`, including the PNG formerly named `health_safety.jpg`.

## Result

Recovered 36 distinct image files from the rendered Lovable preview. They are in `public/assets/` and the site now references them through `/assets/` paths. No stock images were added. The image files were copied without resizing or cropping.

The source references `hero-construction.jpg`, which was imported but unused in the supplied route. It was not observed in the rendered page and remains unavailable. The active hero uses `hero_tower.jpg`, which was recovered.

The preview's images were in a project frame and many were lazy-loaded. After opening the frame and visiting the project cards, the browser could bundle the loaded images. Direct unauthenticated access to the preview asset host returned HTTP 403. The recovered files no longer require that host at runtime.

## Previously recovered nine candidates

Each older image was compared visually with its corresponding preview image. All nine matched visually and had zero mean pixel difference after conversion to RGB and resizing to 256 × 256. This comparison establishes visual agreement at that resolution, not original-file provenance. Dimensions and comparison results are in `candidate-comparison.json`.

| File | Visible content | Use in supplied route |
| --- | --- | --- |
| logo.jpg | Yellow Dotline wordmark | Navigation, hero logo slide, footer |
| image_9.jpg | Industrial equipment and a Dotline label | CNG compressor and pipework yard |
| image_13.jpg | Dotline sign and workers at a site | Workshop and steel fabrication |
| image_14.jpg | Worker beside a large wooden gate | Bespoke hardwood gate and joinery |
| image_15.jpg | Worker beneath an overhead structure | Custom pergola and outdoor carpentry |
| image_25.jpg | Building photo and architectural rendering collage | Three-storey apartment block |
| project_3.jpg | Bungalow images in a collage | Bungalow renovation and finishing |
| project_4.jpg | Multi-storey building and rendering collage | Seven-storey residential apartment tower |
| project_6.jpg | Compressor installation labelled for CNG | CNG compressor station |

These labels follow the supplied route. Visual inspection alone cannot verify the location, project identity or precise scope of each job. In particular, confirm the workshop and pergola labels with Dotline before publication.

## Other assets

The recovered set includes the hero, commercial slideshow image, health and safety image, Calrix logo, residential and commercial photos, silo photos, civil works and interior photos. `assets.json` records dimensions, source URLs without query parameters, local paths and route associations for every image.

The preview also uses inline SVG interface icons. The reconstruction keeps its local icon components. No separate original font files or additional standalone banners were observed.

## Display and verification

Project cards and slides use `object-contain` to keep complete images and collages visible. The hero photograph uses `object-cover` as a full-width backdrop and may crop at the edges on narrow screens. Logos use `object-contain`.

Run `npm run build` and `npm run test:browser` to repeat the local checks. The browser test decodes every restored file and checks the rendered images for load failures.
