import { AuthEmailTranslation } from './en';

export const sk: AuthEmailTranslation = {
  verifyEmail: {
    subject: 'Potvrďte svoju e-mailovú adresu',
    heading: 'Potvrďte svoju e-mailovú adresu',
    intro:
      'Zadajte tento kód vo Vocably a dokončite vytvorenie účtu. Platnosť kódu vyprší o 24 hodín.',
    codeLabel: 'Potvrdzovací kód',
    footer:
      'Ak sa nepokúšate vytvoriť účet vo Vocably, môžete tento e-mail pokojne ignorovať.',
  },
  resetPassword: {
    subject: 'Obnovenie hesla',
    heading: 'Obnovenie hesla',
    intro:
      'Zadajte tento kód vo Vocably a nastavte si nové heslo. Platnosť kódu vyprší o 1 hodinu.',
    codeLabel: 'Kód na obnovenie',
    footer:
      'Ak ste o obnovenie hesla nežiadali, môžete tento e-mail pokojne ignorovať. Vaše heslo zostane nezmenené.',
  },
  verifyAttribute: {
    subject: 'Potvrďte svoju novú e-mailovú adresu',
    heading: 'Potvrďte svoju novú e-mailovú adresu',
    intro:
      'Zadajte tento kód vo Vocably a začnite túto adresu používať so svojím účtom.',
    codeLabel: 'Potvrdzovací kód',
    footer:
      'Ak ste o zmenu e-mailovej adresy nežiadali, odpovedzte na tento e-mail.',
  },
  invite: {
    subject: 'Váš účet Vocably',
    heading: 'Váš účet Vocably je pripravený',
    intro:
      'Prihláste sa pomocou používateľského mena a dočasného hesla nižšie.',
    usernameLabel: 'Používateľské meno',
    passwordLabel: 'Dočasné heslo',
    outro: 'Pri prvom prihlásení si budete musieť nastaviť vlastné heslo.',
    footer:
      'Ak ste tento e-mail neočakávali, odpovedzte naň a dajte mi vedieť.',
  },
};
