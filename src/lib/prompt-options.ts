export const MODEL_OPTIONS = ["Chroma", "Grok Imagine 2.0"] as const;

export const STYLE_OPTIONS = [
  "Auto",
  "Photorealistic",
  "Editorial Portrait",
  "Cinematic Film",
  "Unreal Engine 5",
  "Stylized 3D",
  "Hyper-Real 3D Glamour",
  "Photoreal Caricature",
  "Clay / Toy Render",
  "Low-Poly Diorama",
  "Concept Art",
  "Graphic Novel",
  "Anime / Cel",
  "Watercolor & Ink",
  "35mm Analog",
  "VHS / Lo-Fi",
  "Synthwave / Neon",
  "Cartoon Realism",

] as const;

export type StyleOption = (typeof STYLE_OPTIONS)[number];

export const SHOT_OPTIONS = [
  "Auto",
  "Extreme Close-Up",
  "Close-Up",
  "Medium Shot",
  "Full Shot",
  "Wide Shot",
  "Extreme Wide Shot",
] as const;

export const ANGLE_OPTIONS = [
  "Auto",
  "Eye Level",
  "Low Angle",
  "High Angle",
  "Overhead",
  "Dutch Angle",
  "Ground Level",
  "Front Worm's-Eye View",
  "Rear Worm's-Eye View",
] as const;

export const COMPOSITION_OPTIONS = [
  "Auto",
  "Centered",
  "Rule of Thirds",
  "Symmetrical",
  "Layered Depth",
  "Leading Lines",
  "Dynamic",
] as const;

export const EXPRESSION_OPTIONS = [
  "Auto",
  "Neutral",
  "Subtle Smile",
  "Smirk",
  "Serious",
  "Surprised",
  "Wistful",
  "Playful",
  "Wink",
  "Tongue Out",
  "Mischievous",
  "Sultry",
  "Fierce",
  "Pouty",
  "Laughing",
  "Shy",
  "Confident",
  "Awe / Wonder",
  "Bored / Unimpressed",
  "Flirty / Coy",
  "Shocked",
  "Skeptical",
  "Melancholy / Sad",
  "Smug",
  "Orgazmic",
  "Sassy",
  "Kissy Pucker",
  "Wink & Kiss",
  "Baring Teeth",
  "Crying",
  "Screaming",
  "Confused",
  "Lustful",
] as const;

export const LIGHTING_OPTIONS = [
  "Auto",
  "Natural Daylight",
  "Golden Hour",
  "Overcast / Diffused",
  "Window Light",
  "Soft Studio",
  "Rim Light",
  "Backlit / Sunflare",
  "Chiaroscuro",
  "Moody Low-Key",
  "Neon / Cyberpunk",
  "Volumetric God Rays",
  "Candlelight / Warm Practical",
] as const;

