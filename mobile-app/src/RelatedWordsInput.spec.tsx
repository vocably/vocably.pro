import {
  act,
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native';
import React, { createRef, FC, Ref, useState } from 'react';
import { PaperProvider } from 'react-native-paper';
import {
  addRelatedWords,
  RelatedWordsInput,
  RelatedWordsInputRef,
} from './RelatedWordsInput';
import { lightTheme } from './ThemeProvider';

describe('addRelatedWords', () => {
  it('adds the trimmed words that are new', () => {
    expect(addRelatedWords(['create'], ' make , create,,produce\n')).toEqual([
      'create',
      'make',
      'produce',
    ]);
  });
});

const Harness: FC<{
  initial: string[];
  changes: string[][];
  inputRef?: Ref<RelatedWordsInputRef>;
}> = ({ initial, changes, inputRef }) => {
  const [words, setWords] = useState(initial);
  return (
    <PaperProvider theme={lightTheme}>
      <RelatedWordsInput
        ref={inputRef}
        words={words}
        onChange={(newWords) => {
          changes.push(newWords);
          setWords(newWords);
        }}
      />
    </PaperProvider>
  );
};

describe('RelatedWordsInput', () => {
  it('turns the text before a comma into a word', async () => {
    const changes: string[][] = [];
    await render(<Harness initial={['create']} changes={changes} />);

    const input = screen.getByTestId('card-form-related-words');
    await act(async () => fireEvent.changeText(input, 'make, pro'));

    expect(changes).toEqual([['create', 'make']]);
    expect(input.props.value).toBe(' pro');

    await act(async () => fireEvent(input, 'submitEditing'));

    expect(changes[changes.length - 1]).toEqual(['create', 'make', 'pro']);
    expect(input.props.value).toBe('');
  });

  it('removes a word', async () => {
    const changes: string[][] = [];
    await render(<Harness initial={['create', 'make']} changes={changes} />);

    await userEvent.press(
      screen.getByTestId('card-form-related-word-remove-create')
    );

    expect(changes).toEqual([['make']]);
  });

  it('commits the word being typed on request', async () => {
    const changes: string[][] = [];
    const ref = createRef<RelatedWordsInputRef>();
    await render(
      <Harness initial={['create']} changes={changes} inputRef={ref} />
    );

    await act(async () =>
      fireEvent.changeText(
        screen.getByTestId('card-form-related-words'),
        'make'
      )
    );

    let words: string[] = [];
    await act(async () => {
      words = ref.current!.commit();
    });

    expect(words).toEqual(['create', 'make']);
    expect(changes).toEqual([['create', 'make']]);
  });
});
