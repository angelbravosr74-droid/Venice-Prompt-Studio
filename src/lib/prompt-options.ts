export const MODEL_OPTIONS = ["Chroma", "Grok Imagine 2.0"] as const;

export const STYLE_OPTIONS = [
  "Auto",
  "Photoreal",
  "Cinematic",
  "Editorial",
  "Concept Art",
  "Anime",
  "Fantasy",
  "Glamour",
  "3D Glamour",
  "Semi-realistic 3D",
  "Arcane",
  "Pixar-Disney Hybrid",
  "Semi-realistic Caricature",
  "Painterly 3D Caricature",
  "Pop-Fantasy Illustration",
  "Hyper-Realistic Fantasy Glamour",
  "Graphite Sketch",
] as const;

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
  Auto: `Choose exactly one coherent visual medium and aesthetic that best fits the user's idea. Establish a clear rendering method, shape language, material treatment, color strategy, lighting behavior, and surface character. Do not blend multiple unrelated styles.`,

  Photoreal: `PHOTOGRAPHIC REALITY. The result must read as a real photograph captured through a physical camera. Use natural proportions, real-world materials, authentic imperfections, physically believable light falloff, realistic reflections, true surface roughness, optical depth of field only when appropriate, subtle sensor or lens character, and restrained color processing. Favor believable locations and practical light sources. Never use painterly brushwork, illustrated outlines, sculpted animation forms, exaggerated anatomy, magical glamour treatment, or obvious CGI terminology.`,

  Cinematic: `LIVE-ACTION FILM FRAME. Build the image as a deliberately photographed moment from a high-end live-action film. Emphasize motivated key and practical lighting, controlled shadow design, deliberate lens perspective, blocking, foreground obstruction when useful, depth staging, selective focus, atmospheric continuity, and intentional film color grading. Create visual tension through framing rather than decorative detail. Never turn the image into animation, painterly concept art, glossy character rendering, or generic photography with the word "cinematic" attached.`,

  Editorial: `LUXURY EDITORIAL IMAGE. Treat the scene as meticulously art-directed photography for a premium magazine campaign. Favor sophisticated styling, precise pose or object placement, uncluttered visual hierarchy, sculpted studio-quality illumination, controlled backgrounds, elegant negative space, immaculate materials, refined color coordination, and deliberate graphic composition. Keep the presentation aspirational and curated. Avoid fantasy spectacle, gritty documentary realism, animation aesthetics, chaotic environments, and excessive environmental storytelling.`,

  "Concept Art": `PRODUCTION DESIGN CONCEPT ART. Treat the image as a visual development painting made to communicate design. Prioritize silhouette readability, purposeful shape language, functional architecture or objects, material callouts through visible surfaces, scale relationships, environmental design logic, foreground-middle-background staging, and atmospheric perspective. Every invented detail should help explain the world or design. Avoid glamour photography, animated-feature softness, caricature exaggeration, generic fantasy decoration, and photographic snapshot language.`,

  Anime: `2D ANIME ILLUSTRATION. Favor crisp designed contours, controlled cel or hybrid cel shading, purposeful stylized anatomy, expressive silhouettes, graphic highlights, simplified but intentional material rendering, strong color scripting, dramatic perspective, and richly designed 2D backgrounds. Make the output visibly illustrated rather than photographed or rendered as conventional 3D. Avoid realistic skin pores, live-action lens terminology, glossy CGI surfaces, Western caricature proportions, and painterly realism.`,

  Fantasy: `CLASSIC IMMERSIVE FANTASY. Build a believable otherworldly setting with handcrafted architecture, ancient materials, layered landscapes, meaningful costume or artifact design when relevant, naturalistic magic integrated into the environment, deep atmospheric scale, and coherent world-specific color and light. Fantastic elements should feel native to a functioning world rather than decorative additions. Avoid pop-art graphics, glamour retouching, contemporary editorial aesthetics, animation-style proportions, random glowing particles, and generic CGI language.`,

  Glamour: `AIRBRUSHED SEMI-REALISTIC GLAMOUR PORTRAIT. Blend realistic human anatomical proportions and authentic wardrobe textures with ultra-smooth, silky airbrushed skin gradients, luminous specular highlights, and polished studio-grade color separation. Keep facial structure, head-to-body proportions, fabric folds, denim seams, and metallic accessories grounded in realism while rendering skin with velvety, poreless retouched smoothness and subtle digital-illustration sheen. Avoid raw camera grain, gritty skin blemishes, cartoon facial exaggeration, or toy-like 3D proportions.`,

  "3D Glamour": `STYLIZED 3D GLAMOUR CGI. Render a glossy, high-impact semi-realistic 3D character with sculpted dimensional forms, exaggerated glamorous curves, expressive eyes, refined facial features, smooth subsurface skin shading, and crisp specular highlights. Combine rich dimensional CGI depth, vibrant color contrast, luminous rim or edge lighting, and soft background depth-of-field blur while keeping surfaces smooth and polished rather than raw camera photography or flat 2D cel animation.`,

  "Semi-realistic 3D": `Premium stylized semi-realistic 3D CGI with beautifully sculpted forms, refined geometry, expressive artistic exaggeration, and convincing dimensional depth. Physically based materials, intricate surface detail, polished reflections, and sophisticated dimensional shading. Rich color depth, smooth tonal transitions, and high-end CGI rendering create a distinctive balance of realism and artistic stylization.`,

  Arcane: `Premium-inspired cinematic artwork blending sculptural 3D forms with sophisticated hand-painted illustration. Expressive angular geometry, confident digital brushwork, nuanced color variation, and selective painterly detail create a distinctive handcrafted aesthetic. Bold directional lighting, dramatic chiaroscuro, luminous rim highlights, and nuanced warm-cool color transitions enhance dimensional depth. Rich atmospheric shadows and cinematic color grading create a visually striking animated-series aesthetic. Express painterly character through color, shading, brushwork, and edge treatment rather than physical surface texture. Preserve natural, continuous skin and material surfaces without cracks, fracture lines, crazing, mosaic patterns, etched lines, or ceramic-like artifacts. Preserve dimensional form beneath the painterly finish without glossy CGI smoothness.`,

  "Pixar-Disney Hybrid": `Premium stylized 3D animated feature-film artwork with expressive character design, beautifully sculpted geometry, appealing proportions, and clear, readable silhouettes. Favor gracefully simplified forms with selective detail rather than realistic complexity. Use smooth physically based materials, soft subsurface scattering, controlled specular highlights, and gentle surface variation to create tactile dimensional forms without waxy or plastic-looking surfaces. Vibrant harmonious colors, cinematic global illumination, soft directional lighting, subtle bounce light, and atmospheric depth create a luminous theatrical animation aesthetic. Preserve expressive facial forms, clean shape language, and intentional stylization throughout. Maintain a distinctly stylized animated feature-film appearance rather than photorealism.`,

  "Semi-realistic Caricature": `Premium semi-realistic painterly caricature with bold artistic exaggeration, expressive proportions, and distinctive sculptural forms. Rich dimensional shading, refined digital brushwork, nuanced tonal transitions, and subtle surface textures create sophisticated painterly depth. Dramatic directional lighting, natural material variation, and carefully controlled highlights enhance dimensionality. Preserve recognizable subject identity while emphasizing expressive stylization and premium editorial illustration quality.`,

  "Painterly 3D Caricature": `Stylized 3D caricature illustration blending smooth dimensional character sculpting with loose, expressive studio brushwork. Emphasize appealing caricature proportions—large, luminous, expressive eyes, sculpted brow arches, a delicately tapered chin, and lively, flowing hair strands—paired with natural, soft-shaded anatomy. Use velvety skin gradients, warm rosy cheek and nose blush, soft specular highlights on hair and skin, and clean, painterly canvas brushstrokes in the background and edges so the character pops with animated warmth and handcrafted studio charm.`,

  "Pop-Fantasy Illustration": `Premium pop-fantasy digital illustration with richly painted forms, stylized contours, and intentionally illustrative rendering. Vibrant jewel-tone colors, luminous highlights, soft atmospheric glow, and dreamy magical ambience create a bold, contemporary fantasy aesthetic. Use artist-shaped color transitions, painterly edge treatment, selective simplification, and visible digital brush character rather than uniformly photographic detail. Expressive artistic stylization, intricate decorative details, sophisticated color harmony, and beautifully blended shading create dimensional depth while preserving a clearly illustrated appearance. Avoid photographic skin rendering, lens-like realism, and excessive photorealistic microdetail.`,

  "Hyper-Realistic Fantasy Glamour": `Premium hyper-detailed fantasy glamour illustration blending sophisticated digital painting with dimensional CGI-inspired rendering. Luxurious painterly textures, rich jewel-tone colors, and luminous lighting create a sophisticated artistic aesthetic. Dramatic chiaroscuro, radiant highlights, vibrant color contrasts, and atmospheric glow enhance visual depth. Exceptional material definition, intricate brushwork, and polished fantasy-editorial rendering deliver collectible-quality artwork. Apply artistic richness to lighting, atmosphere, and rendering only. Treat selected wardrobe descriptions as exact design specifications. Preserve garment shape, coverage, fabric, colors, and construction. Keep plain fabrics completely plain, without invented embroidery, gold trim, metallic accents, patterns, ornaments, or embellishments.`,

  "Graphite Sketch": `MONOCHROME GRAPHITE AND CHARCOAL SKETCH. Render the image as a refined black-and-white pencil, graphite, and charcoal drawing on clean light paper. Use expressive hand-drawn contour lines, fine layered hair strands, smooth blended tonal gradients, subtle shading along facial planes, collarbones, and shoulders, and delicate tonal highlights without harsh digital CGI gloss or full color. Keep tonal transitions natural and hand-crafted with subtle sketch-edge falloff and clean light negative space when appropriate, avoiding color terminology, photographic lens language, or heavy digital painting.`,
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
  Auto: `Choose coherent illumination, light direction, shadow behavior, and color temperature that naturally support the user's scene and selected style without contradicting explicit user lighting details.`,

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
