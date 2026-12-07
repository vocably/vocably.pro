import { AuthEmailTranslation } from './en';

export const pl: AuthEmailTranslation = {
  verifyEmail: {
    subject: 'Potwierdź swój adres e-mail',
    heading: 'Potwierdź swój adres e-mail',
    intro:
      'Wpisz ten kod w Vocably, aby dokończyć zakładanie konta. Kod jest ważny 24 godziny.',
    codeLabel: 'Kod potwierdzający',
    footer:
      'Jeśli nie zakładasz konta w Vocably, możesz po prostu zignorować tę wiadomość.',
  },
  resetPassword: {
    subject: 'Zresetuj hasło',
    heading: 'Zresetuj hasło',
    intro:
      'Wpisz ten kod w Vocably, aby ustawić nowe hasło. Kod jest ważny 1 godzinę.',
    codeLabel: 'Kod resetujący',
    footer:
      'Jeśli nie prosisz o zresetowanie hasła, możesz po prostu zignorować tę wiadomość. Twoje hasło pozostanie bez zmian.',
  },
  verifyAttribute: {
    subject: 'Potwierdź nowy adres e-mail',
    heading: 'Potwierdź nowy adres e-mail',
    intro:
      'Wpisz ten kod w Vocably, aby zacząć używać tego adresu na swoim koncie.',
    codeLabel: 'Kod potwierdzający',
    footer:
      'Jeśli nie prosisz o zmianę adresu e-mail, odpowiedz na tę wiadomość.',
  },
  invite: {
    subject: 'Twoje konto Vocably',
    heading: 'Twoje konto Vocably jest gotowe',
    intro:
      'Zaloguj się, używając poniższej nazwy użytkownika i hasła tymczasowego.',
    usernameLabel: 'Nazwa użytkownika',
    passwordLabel: 'Hasło tymczasowe',
    outro: 'Przy pierwszym logowaniu trzeba będzie ustawić własne hasło.',
    footer:
      'Jeśli nie spodziewasz się tej wiadomości, odpowiedz na nią i daj mi znać.',
  },
};
