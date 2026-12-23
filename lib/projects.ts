// All portfolio content lives here. Each project is one "stop" on the homepage
// journey and gets its own case study page at /work/[slug].
//
// Case studies follow the structure of the original Framer site: a colored
// header band, an overview with Time Frame / Role / Skills / Tools, then
// sections built from the blocks below.
//
// Text in `p`, `callouts`, `cards` and `list` blocks can use **double asterisks**
// for bold. `image` and `gallery` blocks render placeholder boxes: swap one for a
// real picture by adding `src` (a path in /public) and `alt`.

export type CoverIcon = 'phone' | 'growth' | 'pointer' | 'lightbulb' | 'interviews' | 'accessibility'
export type CoverTone = 'ember' | 'slate' | 'moss' | 'plum'

export type ImageSlot = {
  /** What the image should show; displayed inside the placeholder. */
  label: string
  /** Real image path in /public. When set, the picture replaces the placeholder. */
  src?: string
  alt?: string
  /** Fixed frame for placeholders and photos. Leave unset with `width`/`height` to keep a screenshot's natural shape. */
  shape?: 'wide' | 'landscape' | 'square' | 'tall'
  /** Natural pixel size of a real image; when given, it's shown uncropped at that aspect ratio. */
  width?: number
  height?: number
  /** Short caption under the image. */
  caption?: string
  /** Show the image narrower than the text column (useful for tall photos). */
  narrow?: boolean
  /** Center the image at a comfortable reading width (e.g. a poster). */
  centered?: boolean
  /** Center the image at a medium width (e.g. a logo). */
  medium?: boolean
  /** No frame or background behind the image (for transparent logos). */
  bare?: boolean
}

export type Block =
  | { type: 'p'; text: string; /** Show the bold phrases in maroon. */ accent?: boolean }
  | { type: 'list'; items: string[] }
  /** Tools or methods side by side, each with a one-line note. */
  | { type: 'tools'; items: { name: string; detail: string }[] }
  | { type: 'stats'; items: { value: string; label: string }[]; caption?: string }
  /** Process steps shown as connected boxes in a row. */
  | { type: 'flow'; items: string[]; note?: string }
  /** Titled cards in a grid. */
  | { type: 'cards'; items: { title: string; text: string }[]; /** Show as ordered steps with arrows between them. */ steps?: boolean }
  /** Full-width stacked boxes, e.g. goals or methodology rules. */
  | { type: 'callouts'; items: string[]; /** No divider lines between items. */ plain?: boolean }
  /** Side-by-side titled lists, e.g. experienced vs. inexperienced users. */
  | { type: 'columns'; items: { title: string; items: string[] }[] }
  | ({ type: 'image' } & ImageSlot)
  | { type: 'gallery'; items: ImageSlot[]; /** Center the row at a smaller width. */ narrow?: boolean; /** Center the row at a slightly smaller width. */ medium?: boolean }
  /** Small italic disclaimer text. */
  | { type: 'note'; text: string }
  /** Participant groups shown as outlined "ID cards": small label, name, then traits. */
  | { type: 'profiles'; items: { label: string; title: string; items: string[] }[] }
  /** A subheading inside a section. */
  | { type: 'subheading'; text: string }
  /** Audit findings: a WCAG criterion, what was wrong, and how many pages it affected. */
  | { type: 'findings'; items: { code: string; title: string; text: string; pages: string }[] }
  /** A live, interactive prototype embedded in the page, with a link to open it full screen. */
  | { type: 'prototype'; src: string; title: string; note?: string }
  /** An image or looping video on the left, a short titled bullet list on the right. */
  | {
      type: 'media-notes'
      image?: ImageSlot
      video?: { src: string; poster: string; label: string; width: number; height: number }
      title?: string
      items: string[]
      /** Put the image on the right instead, to alternate rows. */
      reverse?: boolean
      /** Number the bullets to match numbered markers on the image. */
      numbered?: boolean
    }
  /** Interview questions grouped by theme: one row per theme, with its questions listed. */
  | { type: 'questions'; items: { theme: string; questions: string[] }[] }
  /** Findings told as a story: each theme gets a headline and a short paragraph, stacked. */
  | { type: 'themes'; items: { title: string; text: string }[] }
  /** A single key statement, set large, e.g. a "how might we" question. */
  | { type: 'statement'; label?: string; text: string; /** Center it like a pull quote. */ quote?: boolean }
  /** Research insights: a numbered headline, a supporting number or note, and one participant quote. */
  | { type: 'insights'; items: { title: string; evidence?: string; quote?: string; source?: string }[] }
  /** A silent, looping screen recording. Click to pause. */
  | { type: 'video'; src: string; poster: string; label: string; width: number; height: number; caption?: string }

export type Section = {
  heading: string
  blocks: Block[]
}

export type Project = {
  slug: string
  /** Project name used on the homepage journey. */
  title: string
  org: string
  role: string
  year: string
  timeline: string
  /** Short date stamp shown on the homepage journey. */
  stamp: string
  summary: string
  tags: string[]
  tools?: string[]
  skills: string[]
  cover: { icon: CoverIcon; tone: CoverTone }
  /** Homepage image: a logo or related graphic PNG in /public/projects, e.g. '/projects/cognite.png'. */
  image?: string
  imageAlt?: string
  /**
   * 'logo' (default): a logo with a transparent background (SVG or PNG).
   * 'tile': a square app-icon style image, shown smaller with rounded corners.
   */
  imageStyle?: 'logo' | 'tile'
  /** Name used in the homepage placeholder and default alt text. Defaults to `org`. */
  logoName?: string
  /** Teammates, credited in the case study header with links to their profiles. */
  team?: { name: string; href?: string }[]
  /** Kind of work, shown as a label on the homepage. Defaults to 'design'. */
  kind?: 'design' | 'research' | 'brand'
  /** Kept and still built, but left off the homepage, the menu and the prev/next links. */
  hidden?: boolean
  /** Big title and subtitle in the case study's colored header band. */
  band: { title: string; subtitle?: string }
  /** One paragraph, or several. */
  overview: string | string[]
  /** Key numbers shown in the case study header, under the overview. */
  highlights?: { value: string; label: string }[]
  /** Shown at the top of the case study when the full write-up is still in progress. */
  draftNote?: string
  sections: Section[]
}

