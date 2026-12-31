/**
 * Playground: short versions of projects that explore other interests or don't quite fit
 * the main case studies. Each one is a card on /playground that opens a pop-up.
 *
 * To add one, copy an entry below. Images and videos go in /public/playground (or reuse
 * files already in /public). `description` is 1–3 sentences and can use **bold**. `media` and `link` are optional.
 */
export type PlaygroundMedia =
  | {
      type: 'image'
      src: string
      alt: string
      width: number
      height: number
      /** 'contain' keeps the whole image visible (logos, screens); 'cover' fills the frame (photos). */
      fit?: 'contain' | 'cover'
    }
  | { type: 'video'; src: string; poster?: string; label: string }

export type PlaygroundItem = {
  /** Used in the page address when a pop-up is open, e.g. #logo-design. */
  id: string
  title: string
  /** Company, class or context, e.g. 'AMG Invest' or 'UC San Diego'. Shown in the pop-up only. */
  org: string
  role: string
  timeframe: string
  skills: string[]
  description: string
  media?: PlaygroundMedia
  /** A clickable prototype, live demo or video link. */
  link?: { href: string; label: string }
  /** A stand-in card while the real project is being written. Remove before publishing. */
  placeholder?: boolean
}

export const playground: PlaygroundItem[] = [
  {
    id: 'logo-design',
    title: 'Logo Design',
    org: 'AMG Invest',
    role: 'UI/UX Consultant Intern',
    timeframe: 'Aug 2024 – Apr 2025',
    skills: ['Brand Identity Development', 'Logo Design'],
    description:
      'When it became clear AMG Invest **didn’t have a unique identity**, my role shifted from redesigning their website to **brand development**. I created a **geometric logo with a gradient** that uses rising triangles to signify upward growth while keeping a clean, simple look.',
    media: {
      type: 'image',
      src: '/work/amg/final-logo-clear.png',
      alt: 'The final AMG Invest logo: five overlapping triangles rising in a light-to-bright green gradient with a thin upward arrow, above a lowercase serif “amg” and the word INVEST.',
      width: 1146,
      height: 821,
      fit: 'contain',
    },
  },
  {
    id: 'instagram-stories',
    title: 'Instagram Stories Redesign',
    org: 'UC San Diego',
    role: 'Design Student',
    timeframe: 'Jan – Mar 2024',
    skills: ['User Research', 'Usability Testing', 'UX Design'],
    description:
      'With a team of design students, I ran **usability testing** and interviews on Instagram Stories, then redesigned the posting flow to **prevent user error** and **make features easier to find**, adding undo and redo, a separate posting-options screen and categorized stickers.',
    media: {
      type: 'image',
      src: '/work/instagram/lofi-wireframes-collage.png',
      alt: 'Four sets of hand-drawn lo-fi wireframes for Instagram Stories, annotated in purple: hold a photo to delete it with a moving trash icon, a new collage feature for selecting multiple photos, new icons with a reorganized sticker menu, and a warning before posting to your story.',
      width: 1019,
      height: 1236,
      fit: 'contain',
    },
  },
  // Placeholders: stand-ins to see the layout with more cards. Replace or remove before publishing.
  {
    id: 'placeholder-1',
    title: 'Project Title',
    org: 'Company or University',
    role: 'Role',
    timeframe: 'Time Frame',
    skills: ['Skill', 'Skill', 'Skill'],
    description: 'A one to three sentence description of the project will go here.',
    placeholder: true,
  },
  {
    id: 'placeholder-2',
    title: 'Project Title',
    org: 'Company or University',
    role: 'Role',
    timeframe: 'Time Frame',
    skills: ['Skill', 'Skill', 'Skill'],
    description: 'A one to three sentence description of the project will go here.',
    placeholder: true,
  },
  {
    id: 'placeholder-3',
    title: 'Project Title',
    org: 'Company or University',
    role: 'Role',
    timeframe: 'Time Frame',
    skills: ['Skill', 'Skill', 'Skill'],
    description: 'A one to three sentence description of the project will go here.',
    placeholder: true,
  },
]
