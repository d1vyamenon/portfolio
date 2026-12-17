/**
 * Playground: work that isn't a design case study but still shows skills,
 * like coding projects, physical prototypes, art or experiments.
 *
 * To add one, copy the example below into `playground`. `image` is a file in /public/playground.
 * `link` is optional (a live demo, repo or video).
 */
export type PlaygroundItem = {
  title: string
  /** A few words on what kind of thing it is, e.g. 'Web game · TypeScript'. */
  kind: string
  year: string
  description: string
  image?: string
  imageAlt?: string
  link?: { href: string; label: string }
}

export const playground: PlaygroundItem[] = [
  // {
  //   title: 'Project name',
  //   kind: 'Web game · TypeScript',
  //   year: '2026',
  //   description: 'One or two sentences on what it is and what you learned or built.',
  //   image: '/playground/project.jpg',
  //   imageAlt: 'Describe the image',
  //   link: { href: 'https://…', label: 'Play it' },
  // },
]
