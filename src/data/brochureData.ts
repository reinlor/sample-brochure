import heroGallery from '../assets/hero-gallery.jpg';
import projectNordicDining from '../assets/project-nordic-dining.jpg';
import projectKyotoLounge from '../assets/project-kyoto-lounge.jpg';
import projectKunsthalle from '../assets/project-kunsthalle.jpg';
import projectMallorcaVilla from '../assets/project-mallorca-villa.jpg';
import projectSconceBar from '../assets/project-sconce-bar.jpg';

import type {
  MaterialSwatch,
  ProcessStage,
  Project,
  ServiceItem,
  StudioOffice,
  Testimonial,
} from '../types';

export const HERO_IMAGE = heroGallery;

export const PRESS_MARKS = [
  'ArchDaily',
  'Dezeen',
  'Kinfolk',
  'Wallpaper*',
  'Frame',
  'Cereal',
];

export const STUDIO_METRICS = [
  { value: '142', label: 'Completed Commissions', note: 'Across 19 countries' },
  { value: '19', label: 'International Honors', note: 'IALD · Red Dot · Frame' },
  { value: '02', label: 'Design Studios', note: 'Copenhagen & Kyoto' },
  { value: '96%', label: 'Returning Collaborators', note: 'Architects & private patrons' },
];

