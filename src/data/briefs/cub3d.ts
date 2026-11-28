import type { ProjectBrief } from './index';

export const cub3d: ProjectBrief = {
  slug: 'cub3d',
  title: 'cub3D',
  lead: 'A first-person 3D maze in C, in the spirit of Wolfenstein 3D, built with a teammate. I wrote the raycasting engine: one ray per screen column, wall hits found on the grid, and textured walls drawn pixel by pixel.',
  meta: [
    { label: 'My role', value: 'Raycasting & rendering' },
    { label: 'Team', value: '2 developers' },
    { label: 'Validated', value: 'Oct 2022' },
    { label: 'Result', value: 'Passed with bonus · 280 h' },
  ],
  demo: {
    video: '/projects/cub3d/demo.mp4',
    poster: '/projects/cub3d/poster.webp',
    width: 960,
    height: 640,
    caption: 'The bonus build running, with the minimap in the top left. Recorded on Linux with smaller movement steps for a smooth capture.',
  },

  overview: [
    'cub3D is the 42 graphics project: render a maze in first person from a 2D map file, in C, with nothing but the MiniLibX graphics library. There is no 3D engine and no GPU shader; every frame is computed on the CPU.',
    'The program reads a .cub file with the four wall textures, the floor and ceiling colors and the map, checks that the map is closed, then lets you walk around with the keyboard. The bonus adds a minimap.',
  ],
  stack: ['C', 'MiniLibX', 'Raycasting', 'Trigonometry', 'XPM textures', 'Make'],

  contribution:
    'The 42 file headers show the split: I wrote the ray casting, texturing and frame rendering; my teammate wrote the map parser, the projection math and the minimap drawing.',
  parts: [
    {
      title: 'Casting the rays',
      text: 'One ray for every column of the screen.',
      points: [
        '1,080 rays per frame, spread across a 60° field of view around the player’s direction',
        'Angles kept within one turn, and each ray’s direction (up or down, left or right) decides how it walks through the grid',
      ],
    },
    {
      title: 'Grid intersections',
      text: 'Finding the first wall a ray hits without testing every pixel.',
      points: [
        'Horizontal intersections: the first grid line the ray crosses, then jumps of one 64-unit tile at a time',
        'Combined with the vertical intersections, the nearest hit gives the wall distance and the side that was hit',
      ],
    },
    {
      title: 'Textured walls',
      text: 'Four textures, chosen by which face of the wall the ray hits.',
      points: [
        'One 64×64 XPM texture per orientation, picked from the hit side and the ray’s direction',
        'Texture coordinates from the exact hit point and the position inside the wall slice, so textures stretch correctly with distance',
        'Ceiling and floor filled with the colors from the map file',
      ],
    },
    {
      title: 'Frames & input',
      text: 'The loop that turns key presses into frames.',
      points: [
        'The player’s position is updated with wall checks before every frame',
        'Each frame is drawn pixel by pixel into an off-screen image, then shown in a single call to avoid flicker',
        'The MiniLibX window and its keyboard hooks for moving, turning and closing',
      ],
    },
  ],

  flow: {
    title: 'How a frame is drawn',
    steps: [
      { title: 'Input', text: 'A key press moves or turns the player, unless a wall is in the way.' },
      { title: 'Cast', text: '1,080 rays leave the player across a 60° field of view.' },
      { title: 'Hit', text: 'Each ray steps across the grid lines until it reaches a wall.' },
      { title: 'Project', text: 'The distance, corrected for the fisheye effect, sets the height of that column’s wall slice.' },
      { title: 'Texture', text: 'The slice is filled from the right texture, with the ceiling and floor colors above and below.' },
      { title: 'Show', text: 'The finished image is pushed to the window in one call.' },
    ],
  },

  codeNote: 'The code is in a private repository. I’m happy to walk through it in an interview.',
};
