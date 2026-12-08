import { TextSelection } from './selection';
import { isSelection } from './isSelection';

export const getText = (anchor: TextSelection | HTMLElement): string => {
  if (isSelection(anchor)) {
    return anchor.toString();
  }

  return anchor.innerText;
};
