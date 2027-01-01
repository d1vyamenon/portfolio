/**
 * Playground: abridged case studies of projects that explore other interests or don't quite fit
 * the main case studies. Each one is a polaroid card on /playground that opens a scrollable pop-up.
 *
 * To add one, copy an entry below. Put its files in /public/playground/<project>/.
 * Text fields can use **bold**. `hero`, `link` and `process` are optional.
 */
export type PlaygroundImage = {
  src: string
  alt: string
  width: number
  height: number
  /** 'cover' fills the frame (photos, screenshots); 'contain' keeps the whole image visible (logos). */
  fit?: 'contain' | 'cover'
  /**
   * By default the polaroid wraps the image as it is. Set to false to show it inside a beige 4:3 window
   * instead (useful for small or oddly shaped images).
   */
  bare?: boolean
}

export type PlaygroundMedia =
  | ({ type: 'image' } & PlaygroundImage)
  /** Two or three images shown side by side, e.g. final screens. */
  | { type: 'images'; images: PlaygroundImage[] }
  | { type: 'video'; src: string; poster?: string; label: string }

export type PlaygroundStep = {
  /** e.g. 'Sketches', 'Lo-Fi', 'Hi-Fi'. */
  title: string
  /** One or two sentences on this step. */
  text?: string
  /** A clip for this step (e.g. an early playtest), shown above its images. */
  video?: { src: string; poster?: string; label: string }
  images: PlaygroundImage[]
}

export type PlaygroundItem = {
  /** Used in the page address when a pop-up is open, e.g. #virtual-maze. */
  id: string
  title: string
  /** Company, class or context, e.g. 'AMG Invest' or 'UC San Diego'. */
  org: string
  role: string
  timeframe: string
  skills: string[]
  /** The picture on the card. */
  cover?: PlaygroundImage
  /** The final work at the top of the pop-up: an image or a video. */
  hero?: PlaygroundMedia
  /** Project overview: one or two short paragraphs. */
  overview: string[]
  /** The process, in order. Each step shows its images side by side, joined by a dotted trail. */
  process?: PlaygroundStep[]
  /** A clickable prototype, live demo or video link. */
  link?: { href: string; label: string }
  /** A stand-in card while the real project is being written. Remove before publishing. */
  placeholder?: boolean
  /** Kept in the data but not shown on the Playground for now. */
  hidden?: boolean
}

const AMG_LOGO: PlaygroundImage = {
  src: '/work/amg/final-logo-clear.png',
  alt: 'The final AMG Invest logo: five overlapping triangles rising in a light-to-bright green gradient with a thin upward arrow, above a lowercase serif “amg” and the word INVEST.',
  width: 1146,
  height: 821,
  fit: 'contain',
}

