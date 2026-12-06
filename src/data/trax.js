import publicAsset from '../utils/publicAsset';

const traxTracks = [
  {
    id: 'riders',
    artist: 'Snoop Dogg feat. The Doors',
    title: {
      ru: 'Riders on the Storm (Fredwreck Remix)',
      en: 'Riders on the Storm (Fredwreck Remix)',
    },
    note: {
      ru: 'Эксклюзив Need for Speed Underground 2',
      en: 'Need for Speed Underground 2 Exclusive',
    },
    src: publicAsset('/trax/riders-on-the-storm.mp3'),
  },
  {
    id: 'lax',
    artist: 'Xzibit',
    title: {
      ru: 'LAX',
      en: 'LAX',
    },
    note: {
      ru: 'Саундтрек Need for Speed Underground 2',
      en: 'Need for Speed Underground 2',
    },
    src: publicAsset('/trax/lax.mp3'),
  },
  {
    id: 'celebration',
    artist: 'Unwritten Law',
    title: {
      ru: 'The Celebration Song',
      en: 'The Celebration Song',
    },
    note: {
      ru: 'Саундтрек Need for Speed Underground 2',
      en: 'Need for Speed Underground 2',
    },
    src: publicAsset('/trax/celebration.mp3'),
  },
];

export default traxTracks;
