const identifierPrefix = 'cards-notification-';

export const createCardsNotificationIdentifier = (index: number): string =>
  `${identifierPrefix}${index}`;

export const isCardsNotification = (identifier: string): boolean =>
  identifier.startsWith(identifierPrefix);
