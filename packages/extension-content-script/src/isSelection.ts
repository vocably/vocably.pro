import { TextSelection } from './selection';

export const isSelection = (
  anchor: TextSelection | HTMLElement
): anchor is TextSelection => {
  return typeof (anchor as TextSelection).getRangeAt === 'function';
};
