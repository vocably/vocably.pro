import { render, screen, userEvent } from '@testing-library/react-native';
import { PaperProvider } from 'react-native-paper';
import { RelatedWords } from './RelatedWords';
import { lightTheme } from './ThemeProvider';

describe('RelatedWords', () => {
  it('shows the label and the words', async () => {
    await render(
      <PaperProvider theme={lightTheme}>
        <RelatedWords words={['create', 'produce']} />
      </PaperProvider>
    );

    expect(screen.getByText('Related:')).toBeTruthy();
    expect(screen.getByTestId('related-word-create')).toBeTruthy();
    expect(screen.getByTestId('related-word-produce')).toBeTruthy();
  });

  it('renders nothing without words', async () => {
    await render(
      <PaperProvider theme={lightTheme}>
        <RelatedWords words={[]} />
      </PaperProvider>
    );

    expect(screen.queryByTestId('related-words')).toBeNull();
  });

  it('looks a word up on a long press and passes a press through', async () => {
    const lookUps: string[] = [];
    const presses: string[] = [];
    await render(
      <PaperProvider theme={lightTheme}>
        <RelatedWords
          words={['create', 'produce']}
          onPress={() => presses.push('press')}
          onLookUp={(word) => lookUps.push(word)}
        />
      </PaperProvider>
    );

    const user = userEvent.setup();
    await user.longPress(screen.getByTestId('related-word-produce'));
    await user.press(screen.getByTestId('related-word-create'));

    expect(lookUps).toEqual(['produce']);
    expect(presses).toEqual(['press']);
  });
});
