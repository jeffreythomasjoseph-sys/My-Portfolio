import type { CreativeDiscipline, Project, SoftwareTool } from '../types/portfolio';

export const DESIGNER_PROFILE = {
  name: 'Jeffrey Thomas Joseph',
  shortName: 'Jeffrey',
  role: 'Design Artist & Visual Storyteller',
  headline: 'Visual storytelling built through ink, 3D form, and sequential art.',
  intro:
    'I create character-driven illustrations, comics, concept art, and experimental 3D motion pieces shaped by disciplined craft and curiosity for mythology, structure, and narrative pacing.',
  heroImage: '/src/assets/images/hero-ink-sketch.png',
  heroImageAlt: 'Armored comic character ink illustration by Jeffrey Thomas Joseph',
  portraitImage: '/src/assets/images/about-portrait.png',
  portraitAlt: 'Black and white portrait of Jeffrey Thomas Joseph',
  email: 'jeffrey.thomasjoseph@gmail.com',
  instagramHandle: '@jbb_creations',
  instagramUrl: 'https://www.instagram.com/jbb_creations?igsh=c2V2YWRjemp6eGx1',
  education: {
    degree: 'Bachelor of Design (B.Des)',
    specialization: 'Information Arts and Information Design Practices',
    institution: 'Srishti Art and Design Institute',
    status: 'Currently pursuing',
  },
  biography: [
    'I am a design artist focused on gaining deeper creative experience through discipline, observation, and consistent effort. Working across 2D illustration, comics, concept development, and 3D design, I enjoy translating raw sketches and narrative ideas into bold, expressive visual worlds.',
    'Currently pursuing a B.Des degree in Information Arts and Information Design Practices at Srishti Art and Design Institute, I balance academic exploration with long-term personal storytelling projects—ranging from regional folklore reimagined in futuristic Kerala to community mural workshops.',
  ],
  interests: [
    'Character design & dynamic silhouettes',
    'Sequential storytelling & comic page pacing',
    'Regional folklore & speculative world-building',
    'Hybrid 2D ink and 3D Blender workflows',
    'Stop-motion experimentation & visual rhythm',
    'Community art workshops & collaborative murals',
  ],
  philosophy:
    'Every finished artwork begins with honest iteration. Rough thumbnails, bold ink lines, and structural experiments help discover the energy of a character or scene before committing to polish. I value clarity of silhouette, strong emotional intent, and relentless refinement across every stage of making.',
};

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  {
    name: 'Blender',
    role: '3D Modeling, Animation & Hybrid Rendering',
    iconSrc: '/src/assets/images/skill-1.png',
    iconAlt: 'Hand-drawn orange brush icon representing Blender',
    applications: 'Hard-surface blocking, stylized camera staging, lighting, and 2D/3D compositing as seen in Prime Foot.',
  },
  {
    name: 'Procreate',
    role: 'Digital Sketching, Inking & Comics',
    iconSrc: '/src/assets/images/skill-2.png',
    iconAlt: 'Hand-drawn orange brush icon representing Procreate',
    applications: 'Character iteration, expressive brush inking, comic panel layouts, and concept variants.',
  },
  {
    name: 'Adobe Photoshop',
    role: 'Coloring, Compositing & Finishing',
    iconSrc: '/src/assets/images/skill-3.png',
    iconAlt: 'Hand-drawn orange brush icon representing Adobe Photoshop',
    applications: 'Value adjustments, color exploration, tonal contrast, and final presentation preparation.',
  },
];

