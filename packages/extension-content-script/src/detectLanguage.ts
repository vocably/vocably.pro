import { TextSelection } from './selection';
import { GoogleLanguage, isGoogleLanguage } from '@vocably/model';
import { api } from './api';
import { contentScriptConfiguration } from './configuration';
import { isSelection } from './isSelection';

const getNodeLanguage = (
  node: Node | null | undefined
): GoogleLanguage | undefined => {
  if (!node) {
    return undefined;
  }

  if (
    contentScriptConfiguration.ignoreDocumentLanguage &&
    node === document.documentElement
  ) {
    return undefined;
  }

  // @ts-ignore
  const nodeLang = (node.lang ?? '').substring(0, 2);

  if (isGoogleLanguage(nodeLang)) {
    return nodeLang;
  }

  // Continue from a shadow root to its host.
  return getNodeLanguage(
    node.parentNode ?? (node instanceof ShadowRoot ? node.host : null)
  );
};

export const detectLanguage = async (
  anchor: TextSelection | HTMLElement
): Promise<GoogleLanguage | undefined> => {
  const locationLanguage = await api.getLocationLanguage(
    window.location.toString()
  );
  if (locationLanguage) {
    return locationLanguage;
  }

  const [{ autodetectLanguage }, sourceLanguage] = await Promise.all([
    api.getSettings(),
    api.getInternalSourceLanguage(),
  ]);

  if (!autodetectLanguage && sourceLanguage) {
    return sourceLanguage;
  }

  if (isSelection(anchor)) {
    return getNodeLanguage(anchor.anchorNode);
  }

  return getNodeLanguage(anchor);
};