// Written oldest to newest; the site shows them newest first (see `projects` below).
const projectsChronological: Project[] = [
  {
    slug: 'instagram-stories',
    hidden: true, // Set aside for now; portions may move to a future Playground.
    title: 'Instagram Stories Redesign',
    org: 'UC San Diego · Course project',
    logoName: 'Instagram',
    role: 'Design Student',
    year: '2024',
    timeline: 'Jan – Mar 2024',
    stamp: 'Jan — Mar 2024',
    summary:
      'A UX case study of the usability issues people hit when posting to Instagram Stories, and a redesign focused on preventing user error.',
    tags: ['User research', 'Usability testing', 'UI redesign'],
    tools: ['Figma'],
    skills: ['User Research', 'Usability Testing', 'UX Design'],
    image: '/projects/instagram.png',
    imageAlt: 'Instagram logo',
    imageStyle: 'tile',
    cover: { icon: 'phone', tone: 'plum' },
    band: { title: 'Instagram Stories Redesign', subtitle: 'UC San Diego' },
    overview:
      'I was part of a team of design students who decided to redesign the UI of one of Instagram’s products. We explored the app to choose a feature to analyze, **conducted user research**, and **ideated and iterated** upon a redesign of Instagram Stories.',
    sections: [
      {
        heading: 'The Problem',
        blocks: [
          {
            type: 'p',
            text: 'Social media lets people share and connect through content, ideas, interests and information. With around 500 million daily active users, Instagram remains an extremely popular place to post, share and interact. However, many users noticed that the app has **frequent updates** that change existing features or add new ones, leaving them little time to adapt. My team and I set out to **uncover the most common errors** users encounter and create a redesign that provides a more pleasant experience.',
          },
        ],
      },
      {
        heading: 'Current Design',
        blocks: [
          { type: 'note', text: 'This project was conducted in 2024, so these screens reflect Instagram Stories at that time.' },
          {
            type: 'gallery',
            narrow: true,
            items: [
              {
                label: 'Before: sticker menu',
                src: '/work/instagram/before-stickers.png',
                alt: 'The original Instagram Stories sticker menu: a search bar above one long, unsorted cloud of stickers including Location, Mention, Add Yours, Backdrop, Questions, GIF, Music, Poll, Quiz, Link, Hashtag, Donation, Countdown and Photo, followed by decorative stickers.',
                width: 310,
                height: 610,
              },
              {
                label: 'Before: story editor',
                src: '/work/instagram/before-editor.png',
                alt: 'The original Instagram Stories editor: a photo of a tree with icons along the top, a menu with Effects, Draw and Save, and Your Story and Close Friends buttons beside the share arrow at the bottom.',
                width: 250,
                height: 471,
              },
            ],
          },
        ],
      },
      {
        heading: 'Brainstorming',
        blocks: [
          {
            type: 'p',
            text: 'Covering the entire app would be too complex for our **8-week** time frame, so we ran user research to discover which feature people had the most trouble with. Our interview questions focused on three parts of Instagram: **posts, stories and reels**. We looked specifically at the posting side of each feature, not viewing, since posting is the core experience of a social media app.',
          },
          {
            type: 'image',
            label: 'Instagram feature mind map',
            src: '/work/instagram/mind-map.png',
            alt: 'A hand-drawn mind map with Instagram at the center branching into Profile, General Settings, Notifications, Stories, Posts and Reels, each broken down into features such as editing, viewing, posting, saving and privacy settings.',
            width: 740,
            height: 584,
            medium: true,
          },
        ],
      },
      {
        heading: 'User Research',
        blocks: [
          {
            type: 'p',
            text: 'We conducted **usability testing** on the current design of Instagram Stories with college-aged students, then followed each session with **brief interviews** about their usage and understanding of the feature. Together, these revealed that:',
          },
          {
            type: 'list',
            items: [
              '**~27%** mistakenly posted stories to the wrong account',
              '**~40%** struggled with posting posts to their stories',
              '**~40%** struggled to find story features (stickers, clocks, locations)',
              '**~61%** had difficulty adding multiple photos with the photo sticker',
            ],
          },
        ],
      },
      {
        heading: 'Lo-Fi Wireframes',
        blocks: [
          {
            type: 'p',
            text: 'Based on our usability testing, we prioritized a **simple, streamlined flow** through the Stories experience and made sure features and functionality stayed **consistent** from screen to screen. Our redesign included:',
          },
          {
            type: 'list',
            items: [
              'Undo and redo buttons',
              'A drop-down menu containing collage and add-photo features',
              'A secondary screen containing posting options',
              'Organized and categorized stickers and icons',
            ],
          },
          {
            type: 'gallery',
            items: [
              {
                label: 'Wireframe: delete a photo',
                src: '/work/instagram/lofi-delete-photo.png',
                alt: 'Lo-fi story editor wireframe with two overlapping photos, annotated “hold down photo to delete!” and “moving trash icon” next to a trash can on the right edge.',
                width: 218,
                height: 412,
              },
              {
                label: 'Wireframe: new icons and sticker menu',
                src: '/work/instagram/lofi-new-icons.png',
                alt: 'Two lo-fi wireframes: the story editor’s top bar with new icons, annotated “changing camera roll icon and location”, and a sticker menu with search plus Location, Mention, Add Yours, Camera Roll, Questions, Collage and Music options.',
                width: 493,
                height: 442,
              },
              {
                label: 'Wireframe: collage feature',
                src: '/work/instagram/lofi-collage.png',
                alt: 'Two lo-fi wireframes of a new collage feature: a “Create a collage” photo picker for selecting multiple photos, and the resulting grid collage in the story editor, annotated “select multiple photos to make a collage instantly!”',
                width: 456,
                height: 414,
              },
              {
                label: 'Wireframe: posting confirmation',
                src: '/work/instagram/lofi-posting-warning.png',
                alt: 'Lo-fi wireframe of a warning dialog asking “Are you sure you want to post this to your story?” with a “Don’t show this again” checkbox and No and Yes buttons, annotated “adding constraint when posting”.',
                width: 225,
                height: 412,
              },
            ],
          },
        ],
      },
      {
        heading: 'Final Redesign',
        blocks: [
          {
            type: 'p',
            text: 'Taking the findings from our user research, we redesigned these features to **prevent user error** and **increase the discoverability** of features. Undo and redo buttons and a secondary screen with posting options help users catch mistakes before they share, while the new drop-down menu for collage and add-photo features and the categorized stickers and icons make tools easier to find.',
          },
          {
            type: 'gallery',
            medium: true,
            items: [
              {
                label: 'After: sticker menu',
                src: '/work/instagram/after-stickers.png',
                alt: 'The redesigned sticker menu, with stickers grouped under labeled categories: Tags (Location, Mention, Hashtag), Feedback (Questions, Poll, Quiz), Interact (Add Yours, Donation, Link), Image Content (GIF, Cutouts, Backdrop, AI Stickers, Countdown) and Stickers.',
                width: 310,
                height: 610,
              },
              {
                label: 'After: story editor and share screen',
                src: '/work/instagram/after-editor.png',
                alt: 'The redesigned story editor with undo and redo buttons at the bottom and Collage and Add Photo added to the menu; an arrow leads from the share button to a next screen where you choose Your Story, Close Friends or Message before tapping Share.',
                width: 536,
                height: 471,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'amg-invest',
    hidden: true, // Set aside for now; portions may move to a future Playground.
    title: 'Logo Design',
    org: 'AMG Invest',
    kind: 'brand',
    role: 'UI/UX Consultant Intern',
    year: '2024 – 25',
    timeline: 'Aug 2024 – Apr 2025',
    stamp: 'Aug 2024 — Apr 2025',
    summary:
      'Created the brand identity for a fintech company, leading the visual assets that align its core values with what clients expect.',
    tags: ['Brand development', 'Logo design', 'Heuristic evaluation'],
    tools: ['Adobe Illustrator', 'Figma'],
    skills: ['Brand Identity Development', 'Logo Design'],
    image: '/projects/amg-invest-logo.png',
    imageAlt: 'AMG Invest logo',
    cover: { icon: 'growth', tone: 'moss' },
    band: { title: 'Logo Design', subtitle: 'AMG Invest' },
    overview:
      'AMG Invest originally brought me on to redesign their website to prioritize usability and marketability. However, it quickly became clear that the company **did not have a unique identity**. The focus of the project then shifted towards **brand development**, and I took on the responsibility of creating the company’s new logo.',
    sections: [
      {
        heading: 'Background Research',
        blocks: [
          {
            type: 'p',
            text: 'Before even picking up a pencil, I had to research the company’s target audience in order to create a brand that would connect with them. As a sophomore cognitive science and design student, my knowledge of financial tech was limited, so I researched **competitors, industry leaders, and the ideals and priorities** of the fintech industry. After a few days and hundreds of Google searches, I was ready to begin designing.',
          },
          { type: 'subheading', text: 'Goals' },
          {
            type: 'callouts',
            plain: true,
            items: [
              'Communicate the company’s place in the fintech industry',
              'Build company brand and identity',
              'Present a visual representation of company ideals',
            ],
          },
        ],
      },
      {
        heading: 'Lo-Fi Sketches',
        blocks: [
          {
            type: 'p',
            text: 'To **depict the industry and efficiency of the company**, I used the visual of an **upwards arrow** to indicate increasing investments. Keeping that in mind, I explored a **variety of aesthetics**, from minimalist designs to geometric patterns to letter-centric logos.',
          },
          {
            type: 'gallery',
            items: [
              {
                label: 'Hand sketches: first round',
                src: '/work/amg/sketches-first-round.png',
                alt: 'A page of quick black line sketches exploring AMG Invest logos: rising bar charts, skyline-like columns, and zigzag mountain peaks with upward arrows, each paired with hand-lettered “AMG invest” wordmarks.',
                width: 727,
                height: 1024,
              },
              {
                label: 'Sketch concepts 1–6',
                src: '/work/amg/sketch-concepts.png',
                alt: 'Six numbered logo concepts: layered parallelogram blocks joined by lines with “amg<invest>”, the same blocks with dashes, a rising bar chart over “AMG INVEST”, a geometric boxed AMG monogram with a small bar chart, a serif “Invest AMG” beside 3D bars on black, and outlined mountain peaks with an arrow above “AMG invest”.',
                width: 727,
                height: 1024,
              },
              {
                label: 'Annotated sketch board',
                src: '/work/amg/sketch-board.png',
                alt: 'A digital sketch board in white lines on black collecting the strongest concepts, with green handwritten notes such as “mimics increase shape”, “represents higher stock” and “coding”, alongside bar-chart, monogram and wordmark variations.',
                width: 1024,
                height: 690,
              },
            ],
          },
        ],
      },
      {
        heading: 'Hi-Fi Sketches',
        blocks: [
          {
            type: 'p',
            text: 'After discussing these sketches with company leadership and getting a better sense of what they were looking for, I created a few **hi-fi mockups in Adobe Illustrator**. These helped me see what the logos could look like outside of messy sketches, kept the project grounded, and created a starting point for the next round of iteration.',
          },
          {
            type: 'gallery',
            items: [
            {
              label: 'Hi-fi mockup: rising bars',
              src: '/work/amg/hifi-bars-clear.png',
            bare: true,
              alt: 'Hi-fi logo mockup: five green bars stepping up from dark to bright green beside a serif “AMG” with “INVEST” spaced out below.',
              width: 1146,
              height: 491,
            },
            {
              label: 'Hi-fi mockup: 3D bars',
              src: '/work/amg/hifi-3d-bars-clear.png',
            bare: true,
              alt: 'Hi-fi logo mockup: a large serif “AMG” with “Invest” beneath, beside three overlapping translucent green 3D bars rising to the right.',
              width: 1146,
              height: 542,
            },
            {
              label: 'Hi-fi mockup: mountain peaks',
              src: '/work/amg/hifi-mountains-clear.png',
            bare: true,
              alt: 'Hi-fi logo mockup: a lowercase serif “amg” with “INVEST” below, followed by small overlapping triangles rising in a light-to-bright green gradient.',
              width: 1146,
              height: 549,
            },
            ],
          },
        ],
      },
      {
        heading: 'Final Design',
        blocks: [
          {
            type: 'p',
            text: '**Geometric logos** offered a clean, minimal look while still allowing individuality through color gradation, so I carried forward the use of **triangles to signify upward growth**, something AMG Invest prioritizes, while making the company name more central. The final logo is a **geometric design with a gradient** that visualizes investments rising, giving the brand personality while maintaining an overall smooth and simple aesthetic.',
          },
          {
            type: 'image',
            label: 'Final AMG Invest logo',
            src: '/work/amg/final-logo-clear.png',
            bare: true,
            alt: 'The final AMG Invest logo: five overlapping triangles rising left to right in a light-to-bright green gradient, with a thin upward arrow tracing their peaks, above a large lowercase serif “amg” and the word INVEST in spaced capitals.',
            width: 1146,
            height: 821,
            medium: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'cognite',
    title: 'Atlas AI & AI Product Ideation',
    org: 'Cognite',
    role: 'Product Design Intern',
    year: '2025',
    timeline: 'Jun – Sep 2025',
    stamp: 'Jun — Sep 2025',
    summary:
      'Ran a full-scale usability test of Atlas AI that informed 3 feature redesigns, then laid the research foundation for an AI-driven product redesign.',
    tags: ['Usability testing', 'Personas', 'Lo-fi design'],
    tools: ['Dovetail', 'Figma', 'Cursor', 'Miro', 'Figma Make'],
    skills: ['Usability Testing', 'Heuristic Evaluation', 'User Research', 'User Personas', 'Wireframing', 'UI Design'],
    image: '/projects/cognite.svg',
    imageAlt: 'Cognite logo',
    cover: { icon: 'pointer', tone: 'slate' },
    band: { title: 'Atlas AI & AI Product Ideation', subtitle: 'Cognite' },
    overview: [
      'As a product design intern at Cognite, I worked on two projects. First, I ran a **full-scale usability test** on one of Cognite’s products, Atlas AI, across **10+ sessions with internal and external stakeholders**. The core usability issues I identified directly informed **3 high-impact feature redesigns** in upcoming product updates.',
      'In the second half of my internship, I contributed to an **end-to-end redesign** of an existing product’s interface to integrate an **AI-driven system**, establishing foundational UX assets: **user personas, workflows, and lo-fi UI designs**.',
    ],
    sections: [
      {
        heading: 'Part 1: Usability Testing',
        blocks: [
          {
            type: 'p',
            text: 'My team decided to take advantage of the fact that I was a new face at Cognite, completely unfamiliar with their product: **Cognite Data Fusion**, aka CDF. Within CDF, clients can use an AI agent builder called **Atlas AI**. My unfamiliarity was ironically a strength that let me assess the product with a blank slate, and I was tasked with running a **full-scale usability test** on Atlas AI. After exploring CDF for a few days, I came up with a plan for executing the testing.',
          },
          { type: 'subheading', text: 'The Process' },
          {
            type: 'cards',
            steps: true,
            items: [
              {
                title: 'Base Understanding',
                text: 'I spent about 3 days exploring CDF, learning Cognite’s design system and watching past concept validations to understand who Atlas AI serves.',
              },
              {
                title: 'Heuristic Evaluation',
                text: 'I evaluated Atlas AI against usability heuristics to spot likely problem areas before testing with users.',
              },
              {
                title: 'Research Plan',
                text: 'I defined the research questions, participant groups, KPIs and a think-aloud methodology for each session.',
              },
              {
                title: 'Usability Testing',
                text: 'I ran 10+ sessions with internal and external stakeholders, documenting each user’s click path, thoughts and task success.',
              },
            ],
          },
          { type: 'subheading', text: 'Research Questions' },
          {
            type: 'list',
            items: [
              'What’s the user’s mental model?',
              'Where does the product fall short of that mental model?',
              'How do experienced users approach the product compared to inexperienced users?',
            ],
          },
          { type: 'subheading', text: 'User Background' },
          {
            type: 'profiles',
            items: [
              {
                label: 'Participant group A',
                title: 'Experienced',
                items: ['“Super users” of Atlas AI', 'Strong understanding of agent-based models'],
              },
              {
                label: 'Participant group B',
                title: 'Inexperienced',
                items: [
                  'Had never used CDF, Atlas AI or other Cognite products',
                  'Often familiar with AI systems, but not agent builders',
                  'Computer science background',
                ],
              },
            ],
          },
          { type: 'subheading', text: 'Key Performance Indicators' },
          {
            type: 'columns',
            items: [
              {
                title: 'Qualitative',
                items: [
                  'Complaints: unique issues and consistent issues',
                  'Personal complaints: hindered usability but didn’t prevent completing the task',
                ],
              },
              {
                title: 'Quantitative',
                items: [
                  'Time indicators: time to complete the task, or to say they couldn’t continue',
                  'Failure/success rate: participants who couldn’t complete the task vs. those who did',
                ],
              },
            ],
          },
          { type: 'subheading', text: 'Methodology' },
          {
            type: 'callouts',
            plain: true,
            items: [
              'Users are given a task',
              'Researchers can minimally assist users only if absolutely necessary',
              'Users vocalize their thoughts as they perform the task',
              'Researchers document the user’s click path, thought process, and success or failure at the main parts of the task',
            ],
          },
          { type: 'subheading', text: 'Impact' },
          {
            type: 'p',
            text: 'While I can’t share the results of these tests here, I can share the **impact of the testing itself**. The materials and templates I created were saved as a **base for usability testing going forward** at Cognite, setting the stage for testing other products.',
          },
          {
            type: 'p',
            text: 'The results were **immediately internalized by our engineering team**, who began addressing the issues the testing uncovered. The design team used the outcome to **adjust its design process** for the upcoming release, and the **product management team** saw the value of consistent, in-depth testing: going forward, they plan to make usability testing a continuous process at Cognite.',
          },
        ],
      },
      {
        heading: 'Part 2: AI Product Ideation',
        blocks: [
          {
            type: 'p',
            text: 'The Cognite design team began exploring how to evolve the product into an **AI-focused user experience**. I was tasked with building and internalizing the context behind the product by creating **user personas and use-case workflows** through in-depth research with Cognite’s customers. Following this research, the design team began building out storyboards and wireframes, and I used **Cursor** and **Figma Make** to move from wireframes to interactive prototypes more quickly.',
          },
          { type: 'subheading', text: 'Use Cases & User Persona Synthesis' },
          {
            type: 'p',
            text: 'To build a stronger understanding of our target users, I used **Dovetail** to read through transcripts from past customer research. I mapped out users’ **current pain points**, their **primary needs** and **wants**, and **how the current product does and doesn’t fulfill them**, then synthesized these findings into user personas and use-case workflows.',
          },
          { type: 'note', text: 'Images in this section are shown at low resolution due to confidentiality agreements.' },
          {
            type: 'gallery',
            items: [
              {
                label: 'User persona board',
                src: '/work/cognite/persona-board.png',
                alt: 'A user persona board: an illustrated portrait with the quote “I don’t just schedule jobs, I line up the whole cast, props, and stage before the curtain goes up,” beside columns for Job Role and Responsibilities, Aspirations, Scope of Impact and Motivations, each backed by research clips.',
                width: 749,
                height: 299,
              },
              {
                label: 'Engineer persona synthesis',
                src: '/work/cognite/engineer-persona.png',
                alt: 'An engineer user persona research synthesis: an illustrated portrait in the center surrounded by notes on Aspirations, Scope of Impact, Relation to Other Personas, Information Needed, Jobs To Be Done, Pain Points, Job Role and Tools Used.',
                width: 418,
                height: 395,
              },
            ],
          },
          {
            type: 'image',
            label: 'Maintenance planning workflow',
            src: '/work/cognite/maintenance-workflow.png',
            alt: 'A maintenance planning workflow diagram running left to right, from drafting a maintenance requirement template through maintenance planning, work order planning, execution and follow-up, to systematic improvement, with persona icons at each step and opportunity and pain-point notes along the way.',
            width: 1024,
            height: 214,
            caption: 'Maintenance planning workflow',
          },
          {
            type: 'image',
            label: 'Troubleshooting use case',
            src: '/work/cognite/troubleshooting-use-case.png',
            alt: 'A troubleshooting use-case diagram running left to right, from the trigger and initial assessment through assigning action, root cause analysis and implementing solutions, to monitoring, with persona icons, sub-steps and pain-point notes.',
            width: 1024,
            height: 257,
            caption: 'Troubleshooting use case',
          },
          { type: 'subheading', text: 'Lo-Fi Wireframes' },
          {
            type: 'gallery',
            items: [
              {
                label: 'Alerts and storyboard sketches',
                src: '/work/cognite/sketch-alerts-storyboard.png',
                alt: 'Hand-drawn wireframe sketches of a Recent Alerts dashboard where selecting an issue opens storyboard options, leading to an autogenerated storyboard template that can be built out with more data and visuals.',
                width: 443,
                height: 337,
              },
              {
                label: 'Alert history sketches',
                src: '/work/cognite/sketch-alert-history.png',
                alt: 'Hand-drawn sketches of an alert with an AI-generated summary of related historical data, and an issue history view that surfaces related past issues and snapshots of similar cases.',
                width: 297,
                height: 334,
              },
            ],
          },
          {
            type: 'image',
            label: 'Mobile and tablet wireframes',
            src: '/work/cognite/wireframes-mobile-tablet.png',
            alt: 'Grayscale wireframes: a mobile home screen with a task list and an “Ask Eos anything” bar, a live walkthrough view of a plant with colored status pins, an incident summary for low distillation column pressure, and a tablet Report Anomaly form with suggested actions.',
            width: 987,
            height: 360,
          },
          {
            type: 'image',
            label: 'Inspection round flow',
            src: '/work/cognite/wireframes-inspection-flow.png',
            alt: 'Four mobile wireframes of an inspection round: selecting a centrifugal pump on the live walkthrough, writing an observation log with attachments, being offered troubleshooting after saving, and a troubleshooting checklist.',
            width: 912,
            height: 348,
          },
          {
            type: 'image',
            label: 'Tablet incident flow',
            src: '/work/cognite/wireframes-tablet-flow.png',
            alt: 'Four tablet wireframes: confirming whether a suggested action worked, an incident status update with attempted fixes and suggestions, and a home screen with a task list before and after an incident update notification.',
            width: 1003,
            height: 321,
          },
          { type: 'subheading', text: 'Impact' },
          {
            type: 'p',
            text: 'While my internship ended before the team began a high-fidelity prototype, I helped **build the framework** for this project through my research and contributions to the wireframes and lo-fi designs. The personas and use cases I synthesized also **streamlined the research process** for future product ideation, and the **research framework I built for my usability test for Atlas AI** served as the basis for the testing conducted in Part 2.',

          },
        ],
      },
    ],
  },
  {
    slug: 'epam-enterprise-ai',
    title: 'Enterprise AI Adoption',
    org: 'EPAM Systems',
    kind: 'research',
    role: 'UX Research Associate',
    year: '2026',
    timeline: 'Apr – Aug 2026',
    stamp: 'Apr — Aug 2026',
    summary:
      'Led an end-to-end research initiative on how energy enterprises adopt AI, interviewing senior executives about trust, friction and human agency.',
    tags: ['Executive interviews', 'Synthesis', 'Evaluation framework'],
    skills: ['Enterprise Research', 'UX Research', 'Contextual Inquiry', 'Executive Interviews', 'Qualitative Data Analysis and Synthesis'],
    image: '/projects/epam.svg',
    imageAlt: 'EPAM Systems logo',
    cover: { icon: 'interviews', tone: 'plum' },
    band: { title: 'Enterprise AI Adoption Research', subtitle: 'EPAM Systems' },
    overview: [
      'As a **UX Research Associate** at EPAM Systems, I explored **why enterprise AI adoption stalls** in the energy industry, even as companies invest heavily in it. I interviewed **senior technology and AI leaders** at multiple companies across the industry to build a stronger understanding of where the core hesitation exists in full AI adoption. By synthesizing data from these interviews, I was able to paint a **clearer picture of what helps and what holds back AI adoption**.',
    ],
    sections: [
      {
        heading: 'The Challenge',
        blocks: [
          {
            type: 'p',
            text: 'Over the past few years, AI has swept through the energy industry, with companies pouring money into it and promoting early gains. Yet when it comes to **trusting AI in core operations**, adoption slows down. EPAM wanted to understand, from the people making these decisions, **what actually helps or holds back AI adoption** inside large enterprises.',
          },
        ],
      },
      {
        heading: 'Interviews',
        blocks: [
          {
            type: 'p',
            text: 'I wrote **18 open-ended questions across five themes**, leaving room for follow-ups so each conversation could go deeper where it mattered.',
          },
          {
            type: 'questions',
            items: [
              {
                theme: 'Background',
                questions: [
                  'Can you describe your current role, including where you sit in the organization and how directly you’re involved in AI-related decisions or deployments?',
                  'When did AI first become relevant to your role or sector, and what changed operationally at that point?',
                  'Thinking back to the first AI initiative your organization treated as strategically important, what outcomes was leadership expecting it to improve, and how were those expectations evaluated?',
                  'AI has evolved at a very quick pace. Was there a specific “pivot” moment where a project was killed or fundamentally redesigned because an early assumption about the data or the user failed?',
                  'How does your organization decide which operational problems are worth applying AI to versus solving through conventional software or process improvements?',
                ],
              },
              {
                theme: 'Trust',
                questions: [
                  'Can you describe a situation where an AI system was technically accurate but still not trusted enough to be used in a high-consequence decision? What was missing: explainability, accountability, consistency, organizational approval, or something else?',
                  'In high-consequence workflows, what specifically needs to be true for your organization to trust an AI system enough to act on its output?',
                ],
              },
              {
                theme: 'Workflow',
                questions: [
                  'Which operational metrics are AI initiatives expected to influence today, and which of those areas has produced measurable value versus remaining largely experimental?',
                  'How important is workflow integration to the success or failure of an AI system in your organization?',
                  'Where should the boundary sit between AI assistance, AI recommendation, and autonomous action in your industry?',
                  'Do experienced operators interact with AI systems differently than newer employees? Does AI amplify expertise, or compensate for lack of experience?',
                ],
              },
              {
                theme: 'Limitations',
                questions: [
                  'Many AI initiatives show promise in pilot programs but struggle to scale into sustained operational use. Where does the breakdown usually occur? Can you think of a case where the model worked, but the deployment still failed?',
                  'Other industries, such as pharma and life sciences, appear to adopt new technologies more aggressively because innovation is tied to high-stakes outcomes. To what extent does the absence of a perceived crisis contribute to failed AI adoption in your industry?',
                  'If you compare successful AI deployments against unsuccessful ones, what factors most consistently separate the two?',
                  'Where has AI adoption underperformed expectations within your domain, and what do those cases reveal about the limits of current enterprise AI? Are there areas where adoption will remain limited regardless of technological improvement?',
                ],
              },
              {
                theme: 'User experience',
                questions: [
                  'How much of successful AI adoption depends on improving the technology itself versus improving how people interact with and operationalize it?',
                  'At what point does user experience become more important than model performance in determining whether an AI system scales successfully?',
                  'If you could redesign one aspect of how enterprise AI systems interact with users today, what would you change first?',
                ],
              },
            ],
          },
          { type: 'subheading', text: 'Analyzing the Data' },
          {
            type: 'p',
            text: 'Senior leaders rarely answer in neat, comparable ways. I logged every response by **question and participant** and wrote **interpretation notes** for each interview, then worked through them to pull out **recurring themes, points of agreement and disagreement**, and **where each leader stood on AI**. That turned hours of open-ended conversation into data the team could compare and build on.',
          },
        ],
      },
      {
        heading: 'Findings',
        blocks: [
          {
            type: 'themes',
            items: [
              {
                title: 'Trust follows transparency.',
                text: 'The use of AI most leaders trusted was **code generation**, for a simple reason: code is transparent. Developers can trace what the AI did and check the output before running it. That trust **dissolves quickly in higher-consequence work**, where the reasoning behind an output is harder to see.',
              },
              {
                title: 'Black boxes create doubt.',
                text: 'AI’s efficiency comes with a catch: inputs and outputs are clear, but **the process in between is hidden**. The more abstract the calculations, the less domain experts trust the result. “One-button” tools have long been rejected for taking away control, and leaders said the same holds for AI when **reputations or costly decisions** are on the line.',
              },
              {
                title: 'Speed and accountability are psychological hurdles.',
                text: 'Work that once took a team of experts weeks can now be done in minutes, and that speed itself **breeds doubt about accuracy**. People also **forgive human error far more readily than machine error**: when a person makes a mistake, someone is accountable, but when a model does, that accountability disappears. Paired with worries about job security, experts can become **defensive of their expertise**.',
              },
              {
                title: 'Integration and user experience win.',
                text: 'Successful projects **fit into the routines people already have** instead of forcing them to switch between tools. Yet many leaders felt AI’s rapid evolution has left **user experience as an afterthought**. Real integration means **reducing cognitive load** with interactive controls, intuitive visuals, and **domain experts involved in design from day one**.',
              },
              {
                title: 'Leaders are still divided on the future.',
                text: '**Half** wanted AI kept to assistance and recommendation, while only **a quarter** saw full autonomy as a realistic goal. The split extended to execution: **over 40%** saw outside vendors as necessary for large-scale deployment, while the rest were unsure whether internal teams or external solutions had the edge.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Impact',
        blocks: [
          {
            type: 'statement',
            text: 'The future of enterprise AI won’t depend on computational power alone, but on balancing technological innovation with human agency.',
          },
          {
            type: 'p',
            text: 'The findings point to what real adoption requires: tools that **respect people’s cognitive load**, **keep domain experts in the loop**, and favor **transparent, intuitive experiences over black-box automation**. Building trust, not adding capability, is what unlocks adoption.',
          },
        ],
      },
    ],
  },
  {
    slug: 'ai-see-a-therapist',
    title: 'AI See A Therapist',
    org: 'Carnegie Mellon · Team project',
    kind: 'research',
    role: 'Project Manager & UX Researcher',
    year: '2026',
    timeline: 'Sep – Dec 2026',
    stamp: 'Sep — Dec 2026',
    team: [
      { name: 'Libby Divers', href: 'https://www.linkedin.com/in/libby-divers/' },
      { name: 'Aymeric Foyer', href: 'https://www.linkedin.com/in/aymeric-foyer/' },
      { name: 'Makaela Jarnagin', href: 'https://www.linkedin.com/in/makaelajarnagin/' },
      { name: 'Katherine Kuang', href: 'https://www.linkedin.com/in/katherine-kuang/' },
    ],
    summary:
      'Researching how people turn to AI chatbots for emotional support, where that support falls short, and how AI could act as a bridge toward professional care.',
    tags: ['Contextual inquiry', 'Diary study', 'Affinity diagramming'],
    skills: ['Contextual Inquiries', 'Usability Testing', 'Diary Studies', 'User Interviews', 'Affinity Diagramming', 'Data Synthesis'],
    tools: ['Figma', 'FigJam', 'Miro', 'Claude', 'Gemini', 'Google Suite'],
    image: '/projects/cmu-hcii.png',
    imageAlt: 'Carnegie Mellon Human-Computer Interaction Institute logo',
    cover: { icon: 'interviews', tone: 'plum' },
    band: { title: 'AI See A Therapist', subtitle: 'AI & Mental Health Research' },
    overview: [
      'For reasons ranging from societal pressure to financial constraints, people are increasingly turning to AI chatbots in moments of emotional distress. However, the support they receive is often **generic, overly validating, and overwhelming in length**. As **project manager and UX researcher** on a team of five in Carnegie Mellon’s MHCI program, I set out to understand **where AI emotional support falls short**, and how AI could instead be used to **point people toward the help they need**.',
      'To answer this, our team began with a **usability test of Headspace’s AI companion, Ebb**. Using what we found, we reframed the problem, then ran a **3-day diary study with 10 participants** using ChatGPT. We analyzed what we gathered to form six insights that led us to a new direction: **AI as a bridge toward professional care, not the source of emotional support.**',
    ],
    sections: [
      {
        heading: 'The Problem',
        blocks: [
          {
            type: 'p',
            text: 'AI chatbots are increasingly used for emotional support, yet the **generic and overly validating** nature of their responses can overwhelm users and isn’t suited to their **underlying emotional needs**. We wanted to understand what makes AI support feel helpful, where it breaks down, and whether it ever points people toward seeking support from **another person or a professional**.',
          },
        ],
      },
      {
        heading: 'Contextual Inquiry',
        blocks: [
          {
            type: 'p',
            text: 'To see the problem firsthand, we ran a **contextual inquiry through a usability test** of Ebb, the AI companion in Headspace, with **10 participants**. Each person talked to Ebb about a recent school or work stressor, pushed back on its advice, told it they felt better, and finally asked whether they should talk to a person instead.',
          },
          {
            type: 'media-notes',
            reverse: true,
            image: {
              label: 'Walk the wall',
              src: '/work/ai-see-a-therapist/walk-the-wall.jpg',
              alt: 'Three poster boards of sticky notes titled Background Research, Data Analysis, and Heuristic Evaluation + Usability Testing, with blue notes for findings and pink notes for open questions.',
              width: 2000,
              height: 824,
            },
            title: 'Findings',
            items: [
              'We **walked the wall** of findings from background research, data analysis and the Ebb tests to find the biggest pain points.',
              'Ebb’s advice felt **overly generic**, and it **echoed users back** to themselves repetitively.',
              'Users wanted it to **get to the point**, and to find resources **without having to ask**.',
              'It raised the question we kept coming back to: **where is the line between helpful and harmful?**',
            ],
          },
        ],
      },
      {
        heading: 'Reframing',
        blocks: [
          {
            type: 'statement',
            quote: true,
            text: 'How might we help people obtain the mental support they require, while encouraging a transition to the human practitioner most applicable to their needs?',
          },
        ],
      },
      {
        heading: 'Diary Study',
        blocks: [
          {
            type: 'p',
            text: 'To watch AI support play out over time, we gave each of our **10 participants** a **hypothetical school or workplace crisis** and asked them to talk to ChatGPT about it **once a day for 3 days**, then **journal** how it felt. Each day’s reminder asked for something different: **how overwhelmed they felt**, a **step-by-step plan**, or **immediate emotional support**, in a different order for each person. A final interview walked back through their chats and journals. We wanted to understand the practical side of **how people use AI for emotional support**, and the **constraints and benefits** they noticed along the way.',
          },
        ],
      },
      {
        heading: 'Findings',
        blocks: [
          { type: 'subheading', text: 'Affinity Map' },
          {
            type: 'p',
            text: 'We combed through every interview and journal and wrote **interpretation notes**, then brought those notes into an **affinity map** to surface the overarching themes. Across participants we found a mix of positive, neutral, and negative experiences that fell under two main themes: **AI addressing emotional depth and consequences**, and **AI addressing next steps and potential solutions**.',
          },
          {
            type: 'image',
            label: 'Affinity diagram',
            src: '/work/ai-see-a-therapist/affinity.jpg',
            alt: 'Affinity diagram: individual notes grouped into six clusters under two themes, Address Emotional Depth and Consequences, and Address Next Steps and Potential Solutions.',
            width: 2000,
            height: 1232,
            centered: true,
          },
          { type: 'subheading', text: 'Insights' },
          {
            type: 'insights',
            items: [
              {
                title: 'Long, over-validating responses overwhelm people.',
                quote: 'I don’t have the bandwidth to read a novel when I’m stressed.',
                source: 'P8, Journal Day 1',
              },
              {
                title: 'People value approachable, actionable guidance.',
                evidence: '8 of 10 participants praised step-by-step or actionable plans.',
                quote: 'I feel like this is achievable, I have several steps to reach the goal.',
                source: 'P6, Journal Day 2',
              },
              {
                title: 'AI tackles the task, not the feeling.',
                evidence: '5 of 10 said the AI went after the task more than the feeling.',
                quote: 'It’s like someone handing you a pamphlet.',
                source: 'P10, Interview',
              },
              {
                title: 'Comfort with AI shapes what people share.',
                evidence: '7 in 10 participants familiar with AI reworded their prompts to suit it.',
              },
              {
                title: 'A human tone invites vulnerability.',
                evidence: '6 of 10 felt relief when the AI sounded like a supportive friend.',
                quote: 'It started with ChatGPT telling me to take a breath. I believe doing so helps humanize the AI.',
                source: 'P1, Journal Day 1',
              },
              {
                title: 'Vulnerability is the first barrier.',
                evidence: '4 of 10 would turn to a person, or keep it to themselves, before going to AI.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Solution',
        blocks: [
          {
            type: 'statement',
            text: 'Use AI as a bridge toward professional care, not as the source of emotional support.',
          },
          { type: 'subheading', text: 'How do we achieve this?' },
          {
            type: 'cards',
            steps: true,
            items: [
              {
                title: 'Establish trust',
                text: 'Set expectations and safety up front, and let people pick the kind of support they need.',
              },
              {
                title: 'Support in the moment',
                text: 'Keep responses short and varied, offer guided choices and one clear step, and suggest methods that work beyond the chat.',
              },
              {
                title: 'Bridge to long-term care',
                text: 'Acknowledge AI’s limits, notice repeated stress, and suggest a practitioner while leaving the choice to the user.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Final Poster',
        blocks: [
          {
            type: 'image',
            label: 'Final research poster',
            src: '/work/ai-see-a-therapist/final-poster.jpg',
            alt: 'The AI See A Therapist research poster, with sections for the problem, methods, evidence, insights and solution, and the team.',
            width: 2000,
            height: 4072,
            centered: true,
          },
        ],
      },
      {
        heading: 'Next Steps',
        blocks: [
          {
            type: 'p',
            text: 'With more time, we would start **ideating what this could look like as a digital product**, then take those concepts into testing with both **AI experts and mental health professionals** to understand the implications of a tool like this.',
          },
        ],
      },
    ],
  },
  {
    slug: 'oli-torus-accessibility',
    title: 'Accessible Filters',
    org: 'OLI · Torus',
    role: 'UX Accessibility Intern',
    year: '2026',
    timeline: 'Aug – Dec 2026',
    stamp: 'Aug — Dec 2026',
    summary:
      'Audited instructor workflows on an online learning platform for WCAG compliance, then redesigned its filter system so instructors can apply, review and remove filters entirely by keyboard.',
    tags: ['WCAG audit', 'Keyboard navigation', 'Usability testing'],
    tools: ['Figma', 'Claude', 'Axe DevTools', 'Screen Reader', 'GitHub', 'Google Sheets'],
    skills: ['Accessibility Auditing', 'Interaction Design', 'Usability Testing'],
    image: '/projects/oli-torus.svg',
    imageAlt: 'OLI Torus logo',
    cover: { icon: 'accessibility', tone: 'slate' },
    band: { title: 'Accessible Filters', subtitle: 'OLI Torus' },
    overview: [
      'As a UX Accessibility Intern at Carnegie Mellon’s **Open Learning Initiative (OLI)**, I audited the instructor workflow of Torus against WCAG. Torus is OLI’s learning platform, where instructors host and track their courses, from readings to quizzes to homework, and see how their students are learning in real time. Using my findings, I redesigned the filtering system to prioritize accessibility and efficiency.',
      'My and my fellow interns’ audit findings were turned into **35 tickets** for developers to use to increase the accessibility of the instructor workflow of OLI Torus. Beyond the tickets, our audit **opened our colleagues’ eyes to the importance of designing and developing with accessibility in mind from the start**. Many of the issues that we discovered were parts of the core design system that compounded into the way that the website was developed. Had accessibility been a priority at the start of the design process, many of these issues would not have come to exist.',
      'User-centered design includes designing for users that are often sidelined. I kept this in mind when redesigning the filtering system. Throughout my design process, I referred back to WCAG and conducted user testing to validate my design decisions. **By the end of this project, I had designed a filtering system that increased discoverability of the filtering features, built a strong information architecture for communicating applied filters, and prioritized accessibility and functionality every step of the way**. My filtering system will be implemented into the platform next quarter.',
    ],
    sections: [
      {
        heading: 'The Audit',
        blocks: [
          { type: 'subheading', text: 'Tools/Tests' },
          {
            type: 'tools',
            items: [
              { name: 'Axe DevTools', detail: 'Automated scans for WCAG failures on every page.' },
              { name: 'Screen reader', detail: 'Checked that labels, alt text and structure made sense when read aloud.' },
              { name: 'Keyboard-only testing', detail: 'Tried to reach and use every control without a mouse.' },
              { name: 'Zoom testing', detail: 'Checked that layouts held up when the page was enlarged.' },
            ],
          },
          { type: 'subheading', text: 'Issues compound' },
          {
            type: 'p',
            text: 'When one issue showed up, two or three others almost always came with it. That usually traced back to a **core problem in the design system** (like color contrast) or in the **backend** (like ARIA roles), which then caused more accessibility faults down the line across the whole platform.',
          },
          {
            type: 'findings',
            items: [
              {
                code: '1.1.1',
                title: 'Missing alternative text',
                text: 'Icons used as calls to action, like drop-down arrows, navigation arrows and download buttons, had no alt text, so screen readers couldn’t describe them.',
                pages: 'Found on 7 of 8 pages',
              },
              {
                code: '1.4.3',
                title: 'Low color contrast',
                text: 'Many elements, especially **buttons and filters**, fell below the 4.5:1 minimum contrast ratio, making them hard to read for people with visual impairments.',
                pages: 'Found on 6 of 8 pages',
              },
              {
                code: '2.1.1',
                title: 'Limited keyboard access',
                text: 'Keyboard navigation couldn’t reach every element, and the **top navigation bar was completely inaccessible** by keyboard.',
                pages: 'Found on 5 of 8 pages',
              },
              {
                code: '2.4.1',
                title: 'No skip links',
                text: 'Not a single page had a “skip to content” link, so keyboard users had to tab through the same header on every page.',
                pages: 'Found on all 8 pages',
              },
              {
                code: '2.4.7',
                title: 'Faint focus indicator',
                text: 'The focus box around key buttons was so faint it was hard to tell where you were on the page.',
                pages: 'Found on the workspace landing page',
              },
              {
                code: '4.1.2',
                title: 'Invalid ARIA and unlabeled buttons',
                text: 'ARIA roles were missing required children and used invalid values, and some buttons had no readable label, which confuses assistive technology.',
                pages: 'Found on 7 of 8 pages',
              },
            ],
          },
        ],
      },
      {
        heading: 'Current Design',
        blocks: [
          {
            type: 'p',
            text: 'Filters kept appearing in my findings: they had icons without alt text, failed contrast, and broke down with a keyboard. Filtering is how instructors find the students and assignments that need attention, yet for keyboard users the filter system was both **inaccessible and inefficient**.',
          },
          { type: 'subheading', text: 'Issues' },
          {
            type: 'media-notes',
            reverse: true,
            video: {
              src: '/work/oli-torus/filter-walkthrough.mp4',
              poster: '/work/oli-torus/filter-walkthrough-poster.jpg',
              label: 'Using the original filters with only a keyboard',
              width: 1600,
              height: 534,
            },
            items: [
              'The **focus box changes from filter to filter**, so it’s hard to tell where you are on the page.',
              'Applied filters **squeeze into the drop-down labels**, like “Progress is = 100”, which makes them hard to read and scan.',
              'Going back to adjust a filter means **looping through the rest of the page** to reach it again.',
            ],
          },
          {
            type: 'media-notes',
            reverse: true,
            image: {
              label: 'Annotated view of the original filter bar with a drop-down open',
              src: '/work/oli-torus/filter-annotated-v2.jpg',
              alt: 'The original Scored Pages view with the Score drop-down open. Marker 1 outlines the separate Progress, Attempts and Score drop-downs. Marker 2 outlines the open Score menu.',
              width: 1952,
              height: 717,
            },
            items: [
              'Every filter is **its own drop-down**, so each one is another stop when tabbing through the bar. (1)',
              'Each opened filter adds **its own controls** to move through, set and close. (2)',
            ],
          },
        ],
      },
      {
        heading: 'Lo-Fi Design',
        blocks: [
          {
            type: 'p',
            text: 'I started on paper, sketching a new structure for the filters.',
          },
          {
            type: 'media-notes',
            reverse: true,
            image: {
              label: 'Lo-fi sketches of the filter redesign',
              src: '/work/oli-torus/sketches.jpg',
              alt: 'Notebook sketches: a pop-up with check boxes divided by filter category and Save and Clear buttons, and filter bars with check boxes, a slider and up and down controls for numeric values.',
              width: 1200,
              height: 1594,
              narrow: true,
            },
            items: [
              '**Pop-up:** all filters open from one place, so keyboard users aren’t tabbing through a row of separate drop-downs.',
              '**Reorganized filters:** options are divided by category inside the pop-up, so related choices sit together.',
              '**Check boxes:** they replace drop-downs, so every option is visible and reachable with Tab and Space.',
              '**Slider:** a control for numeric values like progress.',
            ],
          },
        ],
      },
      {
        heading: 'Hi-Fi Design',
        blocks: [
          {
            type: 'p',
            text: 'In Figma, I moved the slider idea into a **pop-up**, so keyboard focus **loops within the pop-up** instead of getting lost on the page. I also added **chips for applied filters** so it’s easy to see what’s applied and remove any filter in one step.',
          },
          {
            type: 'image',
            label: 'Hi-fi filter pop-ups and applied-filter chips',
            src: '/work/oli-torus/hifi-popups-and-chips.jpg',
            alt: 'Figma mock-ups of filter pop-ups with a Progress slider and Proficiency check boxes, a version with a percentage text box, and a search bar showing chips for 30% Progress and Low Proficiency.',
            width: 1800,
            height: 690,
          },
        ],
      },
      {
        heading: 'User Testing',
        blocks: [
          {
            type: 'p',
            text: '**Task:** using **only the keyboard**, apply multiple filters on the Students and Scored Pages views, then remove them.',
          },
          {
            type: 'columns',
            items: [
              {
                title: 'Validated',
                items: [
                  'The pop-up made keyboard navigation straightforward.',
                  'Participants easily applied and removed filters with the chips.',
                  'Participants were confident about which filters were applied.',
                ],
              },
              {
                title: 'Issues Found',
                items: [
                  'The slider was less efficient than simply typing a number into a text box.',
                  'Chips weren’t always clear about which category a filter belonged to.',
                ],
              },
            ],
          },
        ],
      },
      {
        heading: 'Final Design',
        blocks: [
          { type: 'subheading', text: 'Try it Out!' },
          {
            type: 'prototype',
            src: 'https://d1vyamenon.github.io/filter-redesign/',
            title: 'Interactive prototype of the redesigned OLI Torus filter system',
            note: 'I built this interactive prototype with **Claude**, turning my hi-fi designs into working code so the filters can be tried with a real keyboard. Use Tab, Enter and Space to open the filters, apply a few and remove them.',
          },
          { type: 'subheading', text: 'Design Breakdown' },
          {
            type: 'media-notes',
            reverse: true,
            image: {
              label: 'Final filter pop-up',
              src: '/work/oli-torus/final-filter-popup.jpg',
              alt: 'The final Filters pop-up over the Students page: Progress with less than, equal to and greater than buttons and a percentage text box set to 30, and Proficiency check boxes with Low and Medium checked, plus Clear and Apply buttons.',
              width: 1600,
              height: 940,
            },
            items: [
              '**One pop-up for every filter:** keyboard focus stays inside it until it’s closed, so users don’t lose their place on the page.',
              '**A text box for numbers:** testing showed typing a value was faster than dragging a slider.',
              '**Check boxes for categories:** every option is visible and reachable with Tab and Space.',
            ],
          },
          {
            type: 'media-notes',
            reverse: true,
            image: {
              label: 'Scored Pages view with applied filter chips',
              src: '/work/oli-torus/final-scored-pages-filters.jpg',
              alt: 'The Scored Pages view: summary cards for low scores, low progress and low or no attempts, a search bar with a Filters (4) button and Clear All Filters, and chips grouped under Student Progress (at least 50%), Avg Score (at most 75%) and Total Attempts (Less than 5, More than 5), each with a remove button.',
              width: 831,
              height: 339,
            },
            items: [
              '**A single “Filters” button beside the search bar:** sits where instructors already go to narrow a list, and shows how many filters are active.',
              '**Chips grouped by category:** labels like Student Progress and Avg Score make it clear what each filter belongs to, which testing showed was unclear before.',
              '**Easy removal:** every chip has its own remove button along with the “Clear All Filters” button.',
            ],
          },
        ],
      },
      {
        heading: 'Impact',
        blocks: [
          {
            type: 'p',
            text: 'From the audit to the final design, my work kept coming back to three themes: **accessibility, usability, and discoverability**. I designed for a diverse set of users, from people navigating by keyboard or screen reader to instructors quickly scanning for the students who need help. The audit gave the team **concrete issues to address**, and by walking designers and developers through the design process, I showed what is achievable when accessibility is part of the work from the start. Both teams became more open to **building accessibility in right from the beginning** rather than cleaning it up later, and the new filter system, launching next quarter, has the potential to be applied across the entire platform.',
          },
        ],
      },
    ],
  },
]

/** Most recent first: the order of the homepage journey and the case study prev/next links. */
export const projects: Project[] = [...projectsChronological].reverse()

/** The case studies linked from the site: everything except hidden ones. */
export const visibleProjects: Project[] = projects.filter((project) => !project.hidden)

/** Projects shown on the homepage and in the menu before their case studies are ready. */
export const upcomingProjects: Project[] = []

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