export const CREATIVE_DISCIPLINES: CreativeDiscipline[] = [
  {
    index: '01',
    title: 'Visual Storytelling',
    description:
      'Structuring narrative beats, mood, and environmental context so every frame communicates tension, character, and intent.',
  },
  {
    index: '02',
    title: '2D Illustration & Inking',
    description:
      'High-contrast line work, cross-hatching, and expressive brushwork tailored for character portraits and editorial art.',
  },
  {
    index: '03',
    title: 'Comics & Sequential Art',
    description:
      'Act planning, thumbnailing, panel composition, and dialogue pacing developed across long-form comic projects.',
  },
  {
    index: '04',
    title: 'Concept Art & World-Building',
    description:
      'Architectural hybrids, prop exploration, and visual variants built from literary briefs and cultural research.',
  },
  {
    index: '05',
    title: '3D Design & Hybrid Motion',
    description:
      'Blending Blender 3D staging with hand-drawn 2D effects and speed lines to produce stylized animated sequences.',
  },
  {
    index: '06',
    title: 'Collaborative & Stop-Motion Projects',
    description:
      'Working in groups from concept brainstorming to physical filming, painting murals, and community workshops.',
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'macs-stien',
    index: '01',
    title: 'Macs-Stien',
    subtitle: 'Original character development for an upcoming comic series',
    categories: ['Concept Art', 'Illustration', 'Comics and Visual Storytelling'],
    primaryCategory: 'Concept Art',
    projectType: 'Personal Character Study',
    status: 'Ongoing',
    coverImage: '/src/assets/images/the-mansion-cover.png',
    coverAlt: 'Color character illustration of Macs-Stien swinging a dual connected spiked hammer',
    coverBg: '#ffffff',
    coverFit: 'cover',
    coverPosition: 'object-center',
    featuredSpan: 'wide',
    overview:
      'Macs-Stien is an original character currently in development for a planned comic book series. The design explores how opposing qualities—fluid elegance and heavy physical power—can coexist in a single silhouette.',
    brief:
      'Design a memorable protagonist with loose, flowing garments and a signature connected hammer weapon that communicates agility, grace, and raw strength in equal measure.',
    research:
      'Explored how loose sleeve geometry and wrapped waistbands exaggerate motion arcs during combat poses, paired with study references for chained industrial hammers and angular armored masks.',
    conceptDevelopment:
      'Developed multiple silhouette and line-art variants testing mask shapes, shoulder insignia, cable attachments, and weapon proportions before locking in the twin spiked hammer connected by a sweeping chain.',
    creativeProcess:
      'Progressed from rough gesture studies to refined ink line art with directional cross-hatching, followed by color exploration anchored in stark white garments, cobalt accents, and muted metallic steel.',
    toolsUsed: ['Procreate', 'Adobe Photoshop'],
    finalOutcome:
      'A refined character illustration capturing Macs-Stien mid-swing, supported by inked line work and iteration variants that establish his visual language for future comic chapters.',
    gallery: [
      {
        src: '/src/assets/images/the-mansion-cover.png',
        alt: 'Macs-Stien final colored character illustration with cobalt accents and dual hammer',
        caption: 'Final colored character pose showing loose draped sleeves and connected twin hammers.',
        stage: 'Final Outcome',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/macs-stien-5.png',
        alt: 'Macs-Stien black and white ink line art with cross-hatching',
        caption: 'Finished black-and-white ink line art emphasizing motion arcs and hatched volume.',
        stage: 'Process',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/macs-stien-1.png',
        alt: 'Macs-Stien early concept sketch sheet',
        caption: 'Early structural exploration testing silhouette and posture.',
        stage: 'Variant',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/macs-stien-2.png',
        alt: 'Macs-Stien costume and weapon variant study',
        caption: 'Costume variation exploring garment folds and weapon balance.',
        stage: 'Variant',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/macs-stien-3.png',
        alt: 'Macs-Stien ink gesture iteration',
        caption: 'Dynamic pose variant refining mask and weapon connection.',
        stage: 'Process',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/macs-stien-4.jpg',
        alt: 'Macs-Stien character drawing study on textured paper',
        caption: 'Additional sketch study balancing proportion and expressive line weight.',
        stage: 'Research',
        aspect: 'portrait',
      },
    ],
  },
  {
    slug: 'the-mansion',
    index: '02',
    title: 'The Mansion',
    subtitle: 'Architectural concept art fusing European villa structure with Japanese roof forms',
    categories: ['Concept Art', 'Illustration'],
    primaryCategory: 'Concept Art',
    projectType: 'Book Concept Commission',
    status: 'Completed',
    coverImage: '/src/assets/images/the-mansion-final.png',
    coverAlt: 'Color illustration of a European-style villa with layered Japanese-style roofs beside water',
    coverBg: '#eef0f2',
    coverFit: 'cover',
    coverPosition: 'object-center',
    featuredSpan: 'normal',
    overview:
      'Created for a literary brief, The Mansion visualizes a fictional residence described in a book: a distinctive architectural hybrid combining the massing of a European-style villa with the sweeping tiered silhouettes of a Japanese-style roof.',
    brief:
      'Translate the book description of an atmospheric waterfront mansion into concept art, presenting multiple visual variants so the client could select the strongest direction.',
    research:
      'Studied masonry facades, courtyard walls, watchtower massing, and traditional upturned Japanese eaves, alongside composition studies framing the architecture from a low boat approach across lily-dotted water.',
    conceptDevelopment:
      'Produced a sequence of thumbnail and perspective variants testing rooflines, tower placement, foreground framing with a moored boat, and the relationship between the structure and distant mountain terrain.',
    creativeProcess:
      'Built from loose pencil perspective drafts into bold, heavily inked line work with dramatic shadow blocking, then finished with muted plum-stone and cool slate color washes for the selected final piece.',
    toolsUsed: ['Procreate', 'Adobe Photoshop'],
    finalOutcome:
      'The selected final artwork delivers an evocative, comic-inked architectural illustration that establishes the mood, scale, and cross-cultural design identity requested in the brief.',
    gallery: [
      {
        src: '/src/assets/images/the-mansion-final.png',
        alt: 'Final chosen color concept illustration of The Mansion',
        caption: 'Final chosen outcome combining plum masonry, heavy ink shadows, and tiered rooflines.',
        stage: 'Final Outcome',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/mansion-5.png',
        alt: 'Inked black and white line art of The Mansion',
        caption: 'High-contrast ink pass locking in architectural shadows and water reflections.',
        stage: 'Process',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/mansion-4.png',
        alt: 'Pencil perspective sketch of The Mansion overlooking water',
        caption: 'Detailed line sketch refining masonry joints, mountain backdrop, and foreground boat.',
        stage: 'Process',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/mansion-1.png',
        alt: 'Early architectural concept variant for The Mansion',
        caption: 'Initial architectural layout variant.',
        stage: 'Variant',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/mansion-2.png',
        alt: 'Second roof and facade variant exploration',
        caption: 'Alternative roofline and tower proportion variant.',
        stage: 'Variant',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/mansion-3.png',
        alt: 'Third composition variant study',
        caption: 'Composition study exploring framing and elevation.',
        stage: 'Variant',
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'motionless-motion',
    index: '03',
    title: 'Motionless Motion',
    subtitle: 'Collaborative stop-motion short on the paradox of constant effort without arrival',
    categories: ['Motion Design'],
    primaryCategory: 'Motion Design',
    projectType: 'Collaborative Group Film',
    status: 'Completed',
    coverImage: '/src/assets/images/motionless-cover.jpg',
    coverAlt: 'Moody crimson-lit close-up frame from the Motionless Motion stop-motion film',
    coverBg: '#0b0909',
    coverFit: 'cover',
    coverPosition: 'object-center',
    featuredSpan: 'normal',
    overview:
      'Motionless Motion is a collaborative stop-motion film exploring the exhausting paradox of continually working and moving forward while feeling as though you never truly arrive.',
    brief:
      'Conceive, storyboard, and shoot an original stop-motion short as a group that communicates an abstract emotional state through deliberate lighting, framing, and pacing.',
    research:
      'Discussed visual metaphors for repetition, fatigue, and stalled momentum, focusing on how stark chiaroscuro lighting and isolated red illumination intensify introspection.',
    conceptDevelopment:
      'After pitching and evaluating multiple story directions as a team, the group narrowed down to a focused visual concept centered on stillness within continuous motion.',
    creativeProcess:
      'Captured frame-by-frame sequences with controlled darkroom-style crimson lighting, tight focal framing, and deliberate timing between shots to sustain tension.',
    toolsUsed: ['Stop-Motion Production', 'Adobe Photoshop'],
    finalOutcome:
      'A completed stop-motion short film presenting a stark, atmospheric meditation on relentless effort and stillness, available to watch directly on this page.',
    video: {
      embedUrl:
        'https://www.youtube.com/embed/LW_m3Z5_RI8?rel=0&modestbranding=1&playsinline=1',
      watchUrl: 'https://www.youtube.com/watch?v=LW_m3Z5_RI8',
      title: 'Motionless Motion — Stop-Motion Short Film',
      note: 'Collaborative group film shot in stop-motion.',
    },
    gallery: [
      {
        src: '/src/assets/images/motionless-cover.jpg',
        alt: 'Dramatic red-lit portrait frame from Motionless Motion',
        caption: 'Key lighting frame from Motionless Motion using deep shadows and crimson light.',
        stage: 'Final Outcome',
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'prime-foot',
    index: '04',
    title: 'Prime Foot',
    subtitle: 'Nine-second 3D Blender animation fused with hand-drawn 2D speed lines',
    categories: ['3D Design', 'Motion Design'],
    primaryCategory: '3D Design',
    projectType: 'Academic Blender Project',
    status: 'Completed',
    coverImage: '/src/assets/images/prime-foot-cover.png',
    coverAlt: 'Stylized mecha foot descending through vertical red and white hand-drawn speed lines',
    coverBg: '#182436',
    coverFit: 'cover',
    coverPosition: 'object-center',
    featuredSpan: 'wide',
    overview:
      'Prime Foot is a 9-second experimental animation created for a class assignment that combines hard-surface 3D modeling in Blender with energetic 2D drawn overlays to capture the sheer scale and impact of a descending mechanical foot.',
    brief:
      'Create a concise 9-second 3D clip using Blender, pushing visual style beyond standard rendering by integrating 2D graphic elements into the motion.',
    research:
      'Referenced anime impact frames, vertical speed-line treatments, and heavy industrial robotics to exaggerate vertical velocity and mechanical weight.',
    conceptDevelopment:
      'Designed an armored robotic boot with layered plates, circular ankle gears, and glowing seam highlights descending into a stark architectural interior.',
    creativeProcess:
      'Modeled and rigged the mechanical structure and environment pipes in Blender, animated the vertical drop and camera perspective, then layered hand-drawn 2D speed streaks and stark contrast passes over the rendered frames.',
    toolsUsed: ['Blender', 'Procreate', 'Adobe Photoshop'],
    finalOutcome:
      'A crisp 9-second hybrid 3D/2D clip balancing mechanical modeling with bold graphic animation, showcased below alongside process renders from the Blender pipeline.',
    video: {
      embedUrl:
        'https://www.youtube.com/embed/ssLW2H1G1Ak?rel=0&modestbranding=1&playsinline=1',
      watchUrl: 'https://www.youtube.com/watch?v=ssLW2H1G1Ak',
      title: 'Prime Foot — 9-Second Hybrid 3D/2D Animation',
      note: 'Created in Blender with 2D drawn overlays.',
    },
    gallery: [
      {
        src: '/src/assets/images/prime-foot-cover.png',
        alt: 'Prime Foot final composite frame with crimson and white speed lines',
        caption: 'Final stylized composite combining 3D geometry with hand-drawn speed lines.',
        stage: 'Final Outcome',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/prime-4.png',
        alt: 'Blender 3D shaded scene showing descending blue mecha foot above industrial interior',
        caption: '3D staging and lighting pass in Blender establishing depth, pipes, and scale.',
        stage: 'Process',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/prime-1.png',
        alt: 'Prime Foot early blocking and silhouette frame',
        caption: 'Early 3D layout and modeling pass.',
        stage: 'Process',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/prime-2.png',
        alt: 'Prime Foot shading and angle test',
        caption: 'Camera angle and contrast study during animation.',
        stage: 'Process',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/prime-3.png',
        alt: 'Prime Foot lighting and material test frame',
        caption: 'Pre-composite render testing rim lighting on hard surfaces.',
        stage: 'Process',
        aspect: 'landscape',
      },
    ],
  },
  {
    slug: 'mahabali-comics',
    index: '05',
    title: 'Mahabali Comics',
    subtitle: 'Ongoing comic world set in Kerala, 2050, reimagining regional folklore',
    categories: ['Comics and Visual Storytelling', 'Illustration', 'Concept Art'],
    primaryCategory: 'Comics and Visual Storytelling',
    projectType: 'Long-Term Personal Project',
    status: 'Work in Progress',
    coverImage: '/src/assets/images/mahabali-5.png',
    coverAlt: 'Mahabali Comics rough page titled Chapter 1, Kerala Idukki 2050, with dynamic running panels',
    coverBg: '#ffffff',
    coverFit: 'cover',
    coverPosition: 'object-top',
    featuredSpan: 'wide',
    overview:
      'Mahabali is one of my long-term passion projects—still a work in progress, shared here to show my commitment to story research and fascination with Keralan folklore.',
    brief:
      'Reimagine the legend of Mahabali in a futuristic 2050 Kerala where Asurans rule and oppress the population after Yama, the deity of death, releases them from the underworld.',
    research:
      'Grounded the speculative setting in Keralan folktales, geographic atmosphere (including Idukki), and classic mythological themes of duty, exile, and resistance.',
    conceptDevelopment:
      'Structured Act 1 beats page-by-page—moving from an opening chase introducing the dystopian world, through conflict and flashback memory, to the double-page spread introducing the protagonist. Though initially hesitant, Mahabali sets out with friends to spark a revolution.',
    creativeProcess:
      'Working through handwritten Act 1 beat notes, rapid thumbnail grids, panel rhythm experiments, dialogue balloon placement, and raw character splash sketches to nail emotional pacing before final inking.',
    toolsUsed: ['Procreate', 'Adobe Photoshop'],
    finalOutcome:
      'An in-progress comic preview comprising Act 1 narrative outlines, drafted story pages, panel layouts, and character splash thumbnails that form the blueprint for the series.',
    gallery: [
      {
        src: '/src/assets/images/mahabali-5.png',
        alt: 'Chapter 1 drafted comic page set in Kerala Idukki 2050',
        caption: 'Drafted Chapter 1 page introducing the 2050 Idukki setting and urgent chase pacing.',
        stage: 'Process',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/mahabali-2.png',
        alt: 'Mahabali horned mask splash page rough ink sketch',
        caption: 'Expressive rough layout exploring a dramatic horned character reveal.',
        stage: 'Process',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/mahabali-4.png',
        alt: 'Handwritten Act 1 Chapter 1 comic outline notes',
        caption: 'Handwritten Act 1 beat sheet mapping pages 1 through the protagonist double spread.',
        stage: 'Research',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/mahabali-1.png',
        alt: 'Storyboard comic page with falling blade and speech balloons',
        caption: 'Sequential panel study focusing on vertical action and dramatic negative space.',
        stage: 'Process',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/mahabali-3.png',
        alt: 'Mahabali comic draft panel sequence',
        caption: 'Early page layout exploring visual transitions across scenes.',
        stage: 'Process',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/mahabali-6.png',
        alt: 'Thumbnail comic page sketching dialogue and character blocking',
        caption: 'Rapid thumbnail blocking for dialogue timing and reaction panels.',
        stage: 'Process',
        aspect: 'portrait',
      },
    ],
  },
  {
    slug: 'other-artworks',
    index: '06',
    title: 'Other Artworks',
    subtitle: 'Curated archive of expressive ink portraits, comic studies, and sketchbooks',
    categories: ['Illustration'],
    primaryCategory: 'Illustration',
    projectType: 'Selected Personal Works',
    status: 'Ongoing Archive',
    coverImage: '/src/assets/images/artworks-cover.png',
    coverAlt: 'High-contrast ink portrait of a bearded man wearing round glasses against a vibrant yellow background',
    coverBg: '#f6c309',
    coverFit: 'cover',
    coverPosition: 'object-top',
    featuredSpan: 'normal',
    overview:
      'A curated collection of standalone 2D illustrations, character portraits, high-contrast ink drawings, and visual experiments produced between larger narrative projects.',
    brief:
      'Build a personal visual laboratory to sharpen line weight control, cross-hatching texture, stark shadow shapes, and limited-palette color blocking.',
    research:
      'Draws from comic-book inking traditions, dramatic portrait photography, and bold poster-inspired color contrasts.',
    conceptDevelopment:
      'Each piece explores a single graphic problem—such as bold yellow-and-black contrast, chaotic brush energy for creature silhouettes, or stark monochrome storytelling.',
    creativeProcess:
      'Executed across quick sketchbook studies, expressive digital ink passes, and selective spot-color fills focusing on readability and raw visual punch.',
    toolsUsed: ['Procreate', 'Adobe Photoshop'],
    finalOutcome:
      'An evolving gallery of standalone illustrations that showcase the breadth of my hand-drawn energy and visual voice.',
    gallery: [
      {
        src: '/src/assets/images/artworks-cover.png',
        alt: 'Bearded comic portrait with round glasses on yellow backdrop',
        caption: 'Cross-hatched character portrait balanced with flat yellow spot color.',
        stage: 'Artwork',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/hero-ink-sketch.png',
        alt: 'Armored spiked comic hero silhouette in black ink',
        caption: 'High-contrast ink illustration featured as the portfolio hero artwork.',
        stage: 'Artwork',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/macs-stien-cover.png',
        alt: 'Symbiote creature ink drawing with stark black brushwork',
        caption: 'Dynamic brush-ink creature study exploring negative space and tension.',
        stage: 'Artwork',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/artwork-1.png',
        alt: 'Standalone digital illustration study 1',
        caption: 'Character and tonal ink study from the personal archive.',
        stage: 'Artwork',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/artwork-2.png',
        alt: 'Standalone digital illustration study 2',
        caption: 'Expressive line work and contrast experimentation.',
        stage: 'Artwork',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/artwork-3.png',
        alt: 'Standalone digital illustration study 3',
        caption: 'Bold composition exploring silhouette and hatched texture.',
        stage: 'Artwork',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/artwork-4.png',
        alt: 'Square format standalone illustration artwork',
        caption: 'Graphic illustration balancing figure and framing.',
        stage: 'Artwork',
        aspect: 'square',
      },
      {
        src: '/src/assets/images/artwork-5.png',
        alt: 'Standalone ink drawing study 5',
        caption: 'Additional character study from the sketchbook collection.',
        stage: 'Artwork',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/artwork-6.jpg',
        alt: 'Traditional paper artwork photograph 1',
        caption: 'Traditional medium drawing exploring expressive marks.',
        stage: 'Artwork',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/artwork-7.jpg',
        alt: 'Traditional paper artwork photograph 2',
        caption: 'Sketchbook page capturing raw observational drawing.',
        stage: 'Artwork',
        aspect: 'portrait',
      },
    ],
  },
  {
    slug: 'hopes-and-dreams',
    index: '07',
    title: 'Hopes and Dreams',
    subtitle: 'Two-week community mural workshop painted with children at Bukiri Library',
    categories: ['Illustration', 'Comics and Visual Storytelling'],
    primaryCategory: 'Illustration',
    projectType: 'Community Workshop Mural',
    status: 'Completed',
    coverImage: '/src/assets/images/hopes-cover.jpg',
    coverAlt: 'Completed colorful painted mural inside Bukiri Library depicting waves, musicians, and flying characters',
    coverBg: '#274351',
    coverFit: 'cover',
    coverPosition: 'object-center',
    featuredSpan: 'normal',
    overview:
      'Hopes and Dreams was a two-week community workshop held at Bukiri Library, a space serving the children of the Waste Management Society. After spending time listening to and interacting with the kids and staff, we painted an entire room inspired by their imagination.',
    brief:
      'Spend two weeks engaging with the children and staff of Bukiri Library to understand their stories, aspirations, and everyday joy, then translate those collective ideas into a living room mural.',
    research:
      'Facilitated playful drawing sessions, conversations, and collaborative workshops directly inside the library so the visual vocabulary came straight from the children’s own hopes and dreams.',
    conceptDevelopment:
      'Wove diverse elements—sweeping ocean waves, music notes, flying figures, red fish, playful characters framing the bookshelf, and beloved cultural figures—into one continuous room-spanning visual narrative.',
    creativeProcess:
      'Mapped the full wall composition around existing shelves and architectural edges, sketched outlines directly on the walls, and painted collaboratively layer by layer over two weeks.',
    toolsUsed: ['Community Co-Design', 'Wall Painting & Acrylics'],
    finalOutcome:
      'A transformed, joy-filled library room painted directly from the children’s imagination—turning a shared community space into a celebration of their voices and dreams.',
    gallery: [
      {
        src: '/src/assets/images/hopes-cover.jpg',
        alt: 'Completed Bukiri Library mural featuring waves, musicians, and colorful characters',
        caption: 'Final painted wall wrapping around the library bookshelf and connecting every dream motif.',
        stage: 'Final Outcome',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/hopes-1.jpg',
        alt: 'Workshop interaction session with children at Bukiri Library',
        caption: 'Interaction phase listening to and drawing with the children of Bukiri Library.',
        stage: 'Research',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/hopes-2.jpg',
        alt: 'Workshop activity documenting ideas and sketches',
        caption: 'Collaborative drawing activity translating aspirations into visual symbols.',
        stage: 'Research',
        aspect: 'portrait',
      },
      {
        src: '/src/assets/images/hopes-3.jpg',
        alt: 'Gathering stories during the community workshop',
        caption: 'Early engagement session building trust with the kids and staff.',
        stage: 'Research',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/hopes-4.png',
        alt: 'Planned mural layout and digital concept composition',
        caption: 'Composite wall layout organizing visual motifs before painting.',
        stage: 'Process',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/hopes-5.jpg',
        alt: 'Painting in progress inside Bukiri Library',
        caption: 'Work-in-progress shot transferring outlines and blocking color on the wall.',
        stage: 'Process',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/hopes-6.jpg',
        alt: 'Finished corner detail of the mural room',
        caption: 'Final outcome view showing color vibrancy across the transformed space.',
        stage: 'Final Outcome',
        aspect: 'landscape',
      },
      {
        src: '/src/assets/images/hopes-7.jpg',
        alt: 'Wide angle view of the painted library walls',
        caption: 'Wide view of the completed mural surrounding the reading area.',
        stage: 'Final Outcome',
        aspect: 'landscape',
      },
    ],
  },
];
