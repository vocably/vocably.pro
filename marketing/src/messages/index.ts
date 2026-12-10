import type { ComponentType } from 'react';
import type { Platform } from '../platforms';
import { IosTranslations } from './IosTranslations';

export type Message = {
  // Becomes the ZIP name: `<id>.zip`.
  id: string;
  name: string;
  // Renders the image for one platform, filling the whole canvas.
  Image: ComponentType<{ platform: Platform }>;
};

// The marketing messages, in sidebar order.
export const messages: Message[] = [
  {
    id: 'ios-translations',
    name: 'iOS Translations',
    Image: IosTranslations,
  },
];
