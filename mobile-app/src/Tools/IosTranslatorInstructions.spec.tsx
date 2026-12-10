import { render, screen, userEvent } from '@testing-library/react-native';
import { PaperProvider } from 'react-native-paper';
import { darkTheme, lightTheme } from '../ThemeProvider';
import { IosTranslatorInstructions } from './IosTranslatorInstructions';

describe('IosTranslatorInstructions', () => {
  it('explains the steps with the iOS Settings path', async () => {
    await render(
      <PaperProvider theme={lightTheme}>
        <IosTranslatorInstructions onOpenSettings={() => {}} />
      </PaperProvider>
    );

    expect(screen.getByText('How it works')).toBeTruthy();
    // In the edit menu mock and in the step 1 caption
    expect(screen.getAllByText('Translate')).toHaveLength(2);
    expect(
      screen.getByText('Apps › Default Apps › Translation', { exact: false })
    ).toBeTruthy();
    expect(screen.getByText('Default Apps')).toBeTruthy();
  });

  it('opens the settings when the button is pressed', async () => {
    const presses: string[] = [];
    await render(
      <PaperProvider theme={darkTheme}>
        <IosTranslatorInstructions
          onOpenSettings={() => presses.push('open')}
        />
      </PaperProvider>
    );

    await userEvent.press(screen.getByTestId('ios-translator-open-settings'));

    expect(presses).toEqual(['open']);
  });
});
