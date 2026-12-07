import { AuthEmailTranslation } from './en';

export const cs: AuthEmailTranslation = {
  verifyEmail: {
    subject: 'Potvrďte svou e-mailovou adresu',
    heading: 'Potvrďte svou e-mailovou adresu',
    intro:
      'Zadejte tento kód ve Vocably a dokončete vytvoření účtu. Platnost kódu vyprší za 24 hodin.',
    codeLabel: 'Potvrzovací kód',
    footer:
      'Pokud se nepokoušíte vytvořit účet ve Vocably, můžete tento e-mail klidně ignorovat.',
  },
  resetPassword: {
    subject: 'Obnovení hesla',
    heading: 'Obnovení hesla',
    intro:
      'Zadejte tento kód ve Vocably a nastavte si nové heslo. Platnost kódu vyprší za 1 hodinu.',
    codeLabel: 'Kód pro obnovení',
    footer:
      'Pokud jste o obnovení hesla nežádali, můžete tento e-mail klidně ignorovat. Vaše heslo zůstane beze změny.',
  },
  verifyAttribute: {
    subject: 'Potvrďte svou novou e-mailovou adresu',
    heading: 'Potvrďte svou novou e-mailovou adresu',
    intro:
      'Zadejte tento kód ve Vocably a začněte tuto adresu používat se svým účtem.',
    codeLabel: 'Potvrzovací kód',
    footer:
      'Pokud jste o změnu e-mailové adresy nežádali, odpovězte prosím na tento e-mail.',
  },
  invite: {
    subject: 'Váš účet Vocably',
    heading: 'Váš účet Vocably je připraven',
    intro: 'Přihlaste se pomocí uživatelského jména a dočasného hesla níže.',
    usernameLabel: 'Uživatelské jméno',
    passwordLabel: 'Dočasné heslo',
    outro: 'Při prvním přihlášení si budete muset nastavit vlastní heslo.',
    footer:
      'Pokud jste tento e-mail neočekávali, odpovězte na něj prosím a dejte mi vědět.',
  },
};