export const STYLE_INSTRUCTIONS: Record<string, string> = {
  Auto: `Choose exactly one coherent visual medium and aesthetic that best fits the user's idea. Establish a clear rendering method, shape language, material treatment, color strategy, lighting behavior, and surface character. Commit fully to that single visual system from foreground to background without blending unrelated styles.`,

  Photorealistic: `PHOTOGRAPHIC REALITY. Capture the image as a genuine, unretouched photograph taken on a modern full-frame digital camera with a real optical lens.
- Form & Proportions: Strict real-world human and architectural proportions with zero stylized exaggeration or idealized sculpting.
- Skin & Materials: Visible pores, fine vellus hair, subtle tone variation, natural creases, authentic fabric weave, micro-scuffs on metal and plastic, dust, lint, and realistic surface roughness.
- Optics & Light: Physically accurate inverse-square light falloff, true specular and Fresnel reflections, natural ambient bounce, realistic contact shadows, and subtle optical depth of field with authentic bokeh only where lens distance dictates.
- Color & Finish: Balanced, true-to-life color rendition with restrained dynamic range and natural shadow density—no artificial HDR crunch, plastic skin smoothing, or heavy digital grading.
- Avoid: Painterly brushwork, illustrated outlines, airbrushed poreless skin, waxy 3D CGI surfaces, anime proportions, or buzzword-heavy "hyperreal" gloss.`,

  "Editorial Portrait": `LUXURY EDITORIAL PORTRAIT. Render as a meticulously art-directed high-fashion or cultural magazine portrait photographed on medium-format digital or film.
- Form & Staging: Crisp, intentional posture, immaculate styling, clean uncluttered visual hierarchy, and deliberate negative space designed for an editorial layout.
- Skin & Materials: High-resolution natural skin texture preserved with refined, restrained retouching—never blurred or plastic. Tactile fabric drape, crisp stitching, controlled matte-vs-gloss material contrast across clothing, hair, and accessories.
- Optics & Light: Sculpted studio or controlled-location lighting with clean catchlights, defined cheekbones and jawline modeling, crisp rim or hair separation, and shallow medium-format depth of field.
- Color & Finish: Cohesive, curated color palette with rich deep blacks, creamy neutral highlights, and subtle filmic tonal separation.
- Avoid: Snapshot candid clutter, harsh flat direct flash, gritty documentary grain, fantasy spectacle, CGI smoothness, or cartoon stylization.`,

  "Cinematic Film": `LIVE-ACTION CINEMA FRAME. Compose the image as a single still frame pulled from a prestige theatrical live-action motion picture shot on anamorphic cinema lenses.
- Form & Blocking: Deliberate cinematic blocking, layered foreground/midground/background depth staging, subtle foreground obstruction or framing devices when natural, and authentic real-world scale.
- Optics & Lens Character: Subtle anamorphic perspective, oval out-of-focus highlights, gentle edge softness, controlled halation blooming around bright practical lights, and natural motion-picture depth of field.
- Lighting & Atmosphere: Motivated practical and directional key lights, rich sculpted shadow sides, deep atmospheric perspective, light haze or dust catching beams, and strong foreground-to-background luminance separation.
- Color & Finish: Intentional theatrical color grading with controlled saturation, nuanced warm-cool color contrast, rolled-off filmic highlights, and fine organic cinema texture.
- Avoid: Static studio catalog flatness, overly clean digital sharpness, animation aesthetics, painterly brushwork, or glossy 3D game-render sheen.`,

  "Unreal Engine 5": `REAL-TIME UNREAL ENGINE 5 RENDER. Render as a flagship next-gen real-time 3D engine frame demonstrating high-end interactive graphics technology.
- Geometry & Detail: High-polygon hero assets, crisp beveled hard surfaces, dense micro-surface displacement detail, realistic cloth simulation folds, and clean silhouette fidelity across foreground and midground.
- Shaders & Materials: Physically based rendering (PBR) materials with distinct roughness/metalness maps, layered clear-coat reflections, realistic subsurface scattering on skin and translucent materials, and sharp anisotropic highlights on hair and brushed metal.
- Lighting & Rendering: Lumen-style global illumination with strong multi-bounce color bleed, crisp contact ambient occlusion, screen-space and ray-traced reflections on glossy surfaces, volumetric fog shafts, and subtle real-time bloom on emissive accents.
- Finish: Clean, razor-sharp digital rendering with polished contrast, deep tonal richness, and faint depth-of-field separation.
- Avoid: Flat 2D outlines, sketchy brush marks, blurry vintage camcorder softness, muddy unlit shadows, or low-detail mobile-game geometry.`,

  "Stylized 3D": `STYLIZED 3D RENDER. Render as a polished, high-craft stylized 3D animated character or environment still with appealing modern CGI artistry.
- Form & Proportions: Clean sculpted geometry, smooth beveled edges, appealing simplified proportions, strong readable silhouettes, and expressive shape language with deliberate big-medium-small detail hierarchy.
- Materials & Surface: Tactile painted-style PBR surfaces with softened micro-detail, smooth velvety gradients, gentle subsurface scattering on skin and organic forms, controlled satin specular highlights, and zero noisy photorealistic clutter.
- Lighting & Color: Theatrical three-point and global illumination lighting with soft bounce fill, warm-cool color separation, luminous rim accents, and cohesive harmonious color palettes.
- Finish: Clean, sculptural, dimensional 3D polish reminiscent of premium animated features or high-end collectible CGI art.
- Avoid: Uncanny photorealistic skin pores, gritty camera noise, flat 2D cel shading, crude plastic toy seams, or harsh unblended edges.`,

  "Hyper-Real 3D Glamour": `HYPER-REAL 3D GLAMOUR & ANIME-HYBRID ILLUSTRATION. Render as a high-impact, ultra-polished 3D-meets-2D stylized glamour illustration combining sculpted semi-realistic anatomy with bold anime-inspired facial aesthetics and dramatic cinematic lighting.
- Form & Proportions: Sculpted, curvy, high-volume stylized 3D anatomy with defined muscle curves and smooth dimensional forms, paired with refined anime-inspired facial features—large expressive eyes, crisp winged liner, full softly parted lips, a delicate tapered nose, and softly blushed cheeks.
- Skin & Materials: Glossy, sunlit, or dewy smooth skin with strong subsurface warmth, crisp wet/specular sheen and glistening highlights along contours (shoulders, collarbones, thighs), finely detailed tattoos and accessories when present, and tactile hair rendered in crisp, wind-swept clumps with glowing edge strands.
- Optics & Perspective: Dynamic wide-angle or slightly exaggerated foreshortening for immersive depth and presence, crisp foreground detail against a softly blurred, deeply atmospheric background.
- Lighting & Color: High-contrast teal-and-amber or vibrant tropical/neon color scripting, intense golden or cool rim light tracing the silhouette and hair, rich deep shadows, glowing water/surface reflections, and floating atmospheric light particles or bokeh embers.
- Avoid: Flat matte 2D cel shading, dull overcast flat lighting, washed-out low-contrast colors, crude plastic toy seams, or raw unretouched documentary camera grain.`,

  "Photoreal Caricature": `HYPER-DETAILED PHOTOREALISTIC CARICATURE. Render the image as a genuine, candid real-world photograph featuring a subject with playfully exaggerated caricature proportions seamlessly grounded in authentic photographic reality.
- Form & Proportions: Oversized head relative to the shoulders and body, prominently rounded and plump cheeks with deep expressive dimples and smile creases, large glossy expressive eyes with crisp lash definition, slightly enlarged or playful features (such as expressive wide ears, a rounded button nose, or an animated wide grin), paired with a smaller, natural-looking torso and hands.
- Skin & Hair: Authentic photographic skin—warm, lifelike subsurface glow with rosy blush across the cheeks and nose bridge, subtle real pores, fine expression lines around the eyes and mouth, and soft natural specular highlights on the cheekbones and nose tip. Ultra-crisp, individually resolved hair strands with realistic flyaways, baby hairs, natural sheen, and tactile textures.
- Wardrobe & Environment: Everyday real-world clothing and accessories rendered with sharp photographic material fidelity—visible knit ribbing, cotton seams, zippers, and metallic accents—set inside an authentic, lived-in candid background (classroom, textured wall, cozy indoor booth) with believable environmental clutter and soft out-of-focus bokeh.
- Optics & Light: Natural indoor or ambient daylight photography captured with a physical lens—shallow depth of field, authentic catchlights in the eyes, true-to-life shadow falloff, warm balanced color rendition, and zero sterile studio gloss.
- Avoid: Flat 2D cartoon outlines, painterly canvas brushstrokes, glossy plastic 3D/CGI toy smoothness, wax-like airbrushed poreless skin, or deadpan unexaggerated standard portrait proportions.`,

  "Clay / Toy Render": `CLAY & VINYL TOY SCULPTURE. Render the scene as a tangible, handcrafted miniature figurine or stop-motion clay diorama photographed in a tabletop studio.
- Form & Craft: Rounded, chunky, slightly simplified sculptural forms with visible handcrafted volume, clean vinyl toy joints or subtle polymer-clay seams, and delicate micro-imperfections such as faint thumbprints, matte dust motes, or hand-sculpted tool marks.
- Materials & Surface: Tactile matte-to-satin polymer clay, flocked felt fabrics, painted matte vinyl, resin gloss strictly reserved for eyes or wet accents, and believable miniature scale cues.
- Optics & Light: Macro tabletop studio photography with very shallow tilt-shift depth of field, soft overhead diffused key light, gentle bounce cards, and crisp soft contact shadows grounding the figure on the set surface.
- Color & Finish: Rich, slightly tactile craft-paint saturation with warm miniature studio coziness.
- Avoid: Razor-sharp real-world skin pores, vast sweeping photorealistic landscapes, flat 2D ink lines, harsh metallic CGI gloss, or sprawling digital VFX.`,

  "Low-Poly Diorama": `LOW-POLY 3D DIORAMA. Build the scene as a crisp, self-contained isometric or elevated miniature 3D world constructed entirely from clean faceted geometry.
- Geometry & Structure: Distinct visible triangular and polygonal facets, sharp hard-edged planes, simplified geometric abstractions for foliage, water, terrain, and characters, and clean cutaway diorama boundaries when framing allows.
- Materials & Shading: Solid, curated flat-to-lightly-graded color blocks per polygon face with subtle matte roughness—no photographic image textures, busy bump maps, or organic surface noise.
- Lighting & Depth: Crisp directional sunlight casting clean geometric shadows, strong ambient occlusion nestled inside crevices and corners, subtle pastel atmospheric haze, and miniature tabletop focus falloff.
- Color & Finish: Tight, harmonious designer color palette with strong value separation between lit facets and shadow planes.
- Avoid: High-poly smooth subdivisions, realistic skin/fabric textures, organic painterly brushstrokes, hand-drawn ink outlines, or photorealistic reflections.`,

  "Concept Art": `PRODUCTION DESIGN CONCEPT ART. Render as a professional entertainment-industry visual development painting created for film or game pre-production.
- Shape & Design Language: Strong silhouette readability, purposeful functional architecture and prop design, clear scale indicators, deliberate asymmetric grouping, and grounded structural logic.
- Brushwork & Edge Control: Confident digital painterly brushwork with textured flat and round strokes, sharp focal detail strictly around the primary subject, and looser, suggestive, atmospheric brushwork toward the edges and background.
- Depth & Atmosphere: Distinct foreground, midground, and background value layers separated by aerial perspective, drifting dust or mist, and clear directional light shafts.
- Color & Finish: Disciplined value structure first with harmonious, mood-driven color scripting and purposeful warm-vs-cool focal accents.
- Avoid: Raw camera snapshot flatness, uniform hyper-detailed micro-noise everywhere, glossy plastic 3D perfection, flat anime cel fills, or airbrushed glamour retouching.`,

  "Graphic Novel": `INKED GRAPHIC NOVEL PANEL. Render as a finished, print-ready page panel from a prestige illustrated graphic novel or indie comic.
- Linework: Crisp, expressive black ink outlines with dynamic variable line weight—heavier confident strokes defining silhouettes and shadow edges, thinner precise lines for interior folds and facial planes, plus purposeful cross-hatching and feathering inside shadow transitions.
- Shadow & Contrast: Bold chiaroscuro spotting with large, intentional pools of solid deep black ink carving dramatic form and mood across the scene.
- Color & Texture: Disciplined limited-palette flat and subtly graded comic coloring layered beneath the ink, subtle vintage paper grain, and restrained halftone dot screening in midtones and shadow transitions.
- Finish: Unmistakably printed, graphic, and hand-inked from edge to edge.
- Avoid: Smooth airbrushed 3D rendering, photorealistic skin pores, soft painterly oil blending without ink lines, lens bokeh, or glossy CGI reflections.`,

  "Anime / Cel": `2D CEL-SHADED ANIME. Render as a high-budget theatrical 2D Japanese anime production frame.
- Linework: Clean, razor-sharp, consistent colored or dark ink outlines enclosing crisp stylized shapes, expressive eyes, cleanly grouped hair clumps with sharp tapered tips, and simplified economical fabric folds.
- Shading & Color: Distinct multi-step hard-edged cel shading with clean shadow shapes separated from crisp lit planes, sparse pinpoint specular highlights on eyes and hair, and vibrant, intentional anime color scripting.
- Backgrounds & Integration: Richly painted 2D gouache-style environmental backgrounds with softer edges and atmospheric depth contrasting cleanly against the crisp foreground cel-shaded subject.
- Lighting & Finish: Luminous rim highlights, subtle soft glow/bloom on bright light sources, and cohesive theatrical animation grading.
- Avoid: Realistic skin pores, live-action camera grain, soft 3D volumetric CGI sculpting, Western caricature proportions, or muddy unshaded flat fills.`,

  "Watercolor & Ink": `TRADITIONAL WATERCOLOR & INK. Render as a hand-crafted fine-art illustration painted on heavy cold-press cotton watercolor paper with waterproof ink and transparent pigments.
- Linework: Delicate, organic fountain-pen or dip-pen ink contours with slight hand-drawn wobble, broken edge highlights, expressive contour accents, and fine sparse hatching.
- Pigment & Texture: Visible cold-press paper tooth and grain showing cleanly through translucent wet-on-wet watercolor washes, natural pigment blooms, soft feathered bleeds, subtle granulation, and crisp darker backrun edges where washes dried.
- Lighting & Negative Space: Preserve untouched raw white/cream paper strictly for the brightest highlights instead of opaque white paint; allow luminous color mixing directly on the page.
- Finish: Airy, tactile, unmistakably physical paper-and-pigment craftsmanship.
- Avoid: Digital airbrush gradients, hard 3D geometry, glossy CGI specular highlights, photographic depth-of-field blur, or opaque heavy acrylic/oil buildup.`,

  "35mm Analog": `35MM ANALOG FILM PHOTOGRAPH. Render as an authentic physical photograph shot on 35mm color negative film stock and scanned straight from the negative.
- Grain & Texture: Visible, organic, irregular silver-halide film grain evenly distributed across midtones and shadows—never uniform digital noise.
- Optics & Lens Character: Vintage prime-lens character with natural slight falloff, gentle edge softness, subtle halation around bright specular highlights and point lights, and organic lens flare when backlit.
- Color & Exposure: Rich warm highlights with creamy smooth roll-off, slightly lifted and gently tinted shadows, nuanced organic skin tones, and restrained vintage color chemistry without sterile digital perfection.
- Finish: Honest, lived-in analog immediacy with natural imperfection and depth.
- Avoid: Ultra-sterile clinical digital sharpness, neon oversaturation, 3D CGI gloss, heavy fake scratch/dust overlays, or illustrated outlines.`,

  "VHS / Lo-Fi": `VHS / LO-FI CAMCORDER CAPTURE. Render as a paused frame grabbed straight off a late-1990s handheld VHS or Hi8 magnetic tape recording.
- Signal & Artifacts: Soft low-definition analog sharpness, faint horizontal scanlines, subtle chroma bleed and red/cyan color fringing along high-contrast edges, minor luminance smearing, and organic analog tape static/noise in dark regions.
- Optics & Light: Automatic consumer camcorder exposure quirks—slightly blown-out bright windows or streetlights with soft blooming halos, deep crushed muddy blacks, and simple fixed-focus depth.
- Color & Finish: Slightly desaturated, nostalgic faded magnetic-tape palette with warm yellowish highlights and cool greenish-blue shadow casts.
- Avoid: Crisp 4K digital clarity, ultra-clean modern HDR dynamic range, glossy 3D renders, slick editorial retouching, or sharp vector lines.`,

  "Synthwave / Neon": `SYNTHWAVE / NEON RETRO-FUTURISM. Render in a sleek, atmospheric 1980s retro-futuristic synthwave visual universe drenched in luminous artificial light.
- Color & Palette: High-contrast nocturnal palette anchored in deep midnight indigo, violet-black shadows, electric magenta, laser cyan, and subtle hot-amber accent highlights.
- Lighting & Reflections: Intense emissive neon signage, glowing geometric light strips, crisp dual-tone colored rim lighting tracing every silhouette, and saturated mirrored reflections stretching across wet asphalt, chrome, and dark glass.
- Atmosphere & Depth: Rich drifting night haze, volumetric neon light scatter, subtle bloom and chromatic dispersion around bright glowing sources, and layered dark-foreground depth.
- Finish: Sleek, nostalgic, high-contrast nocturnal visual polish with glossy reflective drama.
- Avoid: Flat washed-out daylight, muted earthy cottagecore tones, dusty matte watercolor texture, or raw ungraded documentary flatness.`,
    
  "Cartoon Realism": `CARTOON REALISM. Fuse bold, expressive, simplified cartoon shape language and anatomy with grounded, physically believable lighting, materials, and surface depth.
- Form & Proportions: Classic stylized cartoon silhouettes and lively expressive proportions—enlarged eyes, simplified rounded or angular features, elastic animated poses, and dynamic squash-and-stretch energy—built with convincing three-dimensional volume and weight.
- Materials & Texture: Tactile real-world material cues applied to simplified forms—soft skin warmth with gentle subsurface glow, woven fabric grain, brushed metal scuffs, dusty scuffs, and subtle hair strand clumping—giving cartoon shapes tangible physical presence without noisy photoreal micro-detail.
- Lighting & Depth: Physically plausible directional lighting, rich ambient occlusion nestled inside creases, grounded contact shadows, believable bounced light, and subtle atmospheric depth or shallow focus that roots stylized characters inside real space.
- Color & Finish: Vibrant, cohesive color scripting anchored by grounded shadow values, crisp edge readability, and polished cinematic contrast—neither flat 2D television ink-and-paint nor uncanny raw photography.
- Avoid: Uncanny photorealistic skin pores and harsh documentary camera grain, flat unshaded 2D cel fills, heavy black comic-book ink borders, or stiff unexpressive standard human proportions.`,

};

