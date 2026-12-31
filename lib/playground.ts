/**
 * Playground: short versions of projects that explore other interests or don't quite fit
 * the main case studies. Each one is a card on /playground that opens a pop-up.
 *
 * To add one, copy an entry below. Images and videos go in /public/playground (or reuse
 * files already in /public). `description` can use **bold**. `media` and `link` are optional.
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
  /** Company, class or context, e.g. 'AMG Invest' or 'UC San Diego · Course project'. */
  org: string
  role: string
  timeframe: string
  skills: string[]
  description: string
  media?: PlaygroundMedia
  /** A clickable prototype, live demo or video link. */
  link?: { href: string; label: string }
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
      'AMG Invest originally brought me on to redesign their website to prioritize usability and marketability. However, it quickly became clear that the company **did not have a unique identity**, so the focus shifted to **brand development** and I created the company’s new logo. The final logo is a **geometric design with a gradient** that visualizes investments rising, using **triangles to signify upward growth** while keeping an overall smooth and simple aesthetic.',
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
    org: 'UC San Diego · Course project',
    role: 'Design Student',
    timeframe: 'Jan – Mar 2024',
    skills: ['User Research', 'Usability Testing', 'UX Design'],
    description:
      'As part of a team of design students, I helped redesign Instagram Stories. We ran **usability testing** and brief interviews with college-aged students, then redesigned the posting flow to **prevent user error** and **increase the discoverability** of features: undo and redo buttons, a secondary screen with posting options, a drop-down for collage and add-photo features, and categorized stickers.',
    media: {
      type: 'image',
      src: '/work/instagram/after-editor.png',
      alt: 'The redesigned story editor with undo and redo buttons and Collage and Add Photo in the menu, with an arrow to a share screen for choosing Your Story, Close Friends or Message.',
      width: 536,
      height: 471,
      fit: 'contain',
    },
  },
]
