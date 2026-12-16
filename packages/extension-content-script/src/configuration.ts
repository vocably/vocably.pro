export type ContentScriptConfiguration = {
  askForRatingEnabled: boolean;
  displayMobileLookupButton: boolean;
  allowFirstTranslationCongratulation: boolean;
  webPaymentLink: string;
  // Used instead of the platform's own payment link when set. A web page that
  // embeds the content script has no store to send the user to.
  paymentLink?: string;
  // The `lang` of the page itself is the language of its interface, not of
  // the text on it: only `lang` set on elements inside the page is detected.
  ignoreDocumentLanguage?: boolean;
};

export let contentScriptConfiguration: ContentScriptConfiguration = {
  askForRatingEnabled: false,
  displayMobileLookupButton: false,
  allowFirstTranslationCongratulation: false,
  webPaymentLink: 'https://app.vocably.pro/subscribe',
};

export const configureContentScript = (
  configuration: Partial<ContentScriptConfiguration>
) => {
  contentScriptConfiguration = {
    ...contentScriptConfiguration,
    ...configuration,
  };
};