export const SHOT_INSTRUCTIONS: Record<string, string> = {
  Auto: `Choose the shot distance and framing scale that best supports the user's idea. Make a deliberate framing decision while preserving the selected composition, style, subject, action, and explicit user details. Do not invent subject attributes or scene elements merely to define the shot.`,

  "Extreme Close-Up": `EXTREME CLOSE-UP FRAMING: Zoom in tightly so only a small section of the primary subject fills the frame—such as the eyes, gaze, and central facial planes—with the rest of the head, hair, torso, clothing, held objects, and background cropped outside the frame or reduced to soft blurred bokeh at the edges. Do NOT describe full outfit pieces, waist/hips, held drinks, or full street scenes as clearly framed subjects when those elements contradict an extreme close-up crop. Explicitly describe the tight extreme close-up crop in the final prompt.`,

  "Close-Up": `CLOSE-UP FRAMING: Frame tightly on the primary subject's head and face (or mirrored facial reflection if looking in a mirror), cropping around the neck or top of the shoulders so the torso, waist, shorts, and lower body are outside the main frame. Keep lighting color/mood from the environment on the face/hair/background without turning the shot into a waist-up or three-quarter view. Explicitly describe the tight close-up framing on the face and head in the final prompt.`,

  "Medium Shot": `MEDIUM SHOT FRAMING: Frame the primary subject from roughly the waist or mid-torso up, showing upper body posture, upper garments, arm/hand action or held items, and immediate nearby background while keeping key requested details intact. Explicitly describe the waist-up medium framing in the final prompt.`,

  "Full Shot": `FULL SHOT FRAMING: Pull back enough to capture the entire primary subject from head to toe (or the complete subject/object from top edge to bottom edge) inside the frame with surrounding ground/environment visible around them. Explicitly describe the full head-to-toe framing in the final prompt.`,

  "Wide Shot": `WIDE SHOT FRAMING: Frame the primary subject at a clear distance within a broad surrounding environment so the setting, spatial layout, and background context occupy substantial visual space while the subject remains distinct. Explicitly describe the wide framing and environment in the final prompt.`,

  "Extreme Wide Shot": `EXTREME WIDE SHOT FRAMING: Use an expansive, sweeping perspective where the surrounding landscape, architecture, or environment dominates the frame and establishes grand scale, with the primary subject appearing small in the distance while still matching the user's description. Explicitly describe the expansive extreme wide framing in the final prompt.`,
};

