// The photography page, in the order shown.
// file:    a name from src/assets/photos (run `npm run photos` to fill that folder)
// alt:     what the photo shows, for people who can't see it
// caption: anything you like, or leave it out

export interface Photo {
  file: string;
  alt: string;
  caption?: string;
}

export const photos: Photo[] = [
  {
    file: 'dscf0960.jpg',
    alt: 'A huge tree with golden yellow leaves spreads over a sunlit park lawn, with two people lounging on the grass far below it.',
    caption: 'Autumn, showing off.',
  },
  {
    file: 'img-1046.jpg',
    alt: 'Bright orange clouds over a dark city skyline and river, seen through a window with streaks of reflected light.',
    caption: 'The sky did all the work.',
  },
];