export const playground: PlaygroundItem[] = [
  {
    id: 'vr-maze-research',
    title: 'VR Maze Research',
    org: 'Carnegie Mellon University',
    role: 'Project Manager & Researcher',
    timeframe: 'Oct – Dec 2026',
    skills: ['VR Prototyping', 'Spatial Design', 'Playtesting', 'Figma', 'Unity'],
    cover: {
      src: '/playground/virtual-maze/maze-cover-4.jpg',
      alt: 'A top-down view of one maze piece built in Unity: stone walls, torches, an unreachable room in the corner and the player’s position marked in pink.',
      width: 1200,
      height: 900,
      fit: 'cover',
    },
    hero: {
      type: 'video',
      src: '/playground/virtual-maze/maze-trailer.mp4',
      poster: '/playground/virtual-maze/maze-poster.jpg',
      label: 'Trailer for the Virtual Maze: in-game footage alongside a player walking a small physical room.',
    },
    overview: [
      'How can we manipulate a VR maze so players can **navigate a virtual space larger than their physical room**, without noticing path changes or feeling physical discomfort? Our team built a maze that **secretly reshapes itself**: when players pass through hidden portals, they move to a visually identical piece that changes around corners and turns.',
      'In playtests, players **felt they explored a space far larger than the room**, often without noticing a single maze switch, and used landmarks and open areas to keep track of where they had been.',
    ],
    process: [
      {
        title: 'Lo-Fi: Figma Layouts',
        text: 'We designed each maze piece on a 17 × 17 grid, color-coding paths, landmarks and portals, and placed portals around corners to hide maze switches.',
        images: [
          {
            src: '/playground/virtual-maze/figma-layout-1.jpg',
            alt: 'A color-coded maze layout on a 17 by 17 grid: blue for the correct path, red for incorrect paths, pink portal exits and dark walls.',
            width: 1200,
            height: 1200,
            fit: 'contain',
          },
          {
            src: '/playground/virtual-maze/figma-layout-2.jpg',
            alt: 'The matching second maze piece, nearly identical but with paths changed around corners where the portals sit.',
            width: 1200,
            height: 1200,
            fit: 'contain',
          },
        ],
      },
      {
        title: 'Hi-Fi: Unity Pieces',
        text: 'We built the layouts into 3D spaces, set up portals between pieces, and added landmarks and flickering torches so the lighting stays uneven and hides each change.',
        images: [
          {
            src: '/playground/virtual-maze/unity-piece-1.jpg',
            alt: 'A top-down view of a maze piece built in Unity, with stone walls, torches and the path highlighted.',
            width: 403,
            height: 403,
            fit: 'contain',
          },
          {
            src: '/playground/virtual-maze/unity-piece-2.jpg',
            alt: 'A top-down view of the second Unity maze piece, matching the first except where the paths change.',
            width: 407,
            height: 406,
            fit: 'contain',
          },
        ],
      },
    ],
  },
  {
    id: 'semi-autonomous-bike',
    title: 'Semi-Autonomous Bike',
    org: 'Carnegie Mellon University',
    role: 'Product Designer',
    timeframe: 'Oct – Dec 2026',
    skills: ['Product Design', 'Physical Prototyping', 'User Testing', 'Figma', 'Claude'],
    cover: {
      src: '/playground/sav-bike/info-display.jpg',
      alt: 'Project display: who we designed for (Nina, a nighttime social rider), what she needs (visibility, safety, efficiency, security) and what we built, a bike with a screen, brakes, auto mode, indicators, accelerator, lights and a fingerprint lock.',
      width: 1600,
      height: 900,
      fit: 'contain',
    },
    hero: {
      type: 'image',
      src: '/playground/sav-bike/demo-day-cover.jpg',
      alt: 'Our final setup at demo day: the pink cardboard bike prototype with a phone mounted as its screen, beside laptops running the bike’s app and our project display.',
      width: 1154,
      height: 869,
      fit: 'cover',
    },
    overview: [
      'With a team of five, I designed a **semi-autonomous bike for Nina**, a nighttime social rider whose top priorities are **safety, visibility and security**. We built a **cardboard prototype** with working lights and turn signals, a **screen flow built into the frame**, and an **app** Nina can use to operate her bike.',
      'The bike also works without her phone: it unlocks with a **fingerprint sensor**, so a dead battery after a long night never leaves her stranded. A bright frame with always-on handlebar lights keeps her visible, and the app compares the safest, fastest and best-lit routes and shares her location with friends.',
    ],
    process: [
      {
        title: 'Ideation',
        text: 'We each sketched 32 thumbnails, turned the strongest ideas into four storyboards of Nina in common riding situations, and mapped controls to spots on the bike she could reach while riding, bringing them together in one concept sketch.',
        images: [
          {
            src: '/playground/sav-bike/storyboards.jpg',
            alt: 'Hand-drawn storyboards showing Nina’s riding scenario, the problem she runs into, how the bike helps and how her ride ends.',
            width: 1400,
            height: 533,
            fit: 'cover',
          },
          {
            src: '/playground/sav-bike/handlebar-sketch.jpg',
            alt: 'A pencil concept sketch of the bike’s handlebars: a speed and miles-remaining display, a power button below it, an auto mode button ringed by arrows on the right grip, and a fingerprint sensor on the left grip shown in a close-up.',
            width: 697,
            height: 431,
            fit: 'cover',
          },
        ],
      },
      {
        title: 'Cardboard Prototypes & Testing',
        text: 'We built four versions of a cardboard prototype and ran three rounds of user testing with nine participants. Testing turned auto mode into a switch, reshaped the accelerator into a push-down tab, moved the turn signals and combined lock and power into one fingerprint button.',
        images: [
          {
            src: '/playground/sav-bike/cardboard-prototype.jpg',
            alt: 'A white cardboard bike prototype with handlebars, brake levers and a control box on a stem.',
            width: 925,
            height: 1229,
            fit: 'cover',
          },
          {
            src: '/playground/sav-bike/user-testing.jpg',
            alt: 'A participant testing the cardboard prototype, with a phone mounted as the bike’s screen showing a left turn.',
            width: 925,
            height: 1229,
            fit: 'cover',
          },
        ],
      },
      {
        title: 'Screen Flow & App',
        text: 'The built-in screen uses a dark-mode display for night rides, with red takeover warnings and a blue glow for auto mode. Nina’s app lets her pick a route, send it to her bike and share her ETA.',
        images: [
          {
            src: '/playground/sav-bike/dashboard-screens.png',
            alt: 'Three dark-mode bike screens: scan fingerprint to unlock, turn left in 1 mile at 15 mph, and auto mode active with a blue glow.',
            width: 1689,
            height: 814,
            fit: 'contain',
          },
          {
            src: '/playground/sav-bike/app-screens.png',
            alt: 'Three app screens: a map with friends and safest, fastest and best-lit route options; route directions with Send to bike and Share location and ETA; and Nina’s profile with safety settings.',
            width: 1675,
            height: 1100,
            fit: 'contain',
          },
        ],
      },
    ],
  },
  {
    id: 'hocus-croakus',
    title: 'Hocus Croakus',
    org: 'Carnegie Mellon University',
    role: 'Project Manager & UI Designer',
    timeframe: 'Aug – Oct 2026',
    skills: ['Project Management', 'UI Design', 'Playtesting', 'Figma', 'Unity'],
    cover: {
      src: '/playground/hocus-croakus/hocus-cover.jpg',
      alt: 'The Hocus Croakus start screen inside the witch’s cottage: a stone frog statue by a crackling fireplace beside a sign reading Hocus Croakus with Start Game and Quit Game.',
      width: 1200,
      height: 900,
      fit: 'cover',
    },
    hero: {
      type: 'video',
      src: '/playground/hocus-croakus/hocus-final-gameplay.mp4',
      poster: '/playground/hocus-croakus/hocus-final-poster.jpg',
      label: 'Final gameplay of Hocus Croakus: grabbing ingredients with a frog tongue and brewing potions to win.',
    },
    overview: [
      'Hocus Croakus is a VR game where you’ve been **turned into a frog** by a witch. Using your **tongue to grab ingredients**, you brew potions against the clock that compound into a human transformation potion, your only way back.',
      'As project manager and UI designer, I helped our team move from a basic tongue-throwing alpha to a finished game through **rounds of playtesting**: we built a tutorial into the first phase, shortened the opening dialogue, switched tongue grabs to the trigger with frog hands, and evolved the potion book into an **easy-to-read potion tapestry**.',
    ],
    process: [
      {
        title: 'Early Concept Art',
        text: 'Our first conversations centered on the game’s vibe, cute vs. spooky, and what would motivate players to keep playing.',
        images: [
          {
            src: '/playground/hocus-croakus/concept-tent.jpg',
            alt: 'Concept art of a purple witch’s tent among giant mushrooms, with a cauldron over a fire and marked potential places for items.',
            width: 1400,
            height: 980,
            fit: 'cover',
          },
          {
            src: '/playground/hocus-croakus/concept-window.jpg',
            alt: 'Concept art of a spooky cauldron spilling pink goo beneath tall blue windows, with skulls, a skeleton and marked potential places for items.',
            width: 1400,
            height: 974,
            fit: 'cover',
          },
        ],
      },
      {
        title: '3D Models',
        text: 'We modeled the frog tongue for the core mechanic, and a fellow frog who was once human to guide players through the game.',
        images: [
          {
            src: '/playground/hocus-croakus/model-tongue.jpg',
            alt: 'A 3D model of a pink frog tongue in Blender.',
            width: 818,
            height: 700,
            fit: 'cover',
          },
          {
            src: '/playground/hocus-croakus/model-frog-guide.jpg',
            alt: 'A 3D model of a standing frog character who guides the player.',
            width: 250,
            height: 290,
            fit: 'cover',
          },
        ],
      },
      {
        title: 'Alpha Gameplay',
        text: 'The alpha had one goal: throw a tongue. Playtesters struggled to aim it, so we adjusted the throw to follow where the player is looking.',
        video: {
          src: '/playground/hocus-croakus/hocus-alpha-demo.mp4',
          poster: '/playground/hocus-croakus/hocus-alpha-poster.jpg',
          label: 'Alpha demo: throwing a pink tongue at colored blocks in a gray test scene.',
        },
        images: [],
      },
      {
        title: 'UI Iteration: Potion Book to Tapestry',
        text: 'Our first version showed recipes in a potion book. As UI designer, I iterated on it into a potion tapestry that lays out each recipe as a row of ingredient icons.',
        images: [
          {
            src: '/playground/hocus-croakus/ui-potion-book.jpg',
            alt: 'Before: an open potion book in the game with handwritten recipes for potions like Nightmare Potion, Love Potion and Frog Potion.',
            width: 1400,
            height: 1005,
            fit: 'cover',
          },
          {
            src: '/playground/hocus-croakus/ui-potion-tapestry.jpg',
            alt: 'After: a potion tapestry showing each recipe, like Love Essence, Frog Elixir and Flightful Dream, as a row of ingredient icons adding up to a potion.',
            width: 1087,
            height: 1400,
            fit: 'cover',
          },
        ],
      },
    ],
  },
  {
    id: 'logo-design',
    hidden: true,
    title: 'Logo Design',
    org: 'AMG Invest',
    role: 'UI/UX Consultant Intern',
    timeframe: 'Aug 2024 – Apr 2025',
    skills: ['Brand Identity Development', 'Logo Design'],
    cover: AMG_LOGO,
    hero: { type: 'image', ...AMG_LOGO },
    overview: [
      'When it became clear AMG Invest **didn’t have a unique identity**, my role shifted from redesigning their website to **brand development**. I created a **geometric logo with a gradient** that uses rising triangles to signify upward growth while keeping a clean, simple look.',
    ],
    process: [
      {
        title: 'Lo-Fi Sketches',
        text: 'To depict the industry and the company’s efficiency, I used the visual of an upward arrow and explored aesthetics from minimalist to geometric to letter-centric.',
        images: [
          {
            src: '/work/amg/sketches-first-round.png',
            alt: 'A page of quick black line sketches of AMG Invest logos: rising bar charts, columns and zigzag peaks with arrows.',
            width: 727,
            height: 1024,
            fit: 'contain',
          },
          {
            src: '/work/amg/sketch-concepts.png',
            alt: 'Six numbered logo concepts, from layered blocks and bar charts to a boxed monogram and mountain peaks.',
            width: 727,
            height: 1024,
            fit: 'contain',
          },
        ],
      },
      {
        title: 'Hi-Fi Mockups',
        text: 'After discussing the sketches with company leadership, I built a few hi-fi mockups in Adobe Illustrator to see the logos outside of messy sketches.',
        images: [
          {
            src: '/work/amg/hifi-bars-clear.png',
            alt: 'Hi-fi mockup: green bars stepping up beside a serif “AMG INVEST”.',
            width: 1146,
            height: 491,
            fit: 'contain',
          },
          {
            src: '/work/amg/hifi-mountains-clear.png',
            alt: 'Hi-fi mockup: a lowercase serif “amg INVEST” with small rising green triangles.',
            width: 1146,
            height: 549,
            fit: 'contain',
          },
        ],
      },
    ],
  },
  {
    id: 'instagram-stories',
    hidden: true,
    title: 'Instagram Stories Redesign',
    org: 'UC San Diego',
    role: 'Design Student',
    timeframe: 'Jan – Mar 2024',
    skills: ['User Research', 'Usability Testing', 'UX Design'],
    cover: {
      src: '/work/instagram/lofi-wireframes-polaroid.jpg',
      alt: 'Six hand-drawn lo-fi wireframes for Instagram Stories, overlapping like a pile of sketches.',
      width: 1600,
      height: 1200,
      fit: 'cover',
    },
    hero: {
      type: 'images',
      images: [
        {
          src: '/work/instagram/final-stickers.png',
          alt: 'The redesigned sticker menu, with stickers grouped under Tags, Feedback, Interact, Image Content and Stickers.',
          width: 310,
          height: 610,
        },
        {
          src: '/work/instagram/final-editor.png',
          alt: 'The redesigned story editor with undo and redo buttons at the bottom and Collage and Add Photo in the menu.',
          width: 297,
          height: 571,
        },
      ],
    },
    overview: [
      'With a team of design students, I ran **usability testing** and interviews on Instagram Stories, then redesigned the posting flow to **prevent user error** and **make features easier to find**, adding undo and redo, a separate posting-options screen and categorized stickers.',
    ],
    process: [
      {
        title: 'Current Design',
        text: 'In 2024, the sticker menu was one long, unsorted list, and posting happened in a single tap.',
        images: [
          {
            src: '/work/instagram/before-stickers.png',
            alt: 'The original sticker menu: one long, unsorted cloud of stickers.',
            width: 310,
            height: 610,
            fit: 'contain',
          },
          {
            src: '/work/instagram/before-editor.png',
            alt: 'The original story editor with Your Story and Close Friends buttons beside the share arrow.',
            width: 250,
            height: 471,
            fit: 'contain',
          },
        ],
      },
      {
        title: 'Lo-Fi Wireframes',
        text: 'We prioritized a simple flow and consistent features: hold to delete, a collage feature, reorganized icons and a warning before posting.',
        images: [
          {
            src: '/work/instagram/lofi-collage.png',
            alt: 'Lo-fi wireframes of a new collage feature for selecting multiple photos at once.',
            width: 456,
            height: 414,
            fit: 'contain',
          },
          {
            src: '/work/instagram/lofi-new-icons.png',
            alt: 'Lo-fi wireframes of new editor icons and a reorganized sticker menu.',
            width: 493,
            height: 442,
            fit: 'contain',
          },
        ],
      },
    ],
  },
  // Placeholders: stand-ins to see the layout with more cards. Add numbers to the list to show some.
  ...([] as number[]).map(
    (n): PlaygroundItem => ({
      id: `placeholder-${n}`,
      title: 'Project Title',
      org: 'Company or University',
      role: 'Role',
      timeframe: 'Time Frame',
      skills: ['Skill', 'Skill', 'Skill'],
      overview: ['A short overview of the project will go here.'],
      placeholder: true,
    }),
  ),
]