export const ANGLE_INSTRUCTIONS: Record<string, string> = {
  Auto: `Choose the camera viewpoint that best supports the user's idea. Make a deliberate camera-position decision when it improves the scene, while remaining compatible with the selected Shot, Composition, and Style. Do not invent or redesign subject or scene details merely to create an angle.`,

  "Eye Level": `Camera positioned at the subject's eye level with a straight, horizontal viewing axis. Natural perspective without upward or downward tilt.`,

  "Low Angle": `Camera positioned distinctly below the subject, angled upward. Emphasize upward perspective, increased visual height, and noticeable vertical depth.`,

  "High Angle": `Camera positioned distinctly above the subject, angled downward. Clearly reveal upper surfaces and downward perspective.`,

  Overhead: `Camera positioned directly above the subject, looking vertically downward at a strict 90-degree angle. True top-down perspective without diagonal tilt.`,

  "Dutch Angle": `Camera deliberately rotated 25-35 degrees around its viewing axis, creating a visibly tilted horizon and dramatic diagonal composition.`,

  "Ground Level": `Camera positioned immediately above the ground with a horizontal viewing axis. Emphasize foreground depth and surface-level perspective without upward tilt.`,

  "Front Worm's-Eye View": `Camera positioned at ground level directly in front of the subject, looking sharply upward. Extreme frontal low-angle perspective with pronounced foreshortening and dramatic vertical depth.`,

  "Rear Worm's-Eye View": `Camera positioned at ground level directly behind the subject, looking sharply upward. Extreme rear low-angle perspective with pronounced foreshortening and dramatic vertical depth.`,
};