export const PROJECTS: Project[] = [
  {
    id: 'house-birk',
    index: '01',
    title: 'House Birk',
    subtitle: 'Nordic Timber & Limestone Residence',
    category: 'Residential',
    location: 'Aarhus, Denmark',
    year: '2026',
    image: projectNordicDining,
    aspectClass: 'aspect-[4/3]',
    excerpt:
      'A suspended brushed-bronze ring anchors dusk gatherings inside a quiet timber dining pavilion framed by birch forest.',
    narrative: [
      'House Birk was conceived around the slow Nordic transition from silver afternoon light to deep amber evening warmth. Rather than saturating the dining room with recessed ceiling grids, we distilled illumination down to a single sculptural bronze ring tuned to 2700K.',
      'Concealed perimeter grazing washes the whitewashed timber planks so the room retains its architectural boundaries after nightfall, keeping glare completely invisible from every seated angle.',
    ],
    highlights: [
      'Custom 1.8m hand-patinated bronze halo pendant with dim-to-warm optics (2700K–1800K)',
      'Zero visible ceiling downlights across the main living and dining spine',
      'Circadian scene presets synchronized to astronomical dusk in Aarhus',
    ],
    specs: [
      { label: 'Floor Area', value: '340 m²' },
      { label: 'Color Temp', value: '2700K – 1800K' },
      { label: 'Color Rendering', value: 'CRI 97 · R9 92' },
      { label: 'Lead Architect', value: 'Nørgaard & Partners' },
      { label: 'Luminaires', value: 'Solen Halo 180 + Linear Wash' },
      { label: 'Controls', value: 'DALI-2 Astronomical' },
    ],
    featured: true,
  },
  {
    id: 'ryokan-koya',
    index: '02',
    title: 'Hotel Koya Lounge',
    subtitle: 'Intimate Evening Salon & Tea Library',
    category: 'Hospitality',
    location: 'Higashiyama, Kyoto',
    year: '2026',
    image: projectKyotoLounge,
    aspectClass: 'aspect-[4/3]',
    excerpt:
      'Low-slung indirect cove illumination and a moon-like washi lantern soften charred cedar and lime plaster after twilight.',
    narrative: [
      'Inspired by Tanizaki’s meditation on shadow, Hotel Koya rejects uniform brightness. Light is intentionally tucked inside architectural joints—beneath charred cedar slats and behind blackened steel plinths—so texture speaks before fixtures appear.',
      'The focal point is an oversized bespoke floor lantern crafted with Mino washi paper and aged brass ribs, providing a gentle vertical luminance that guides guests intuitively into the salon.',
    ],
    highlights: [
      'Hand-formed Mino washi lantern diffusing ultra-soft 2200K ambient light',
      'Continuous micro-cove detailing concealed inside yakisugi cedar shadow gaps',
      'Low-contrast luminance ratios engineered for restorative evening calm',
    ],
    specs: [
      { label: 'Floor Area', value: '215 m²' },
      { label: 'Color Temp', value: '2200K – 2400K' },
      { label: 'Color Rendering', value: 'CRI 96 · R9 90' },
      { label: 'Interior Partner', value: 'Kuroda Spatial Lab' },
      { label: 'Luminaires', value: 'Tsuki Floor + Shadow Cove' },
      { label: 'Controls', value: 'Casambi Wireless Scenes' },
    ],
  },
  {
    id: 'kunsthalle-nord',
    index: '03',
    title: 'Kunsthalle Nord',
    subtitle: 'Daylight Atrium & Contemporary Wing',
    category: 'Cultural',
    location: 'Basel, Switzerland',
    year: '2025',
    image: projectKunsthalle,
    aspectClass: 'aspect-[4/3]',
    excerpt:
      'Monumental curved concrete arches choreograph northern skylight with museum-grade vertical grazing for serene exhibition clarity.',
    narrative: [
      'For the new wing of Kunsthalle Nord, daylight acts as the primary architectural medium. Working alongside structural engineers from schematic design, we sculpted the recessed ceiling plenum to diffuse direct alpine glare into an even, tactile glow.',
      'As exterior sky luminance shifts, precision tunable linear optics compensate invisibly along the gallery perimeter, maintaining conservation-safe lux levels without sacrificing spatial vitality.',
    ],
    highlights: [
      'Custom daylight plenum modeling calibrated across four seasonal solstices',
      'Conservation-grade spectral control with zero UV emission below 400nm',
      'Acoustic-integrated linear light slots hidden along the arch spring-lines',
    ],
    specs: [
      { label: 'Floor Area', value: '1,850 m²' },
      { label: 'Color Temp', value: '3000K – 4000K Tunable' },
      { label: 'Color Rendering', value: 'CRI 98 · TM-30 Rf 96' },
      { label: 'Lead Architect', value: 'Atelier Meier + Vogt' },
      { label: 'Luminaires', value: 'Precision Wall Washer Pro' },
      { label: 'Controls', value: 'KNX Daylight Harvesting' },
    ],
  },
  {
    id: 'villa-calma',
    index: '04',
    title: 'Villa Calma',
    subtitle: 'Coastal Limestone Courtyard & Pool',
    category: 'Residential',
    location: 'Deià, Mallorca',
    year: '2025',
    image: projectMallorcaVilla,
    aspectClass: 'aspect-[4/3]',
    excerpt:
      'Dark-sky exterior lighting sculpts honed travertine steps, still reflection water, and a century-old olive tree under indigo twilight.',
    narrative: [
      'Mediterranean nights deserve restraint. Every outdoor fixture at Villa Calma is shielded, marine-grade bronze, and aimed strictly downward or gently through olive foliage to protect surrounding Tramuntana night skies.',
      'Warm 2200K recessed step lights skim the porous travertine risers, creating calm wayfinding while keeping the courtyard water basin dark enough to mirror the stars.',
    ],
    highlights: [
      '100% Dark-Sky compliant shielded optics with ultra-low glare hoods',
      'Solid marine-grade weathered bronze housings built for coastal salt air',
      'Subtle layered luminance balancing stone risers, canopy shadow, and sky',
    ],
    specs: [
      { label: 'Site Area', value: '620 m²' },
      { label: 'Color Temp', value: '2200K Warm Amber' },
      { label: 'IP Rating', value: 'IP67 Marine Bronze' },
      { label: 'Landscape Lead', value: 'Estudio Tramuntana' },
      { label: 'Luminaires', value: 'Solen Step 04 + Canopy Spot' },
      { label: 'Controls', value: 'Photocell + Twilight Dim' },
    ],
  },
  {
    id: 'bar-sora',
    index: '05',
    title: 'Bar Sora & Sconces',
    subtitle: 'Bespoke Carved Alabaster Luminaire Series',
    category: 'Luminaires',
    location: 'Stockholm, Sweden',
    year: '2026',
    image: projectSconceBar,
    aspectClass: 'aspect-[4/3]',
    excerpt:
      'Translucent hand-carved Spanish alabaster sconces cast scalloped halos across terracotta lime plaster and fluted smoked oak.',
    narrative: [
      'Commissioned originally for a 24-seat Nordic-Japanese listening bar, the Sora Sconce series transforms raw stone into luminous geometry. Each diffuser is milled from a unique vein of alabaster, yielding gentle organic variation across the wall.',
      'Paired with a matte dark basalt counter and focused pin-spots suspended overhead, the room achieves intimate table intimacy while celebrating every tactile surface.',
    ],
    highlights: [
      'Edition luminaire series available in three stone finishes and two heights',
      'Field-replaceable 2400K optical engine rated for 60,000 L80 hours',
      'Zero upward light spill into adjacent dining alcoves',
    ],
    specs: [
      { label: 'Edition', value: 'Numbered Series · 2026' },
      { label: 'Color Temp', value: '2400K Fixed Warm' },
      { label: 'Materials', value: 'Alabaster · Blackened Brass' },
      { label: 'Output', value: '420 lm · 6W LED' },
      { label: 'Dimensions', value: 'H 360 × W 140 × D 95 mm' },
      { label: 'Lead Time', value: '6 – 8 Weeks Made to Order' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'spatial-lighting',
    index: '01',
    title: 'Architectural Lighting Design',
    summary: 'Concept-to-commissioning illumination strategies integrated seamlessly with architecture.',
    details:
      'We collaborate alongside architects and interior studios from schematic design onward, treating light as an integral building material. Every ceiling cove, stair reveal, and shadow gap is coordinated down to millimeter tolerances.',
    deliverables: [
      'Lighting concept narrative & mood references',
      'DIALux photometric simulations & glare audits',
      'Reflected ceiling plans (RCP) & mounting details',
      'On-site aiming, scene programming & commissioning',
    ],
    timeline: '8 – 24 weeks',
  },
  {
    id: 'bespoke-luminaires',
    index: '02',
    title: 'Bespoke Luminaires & Objects',
    summary: 'Custom chandeliers, sconces, and lanterns crafted with European and Japanese artisans.',
    details:
      'When off-the-shelf fixtures fall short of a space’s quiet character, our industrial design team develops one-off and small-edition luminaires in brass, travertine, alabaster, hand-blown opal glass, and Mino washi.',
    deliverables: [
      '3D sculptural prototypes & material swatch boxes',
      'UL / CE thermal and optical engineering packs',
      'Artisan fabrication supervision & quality testing',
      'Dedicated installation drawings & spare engines',
    ],
    timeline: '6 – 14 weeks',
  },
  {
    id: 'daylight-strategy',
    index: '03',
    title: 'Daylight & Circadian Strategy',
    summary: 'Seasonal daylight modeling paired with human-centric dimming choreography.',
    details:
      'Great artificial light starts with honoring the sun. We study orientation, facade apertures, surface reflectance, and solstice angles so interiors transition gracefully from crisp morning clarity to restorative amber dusk.',
    deliverables: [
      'Annual solar path & glare probability studies',
      'Skylight plenum & shading louver optimization',
      'Circadian tunable-white control schedules',
      'Post-occupancy luminance calibration',
    ],
    timeline: '4 – 10 weeks',
  },
  {
    id: 'cultural-hospitality',
    index: '04',
    title: 'Hospitality & Cultural Curation',
    summary: 'Atmosphere-driven environments for boutique hotels, dining rooms, galleries, and retreats.',
    details:
      'From museum conservation compliance to candle-quiet fine dining bars, we balance emotional drama with effortless maintenance, intuitive staff presets, and remarkable energy efficiency.',
    deliverables: [
      'Guest journey luminance zoning & scene books',
      'Artwork conservation lighting specifications',
      'Control interface design for hospitality staff',
      'Long-term lifecycle & energy consumption modeling',
    ],
    timeline: '10 – 28 weeks',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    title: 'Discovery',
    duration: 'Weeks 1 – 2',
    headline: 'Reading architecture, material grain, and human rhythm.',
    description:
      'We begin on site or in early architectural drawings—cataloging natural light paths, stone and timber reflectances, acoustic ceilings, and the exact emotional cadence a room should hold at dawn, noon, and midnight.',
    outputs: ['Site Light Audit', 'Material Reflectance Study', 'Vision Brief'],
  },
  {
    index: '02',
    title: 'Photometrics',
    duration: 'Weeks 3 – 6',
    headline: 'Precision modeling meets sculptural intuition.',
    description:
      'Every beam angle, shadow line, and Kelvin temperature is verified inside physical mockups and 3D photometric simulations before a single wire is pulled or plaster groove is milled.',
    outputs: ['RCP & Section Details', 'DIALux Lux Maps', 'Full Fixture Schedule'],
  },
  {
    index: '03',
    title: 'Fabrication',
    duration: 'Weeks 7 – 12',
    headline: 'Artisanal craft engineered for decades of longevity.',
    description:
      'Working closely with our partner foundries in Jutland, alabaster quarries in Spain, and washi makers in Gifu, we inspect prototypes, patinas, and optical engines firsthand for flawless tactile integrity.',
    outputs: ['Prototype Sign-Off', 'Patina Samples', 'CE / UL Certifications'],
  },
  {
    index: '04',
    title: 'Commissioning',
    duration: 'Final 2 Weeks',
    headline: 'Tuning light by eye at true twilight.',
    description:
      'Our designers return after furniture and art are placed to aim every accent beam at dusk, soften micro-reflections, and program quiet single-touch scenes that move effortlessly with the day.',
    outputs: ['Twilight Aiming Session', 'Scene Choreography Book', 'Care Guide'],
  },
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: 'brass',
    name: 'Brushed Aged Brass',
    origin: 'Aarhus Foundry, Denmark',
    finish: 'Hand-rubbed living patina',
    colorHex: '#A68856',
    note: 'Develops gentle warmth over years of touch, softening direct lamp reflections into a quiet champagne glow.',
    lightBehavior: 'Warm directional sheen · 22% diffused bounce',
    specCode: 'AS-MAT-01',
  },
  {
    id: 'travertine',
    name: 'Honed Roman Travertine',
    origin: 'Tivoli Quarry, Italy',
    finish: 'Open-pore matte honed',
    colorHex: '#CBBFA9',
    note: 'Grazing light reveals centuries of porous mineral strata, anchoring rooms with grounded architectural stillness.',
    lightBehavior: 'Soft matte scattering · Zero specular glare',
    specCode: 'AS-MAT-02',
  },
  {
    id: 'cedar',
    name: 'Charred Cedar (Yakisugi)',
    origin: 'Yoshino Forest, Japan',
    finish: 'Brushed matte carbon seal',
    colorHex: '#2E2A26',
    note: 'Absorbs stray ambient light so recessed coves and warm lanterns emerge with rich theatrical depth.',
    lightBehavior: 'High absorption · Dramatic shadow contrast',
    specCode: 'AS-MAT-03',
  },
  {
    id: 'washi',
    name: 'Hand-Scooped Mino Washi',
    origin: 'Gifu Prefecture, Japan',
    finish: 'Raw mulberry fiber sheet',
    colorHex: '#EDE5D4',
    note: 'Organic kozo fibers transform point LEDs into weightless, glowing paper lanterns evocative of moonlight.',
    lightBehavior: 'Omnidirectional silk diffusion · 78% transmission',
    specCode: 'AS-MAT-04',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Atelier Solen thinks like architects and feels like cinematographers. They removed half the fixtures from our ceiling drawings—and made the building feel twice as alive.',
    author: 'Henrik Nørgaard',
    role: 'Founding Partner',
    project: 'House Birk',
    location: 'Aarhus',
  },
  {
    quote:
      'Guests immediately drop their voices when they step into the lounge at dusk. The washi lantern and concealed cove details feel effortless, calm, and deeply timeless.',
    author: 'Aoi Takahashi',
    role: 'Creative Director',
    project: 'Hotel Koya',
    location: 'Kyoto',
  },
  {
    quote:
      'Rarely do we meet a lighting practice that balances strict museum conservation science with such serene poetic beauty. Every arch sings across every season.',
    author: 'Dr. Clara Vogt',
    role: 'Chief Curator',
    project: 'Kunsthalle Nord',
    location: 'Basel',
  },
];

export const OFFICES: StudioOffice[] = [
  {
    city: 'Copenhagen',
    country: 'Denmark',
    address: 'Bredgade 45, 2. sal, 1260 København K',
    phone: '+45 33 14 82 90',
    email: 'copenhagen@ateliersolen.com',
    hours: 'Mon – Fri · 09:00 – 17:30 CET',
  },
  {
    city: 'Kyoto',
    country: 'Japan',
    address: '214 Shinbashi-dori, Higashiyama-ku, Kyoto 605-0084',
    phone: '+81 75 555 0148',
    email: 'kyoto@ateliersolen.com',
    hours: 'Mon – Fri · 10:00 – 18:30 JST',
  },
];

export const CRAFT_IMAGE = projectKyotoLounge;
