const { readFileSync } = require('fs');
const Handlebars = require('handlebars');

const homeFaqPartialsDir = `${__dirname}/src/partials/faq`;

// Home page FAQ, in the order it's shown: rendered as visible text and as
// FAQPage structured data. `partial` is the name of the file with the answer in
// src/partials/faq: one or more <p> with simple HTML (links, icons).
const homeFaqEntries = [
  {
    question: 'What is Vocably?',
    partial: 'what-is-vocably',
  },
  {
    question: 'Is Vocably free?',
    partial: 'is-vocably-free',
  },
  {
    question: 'Which languages does Vocably support?',
    partial: 'supported-languages',
  },
  {
    question: 'Which platforms does Vocably work on?',
    partial: 'supported-platforms',
  },
  {
    question: 'How is Vocably different from Google Translate?',
    partial: 'vs-google-translate',
  },
  {
    question: 'How is Vocably different from Anki?',
    partial: 'vs-anki',
  },
  {
    question: 'Can I read books with Vocably?',
    partial: 'reading-books',
  },
  {
    question: 'Does Vocably work with YouTube subtitles and PDFs?',
    partial: 'youtube-and-pdf',
  },
  {
    question: 'How does Vocably decide which flashcards to review?',
    partial: 'spaced-repetition',
  },
  {
    question: 'Who makes Vocably?',
    partial: 'who-makes-vocably',
  },
];

/**
 * Renders the answers. It's done here and not with {{> partial}} in the page
 * because handlebars-loader can't resolve partial names that come from data,
 * and the structured data needs the rendered answers too.
 *
 * @param {object} environment The data available to the partials, under the
 * same path as in the pages: htmlWebpackPlugin.options.environment.
 */
const renderHomeFaq = (environment) =>
  homeFaqEntries.map(({ question, partial }) => {
    const source = readFileSync(
      `${homeFaqPartialsDir}/${partial}.handlebars`,
      'utf8'
    );
    // Strict: a misspelled variable is an error instead of an empty string.
    const render = Handlebars.compile(source, { strict: true });

    return {
      question,
      answer: render({ htmlWebpackPlugin: { options: { environment } } }),
    };
  });

/** The answer as FAQPage structured data text. */
const toStructuredDataText = (answer) => {
  const html = answer
    // Icons are decoration.
    .replace(/<i class="bi [^"]*"[^>]*><\/i>/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ?(<\/?p>) ?/g, '$1')
    .trim();
  const paragraphs = html.split('</p>').length - 1;

  return paragraphs === 1 ? html.replace(/<\/?p>/g, '') : html;
};

module.exports = { homeFaqPartialsDir, renderHomeFaq, toStructuredDataText };