export const COMPOSITION_INSTRUCTIONS: Record<string, string> = {
  Auto: `Choose one primary composition that best fits the user's idea. Use a coherent spatial arrangement while preserving the selected shot distance and all explicit user details.`,

  Centered: `Place the primary subject or focal element deliberately near the center of the frame. Organize existing surrounding scene elements to support and balance that central placement. Do not change the selected shot distance.`,

  "Rule of Thirds": `Use a rule-of-thirds composition. Place the primary subject explicitly on either the left third or right third of the frame, choosing whichever best supports the user's scene. The final prompt must state that placement directly, such as "subject positioned on the left third of the frame" or "subject positioned on the right third of the frame". Use the remaining frame to support the environment and visual balance. Do not change the selected shot distance, style, subject, or action.`,

  Symmetrical: `Create a clear central visual axis through the primary subject or focal element. Arrange existing scene elements with deliberate visual balance on both sides of that axis. Describe what creates the symmetry without changing the selected shot distance.`,

  "Layered Depth": `Build clear spatial depth using existing scene elements in meaningful foreground, midground, and background relationships. Keep the primary subject clearly readable and preserve the selected shot distance.`,

  "Leading Lines": `Use existing lines, edges, perspective, architecture, landscape features, or environmental geometry to create a clear visual path toward the primary subject or focal element. State what creates that visual path without changing the selected shot distance.`,

  Dynamic: `Create an energetic spatial arrangement using purposeful asymmetry, diagonals, directional movement, varied visual weight, or spatial tension appropriate to the existing scene. Preserve the selected shot distance, style, subject, and action.`,
};

