import type { ComponentType } from 'react';
import type { Platform } from '../platforms';
import { IosTranslations } from './IosTranslations';

export type Message = {
  // Becomes the ZIP name: `<id>.zip`.
  id: string;
  name: string;
  // The post text that goes with the images, the same on every platform.
  // Shown under the toolbar with a Copy button and exported as `text.txt`.
  text: string;
  // Renders the image for one platform, filling the whole canvas.
  Image: ComponentType<{ platform: Platform }>;
};

// The marketing messages, in sidebar order.
export const messages: Message[] = [
  {
    id: 'ios-translations',
    name: 'iOS Translations',
    text: `Android users of Vocably have enjoyed this feature for a long time. Now it's available on iOS too: set Vocably as the default translation app on your iPhone or iPad, select any text in any app, tap "Translate," and see the translation right there.

Save the translated words as flashcards, so you can learn them later.`,
    Image: IosTranslations,
  },
];
