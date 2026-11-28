import type { ProjectBrief } from './index';

export const soLong: ProjectBrief = {
  slug: 'so_long',
  title: 'so_long',
  lead: 'A small 2D game in C with MiniLibX, my first graphics project at 1337: collect every treasure on the map, then reach the ship to escape.',
  solo: true,
  meta: [
    { label: 'Type', value: 'Solo project' },
    { label: 'Focus', value: '2D game in C' },
    { label: 'Validated', value: 'Mar 2022' },
    { label: 'Workload', value: '60 h' },
  ],
  demo: {
    video: '/projects/so_long/demo.mp4',
    poster: '/projects/so_long/poster.webp',
    width: 1280,
    height: 286,
    caption: 'Recorded on macOS in 2022, while I was working on the project.',
  },

  overview: [
    'so_long is the first graphics project of the 42 common core: a top-down 2D game drawn with MiniLibX from a text map, where the player collects every item, then reaches the exit.',
    'Maps are .ber files made of walls, floor, collectibles, exits and a starting position, and the game must refuse any map that breaks the rules.',
  ],
  stack: ['C', 'MiniLibX', 'XPM sprites', 'get_next_line', 'Make'],

  parts: [
    {
      title: 'Loading & checking the map',
      text: 'Broken maps are refused with a clear error.',
      points: [
        'Reads the .ber file line by line with my own get_next_line',
        'Checks the extension, that the map is rectangular and closed by walls, and that it has a start, an exit and at least one collectible',
      ],
    },
    {
      title: 'Drawing the world',
      text: 'A window sized to the map, drawn tile by tile.',
      points: [
        'The window size comes from the map, one tile per cell',
        'XPM sprites for the walls, the floor, the treasure, the ship and the player',
      ],
    },
    {
      title: 'Gameplay',
      text: 'Simple rules, enforced on every key press.',
      points: [
        'W, A, S and D move the player, and walls block the way',
        'Every treasure must be collected before the ship lets you leave',
        'The number of moves is printed in the shell at every step, and closing the window quits cleanly',
      ],
    },
  ],

  flow: {
    title: 'What happens on a key press',
    steps: [
      { title: 'Key', text: 'W, A, S or D asks to move one tile.' },
      { title: 'Check', text: 'If the next tile is a wall, nothing happens.' },
      { title: 'Collect', text: 'A treasure on that tile is picked up and counted.' },
      { title: 'Exit', text: 'On the ship, the game ends only if every treasure has been collected.' },
      { title: 'Redraw', text: 'The map is redrawn and the move counter is printed in the shell.' },
    ],
  },

  code: [{ label: 'View the code', href: 'https://github.com/anastabiti/-so_long-' }],
};