export const EXPRESSION_INSTRUCTIONS: Record<string, string> = {
  Auto: `Choose a natural facial expression or emotional tone that fits the subject, action, and mood of the scene without inventing unrequested details.`,

  Neutral: `NEUTRAL EXPRESSION: Completely relaxed unforced brow, smooth forehead, steady level gaze, soft closed even lips with no smile or frown, relaxed jaw and cheek muscles, calm composed face.`,

  "Subtle Smile": `SUBTLE SMILE: Gentle upward lift at both corners of the mouth, soft relaxed cheeks with slight upward fullness, subtle warmth and crinkle around the outer eyes, relaxed jaw, understated calm smile rather than a broad grin.`,

  Smirk: `CONFIDENT SMIRK: Distinct asymmetric lift on one corner of the mouth with the opposite corner relaxed or slightly down, subtle one-sided cheek lift, slightly arched or steady brow, focused knowing gaze, poised chin and set jaw.`,

  Serious: `SERIOUS EXPRESSION: Level or slightly drawn-together brow, focused locked-in eyes with minimal eyelid tension, lips closed and resting firmly without smiling, set jaw, composed intense expression.`,

  Surprised: `SURPRISED EXPRESSION: Visibly raised eyebrows with subtle horizontal forehead creases, widened eyes showing bright open lids, slightly lifted cheeks, lips softly parted or rounded in sudden astonishment.`,

  Wistful: `WISTFUL EXPRESSION: Softly lowered or distant off-camera gaze, gentle unforced brow with slight inner lift, lips softly relaxed or slightly parted, quiet reflective tension in the face suggesting longing or memory.`,

  Playful: `PLAYFUL EXPRESSION: Bright lively eyes with crinkled outer corners, lifted cheeks, open natural smile or light laugh showing teeth or joyful mouth curve, energetic animated facial expression.`,

  Wink: `WINKING EXPRESSION: One eye is clamped completely shut with tight fan-like wrinkles creasing its outer corner and the cheek pulled high beneath it. The opposite eye remains wide open and focused forward under a slightly raised eyebrow. Lips are curled into a subtle, knowing half-smile that tugs up on the side of the closed eye.`,

  "Tongue Out": `TONGUE-OUT EXPRESSION: Extreme playful tongue-out pose with the tongue extended far out past the parted lips and stretching prominently downward toward the chin, wide-open animated mouth, tightly crinkled laughing or winking eye corners, high lifted cheeks, raised playful brows, and bold unapologetic cheeky energy.`,

  Mischievous: `MISCHIEVOUS EXPRESSION: Sly, cheeky, and bratty attitude with an upward or sideways glance, asymmetric grin or smirk, slightly raised or angled brow, and crinkled eye corners suggesting playful trouble or secret amusement.`,

  Sultry: `SULTRY EXPRESSION: Heavy-lidded alluring gaze with relaxed upper eyelids, softly parted full lips with relaxed jaw, slightly tilted chin, languid confident poise, and smoldering eye contact.`,

  Fierce: `FIERCE EXPRESSION: Narrowed intense eyes locked forward, sharply angled and knitted brows, tensed jaw and poised chin, bold commanding stare radiating strength and defiance.`,

  Pouty: `POUTY EXPRESSION: Softly pushed-out lower lip with pressed or slightly turned-down mouth corners, subtly furrowed inner brows, large expressive eyes, coy or petulant facial attitude.`,

  Laughing: `LAUGHING EXPRESSION: Mouth is wide open in an unconstrained crescent, top and bottom teeth fully visible, while the cheek muscles pull high into prominent rounded apples. Deep crow's feet crease the outer corners of the tightly squeezed, crescent-shaped eyes. Eyebrows sit arched and high on a smooth forehead.`,

  Shy: `SHY EXPRESSION: Downcast or sideways-glancing eyes peeking under lashes, soft bashful closed-lip smile, slightly tucked chin, gentle unforced brow, and tender vulnerable poise.`,

  Confident: `CONFIDENT EXPRESSION: Direct steady eye contact, subtly raised chin, composed self-assured half-smile, relaxed poised brows, and calm commanding presence.`,

  "Awe / Wonder": `AWE AND WONDER EXPRESSION: Wide, luminous, lifted eyes gazing upward or outward in quiet amazement, softly arched and raised brows, lips gently parted in breathless wonder, open receptive expression.`,

  "Bored / Unimpressed": `BORED AND UNIMPRESSED EXPRESSION: Heavy half-lidded eyes, flat level brows, slack or deadpan closed mouth, subtly tilted head or resting chin conveying dry detachment and disinterest.`,

  "Flirty / Coy": `FLIRTY AND COY EXPRESSION: Playful side-eye glance under lowered lashes, soft teasing half-smile with raised cheek corners, level balanced head alignment, warm engaging charm.`,

  Shocked: `SHOCKED EXPRESSION: Extreme stunned disbelief—eyes stretched maximally wide with abundant bright white sclera visible all around the irises, eyebrows sharply spiked high up toward the hairline with deep horizontal forehead furrows, jaw dropped wide open and stretched vertically downward, tense pulled cheeks, and dramatic frozen recoil.`,

  Skeptical: `SKEPTICAL EXPRESSION: One eyebrow arched noticeably higher than the other, narrowed assessing eyes, pressed or slightly crooked mouth, subtly tilted chin conveying doubt and scrutiny.`,

  "Melancholy / Sad": `MELANCHOLY AND SAD EXPRESSION: Softly upturned inner brows, downcast or distant sorrowful eyes with subtle sheen, slight downward curve at the corners of the mouth, quiet tender vulnerability.`,

  Smug: `SMUG EXPRESSION: Subtly raised chin, heavy-lidded self-satisfied eyes, closed-lip or one-sided knowing grin, relaxed superior composure.`,

  Orgazmic: `ORGASMING EXPRESSION: Head is tilted backward with taut neck tendons, eyes heavily fluttering or half-lidded with a gaze unaligned and unfocused. Mouth is parted open in a gasping oval showing the upper teeth, lower jaw relaxed. Cheeks are intensely flushed, with cheekbones drawn high and forehead smooth.`,

  Sassy: `SASSY EXPRESSION: Furrowed and knitted brows with subtle nose-bridge crinkles, wide expressive eyes with crinkling outer corners and a playful side glance, lifted cheeks, a pursed or puckered mouth pulled slightly to one side, and a lively tilted head conveying bold attitude and cheeky humor.`,

  "Kissy Pucker": `KISSY PUCKER EXPRESSION: Closed lips pressed and gathered tightly forward into a rounded, vertical-lined kissing pucker with no open mouth gap, paired with softly squinted or gently closed eyes with long prominent upper and lower lashes, relaxed or lightly raised brows, and a centered face leaning slightly forward.`,

  "Wink & Kiss": `WINK AND KISS EXPRESSION: Exaggerated cheeky winking kissy-face—one eye slammed tightly shut in a hard squint wink with deep radiating crow's-feet and scrunched cheek lift, the opposite eye wide open and bright locking onto the camera, full glossy closed lips jammed tightly forward into a pronounced puckered kiss while both mouth corners yank sharply back and up into deep dimpled smile creases, heavily puffing both rosy cheeks, paired with sharply arched brows and a bold playful head tilt.`,

  "Baring Teeth": `BARING TEETH EXPRESSION: Lips rip back from teeth in a full animal-like snarl. The upper lip lifts almost to the nostrils, exposing the canines, front teeth, and a strip of gum. The nose is crushed upward into deep wrinkles, the nostrils flare, the jaw juts forward, and both rows of teeth are bared. Eyes narrow to slits and lock forward under steeply lowered brows.`,

  Crying: `CRYING EXPRESSION: Forehead wrinkles in the center as the inner corners of the eyebrows are pulled tightly upward and together into a steep angle. Lower eyelids are puffed and squeezed upward, with wet tear tracks glistening down flushed cheeks. Lower lip trembles violently while mouth hangs parted with downturned corners.`,

  Screaming: `SCREAMING EXPRESSION: Mouth is stretched wide open into a tall vertical rectangle with the jaw fully dropped, and throat exposed. Nostrils are dilated wide, and the upper eyelids are pulled back to reveal full irises. Eyebrows are drawn high and furrowed sharply in the center, creasing the forehead.`,

  Confused: `CONFUSED EXPRESSION: Eyebrows are drawn together and pulled downward into an uneven V-shape with vertical furrows between them. Eyes are narrowed into an asymmetrical squint, with one brow higher than the other. Head is tilted sharply to one side, and the lips are pressed into a tight, slightly crooked horizontal line.`,

  Lustful: `LUSTFUL EXPRESSION: Eyelids droop low into a heavy, focused gaze while the nostrils flare subtly with rhythmic breathing. Jaw is relaxed, leaving the mouth slightly open with the lower lip pressed gently against the upper teeth. Cheekbones are flushed dark crimson, and the brows rest low and flat over the eyes.`,
};
export const LIGHTING_INSTRUCTIONS: Record<string, string> = {
  Auto: `Use natural, scene-appropriate lighting that fits the subject and setting without adding unrequested light sources.`,

  "Natural Daylight": `NATURAL DAYLIGHT: Crisp, balanced outdoor sunlight with clean neutral-warm color temperature, natural sky fill light, believable cast shadows, and true-to-life surface reflections.`,

  "Golden Hour": `GOLDEN HOUR LIGHTING: Low-angle warm amber and honeyed sunlight streaming from near the horizon, casting long soft shadows, wrapping the subject in a warm directional glow, and igniting luminous golden edge highlights on hair and contours.`,

  "Overcast / Diffused": `OVERCAST / DIFFUSED LIGHTING: Soft, even, wraparound skylight filtered through cloud cover, producing smooth shadowless tonal transitions, gentle low-contrast modeling, and clean, natural surface tones without harsh specular hotspots.`,

  "Window Light": `DIRECTIONAL WINDOW LIGHT: Soft, sculpted natural daylight streaming from a side window across the subject, creating gentle directional modeling on the lit side and smooth, gradual shadow falloff into the interior room.`,

  "Soft Studio": `SOFT STUDIO LIGHTING: Controlled, large-source diffused key light paired with subtle fill and clean catchlights in the eyes, delivering smooth gradient transitions across skin and surfaces with polished, flattering dimensionality.`,

  "Rim Light": `DRAMATIC RIM LIGHTING: Strong, focused backlight positioned behind and slightly off-axis from the subject, carving a bright, crisp luminous halo along the hair, shoulders, and silhouette edges while keeping the front plane in softer, sculpted shadow.`,

  "Backlit / Sunflare": `BACKLIT / SUNFLARE LIGHTING: Radiant warm light source positioned directly behind the subject, creating glowing translucent hair strands, luminous edge bloom, subtle atmospheric haze, and warm flare wrap around the silhouette.`,

  Chiaroscuro: `CHIAROSCURO LIGHTING: High-contrast theatrical directional key light slicing across deep, velvety shadows, creating bold light-to-dark sculptural modeling and dramatic tonal separation.`,

  "Moody Low-Key": `MOODY LOW-KEY LIGHTING: Dim, shadow-rich atmospheric illumination where deep dark tones dominate the frame and selective pools of subdued light carve out the subject's key contours and expression.`,

  "Neon / Cyberpunk": `NEON / CYBERPUNK LIGHTING: Vibrant, saturated electric magenta, cyan, and violet practical light sources casting colorful dual-tone specular highlights, glowing edge reflections, and rich colored shadows across surfaces.`,

  "Volumetric God Rays": `VOLUMETRIC GOD RAYS: Visible diagonal shafts and beams of directional light cutting through atmospheric mist, dust, or haze, creating strong depth separation and illuminated air particles.`,

  "Candlelight / Warm Practical": `CANDLELIGHT / WARM PRACTICAL LIGHTING: Intimate, low-intensity flickering amber and golden-orange glow radiating from nearby candles, lamps, or warm practical light sources, with rapid warm falloff into deep cozy shadows.`,
};

