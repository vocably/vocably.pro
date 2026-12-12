export type Platform = {
  // Becomes the PNG name in the exported ZIP: `<id>.png`.
  id: string;
  name: string;
  width: number;
  height: number;
};

// None of these platforms publishes one required size, so these are the
// commonly recommended ones that show the whole image without cropping.
export const platforms: Platform[] = [
  {
    // Telegram downscales photos to 1280px on the longer side.
    id: 'telegram',
    name: 'Telegram',
    width: 1280,
    height: 720,
  },
  {
    // A 16:9 attachment, shown whole in the chat preview.
    id: 'discord',
    name: 'Discord',
    width: 1920,
    height: 1080,
  },
  {
    // LinkedIn's recommended size for a landscape image post.
    id: 'linkedin',
    name: 'LinkedIn',
    width: 1200,
    height: 627,
  },
  {
    // Reddit fits a post image into a box about 1.3 times wider than tall
    // and fills the rest with gray. A wider image fills the box, which then
    // shrinks to the image's height, so 16:9 shows without the gray sides.
    id: 'reddit',
    name: 'Reddit',
    width: 1920,
    height: 1080,
  },
];

// Wider than this, an image puts its text and its visual side by side;
// otherwise the text sits above the visual.
export const isLandscape = (platform: Platform) =>
  platform.width / platform.height > 1.3;
