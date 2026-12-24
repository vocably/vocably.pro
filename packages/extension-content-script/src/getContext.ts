import { tokenize } from '@vocably/sulna';
import { getContextFromSelection } from './getContext/getContextFromSelection';
import { TextSelection } from './selection';

export const getContext = (selection: TextSelection): string =>
  tokenize(getContextFromSelection(selection)).join(' ');