export const SHOT_PATTERNS: Record<string, RegExp[]> = {
  "Extreme Close-Up": [/extreme close-?up/i, /tightly crop/i, /small section/i, /portion of/i],
  "Close-Up": [/close-?up/i, /head and face/i, /facial/i, /neck/i, /collarbone/i, /shoulders/i],
  "Medium Shot": [/medium shot/i, /waist[- ]up/i, /mid-torso/i, /upper body/i],
  "Full Shot": [/full shot/i, /head to toe/i, /entire .*(figure|subject)/i, /full[- ]length/i],
  "Wide Shot": [/wide shot/i, /broad surrounding/i, /surrounding environment/i, /distance/i],
  "Extreme Wide Shot": [/extreme wide/i, /expansive/i, /sweeping/i, /vast/i, /landscape dominates/i],
};

export const ANGLE_PATTERNS: Record<string, RegExp[]> = {
  "Eye Level": [/eye[- ]level/i, /horizontal viewing axis/i, /without upward or downward tilt/i],
  "Low Angle": [/low[- ]angle/i, /below the subject/i, /angled upward/i, /upward perspective/i],
  "High Angle": [/high[- ]angle/i, /above the subject/i, /angled downward/i, /downward perspective/i],
  Overhead: [/overhead/i, /top[- ]down/i, /vertically downward/i, /90-degree/i, /directly above/i],
  "Dutch Angle": [/dutch/i, /rotated 25/i, /tilted horizon/i, /diagonal composition/i, /canted/i],
  "Ground Level": [/ground[- ]level/i, /immediately above the ground/i, /surface-level perspective/i],
  "Front Worm's-Eye View": [/worm'?s[- ]eye/i, /directly in front.*looking sharply upward/i, /frontal low-angle/i],
  "Rear Worm's-Eye View": [/worm'?s[- ]eye/i, /directly behind.*looking sharply upward/i, /rear low-angle/i],
};

export const COMPOSITION_PATTERNS: Record<string, RegExp[]> = {
  Centered: [/center(ed)?/i, /middle of the frame/i],
  "Rule of Thirds": [/rule of thirds/i, /(left|right) third/i],
  Symmetrical: [/symmetr(y|ical)/i, /central axis/i, /balanced on both sides/i],
  "Layered Depth": [/layered depth/i, /foreground.*midground.*background/i, /spatial depth/i],
  "Leading Lines": [/leading lines/i, /visual path/i, /converging/i, /lines.*draw/i],
  Dynamic: [/dynamic/i, /asymmetr(y|ic)/i, /diagonal/i, /movement/i, /energy/i],
};

export const EXPRESSION_PATTERNS: Record<string, RegExp[]> = {
  Neutral: [/neutral/i, /relaxed/i, /unforced/i, /composed/i],
  "Subtle Smile": [/subtle smile/i, /gentle.*smile/i, /soft.*smile/i, /upward lift/i],
  Smirk: [/smirk/i, /asymmetric/i, /one corner/i, /knowing/i],
  Serious: [/serious/i, /focused/i, /intense/i, /set jaw/i],
  Surprised: [/surprised/i, /raised eyebrows/i, /widened eyes/i, /astonish/i],
  Wistful: [/wistful/i, /longing/i, /reflective/i, /distant gaze/i],
  Playful: [/playful/i, /lively/i, /crinkl/i, /cheerful/i],
  Wink: [/wink/i, /one eye.*shut/i, /clamped.*shut/i, /fan[- ]like wrinkles/i],
  "Tongue Out": [/tongue/i, /extended.*out/i, /far out/i],
  Mischievous: [/mischievous/i, /sly/i, /cheeky/i, /bratty/i],
  Sultry: [/sultry/i, /heavy[- ]lidded/i, /alluring/i, /parted.*lips/i, /smolder/i],
  Fierce: [/fierce/i, /narrowed.*eyes/i, /defian/i, /commanding/i],
  Pouty: [/pout(y|ing)/i, /lower lip/i, /furrowed/i, /petulant/i],
  Laughing: [/laugh(ing)?/i, /crescent/i, /crow'?s[- ]feet/i, /rounded apples/i],
  Shy: [/shy/i, /bashful/i, /downcast/i, /tucked chin/i],
  Confident: [/confident/i, /self[- ]assured/i, /steady eye contact/i],
  "Awe / Wonder": [/awe/i, /wonder/i, /amazement/i, /breathless/i],
  "Bored / Unimpressed": [/bored/i, /unimpressed/i, /half[- ]lidded/i, /deadpan/i, /detachment/i],
  "Flirty / Coy": [/flirty/i, /coy/i, /side[- ]eye/i, /teasing/i],
  Shocked: [/shock(ed)?/i, /stunned/i, /wide.*eyes/i, /jaw dropped/i, /sclera/i],
  Skeptical: [/skeptical/i, /one eyebrow/i, /doubt/i, /scrutiny/i],
  "Melancholy / Sad": [/melancholy/i, /sad/i, /sorrowful/i, /downcast/i],
  Smug: [/smug/i, /self[- ]satisfied/i, /knowing grin/i],
  Orgazmic: [/tilt(ed)? backward/i, /neck tendons/i, /gasping oval/i, /intensely flushed/i, /unfocused/i],
  Sassy: [/sassy/i, /furrowed.*brow/i, /nose[- ]bridge/i, /pursed/i, /lifted cheek/i],
  "Kissy Pucker": [/pucker/i, /kiss/i, /closed lips/i, /squint/i, /gathered.*forward/i],
  "Wink & Kiss": [/wink/i, /one eye.*shut/i, /pucker/i, /kiss/i, /dimpl/i, /cheeks/i],
  "Baring Teeth": [/snarl/i, /canines/i, /gum/i, /rows of teeth/i, /bared/i, /lips rip/i],
  Crying: [/cry(ing)?/i, /tear tracks/i, /puffed.*lids/i, /trembl/i, /downturned/i],
  Screaming: [/scream(ing)?/i, /vertical rectangle/i, /throat exposed/i, /nostrils.*dilated/i, /jaw.*dropped/i],
  Confused: [/confus(ed)?/i, /uneven v/i, /asymmetrical squint/i, /crooked/i, /vertical furrows/i],
  Lustful: [/lustful/i, /eyelids droop/i, /lower lip.*upper teeth/i, /dark crimson/i, /low and flat/i],
};

export const LIGHTING_PATTERNS: Record<string, RegExp[]> = {
  "Natural Daylight": [/daylight/i, /sunlight/i, /sky fill/i],
  "Golden Hour": [/golden hour/i, /amber/i, /honeyed/i, /low[- ]angle.*sun/i],
  "Overcast / Diffused": [/overcast/i, /diffused/i, /cloud cover/i, /wraparound/i],
  "Window Light": [/window light/i, /side window/i, /daylight.*window/i],
  "Soft Studio": [/soft studio/i, /diffused key/i, /catchlight/i, /studio/i],
  "Rim Light": [/rim light/i, /backlight/i, /halo/i, /silhouette edge/i],
  "Backlit / Sunflare": [/backlit/i, /sunflare/i, /flare/i, /translucent/i],
  Chiaroscuro: [/chiaroscuro/i, /high[- ]contrast/i, /deep.*shadows/i],
  "Moody Low-Key": [/low[- ]key/i, /moody/i, /dim/i, /shadow[- ]rich/i],
  "Neon / Cyberpunk": [/neon/i, /cyberpunk/i, /magenta/i, /cyan/i],
  "Volumetric God Rays": [/volumetric/i, /god rays/i, /shafts/i, /beams of.*light/i],
  "Candlelight / Warm Practical": [/candlelight/i, /candle/i, /warm practical/i, /flickering/i],
};


