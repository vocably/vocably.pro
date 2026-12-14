// Who the decks belong to.
//
// - `user`: a signed-in user. Changes are queued as transformations and
//   synced to the server.
// - `anonymous`: decks live on the device only. No transformations, no sync.
// - `none`: nobody is signed in. Nothing is read or written.
export type DecksIdentity =
  | { type: 'user'; id: string }
  | { type: 'anonymous' }
  | { type: 'none' };

export const getStorageId = (identity: DecksIdentity): string | null => {
  if (identity.type === 'user') {
    return identity.id;
  }

  if (identity.type === 'anonymous') {
    return 'anonymous';
  }

  return null;
};
