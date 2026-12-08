const HtmlWebpackPlugin = require('html-webpack-plugin');

const hydrateModule = '@vocably/extension-content-ui/hydrate';

/**
 * Server-side renders the Stencil web components (`<vocably-*>`) of every
 * page built from the handlebars templates, so they don't pop in and shift the
 * layout once the scripts load. The client-side loader hydrates the
 * prerendered markup.
 */
class SsrWebComponentsPlugin {
  /**
   * @param {{ exclude?: string[], keepTemplates?: Record<string, string> }}
   * options `exclude` lists output file names to leave as they are.
   * `keepTemplates` maps an output file name to the name under which the page
   * is also emitted as it was before the rendering, for renderers that need
   * to render it once more with their own data (rendering a page twice
   * duplicates its styles).
   */
  constructor({ exclude = [], keepTemplates = {} } = {}) {
    this.exclude = exclude;
    this.keepTemplates = keepTemplates;
  }

  apply(compiler) {
    compiler.hooks.compilation.tap('SsrWebComponentsPlugin', (compilation) => {
      HtmlWebpackPlugin.getHooks(compilation).beforeEmit.tapPromise(
        'SsrWebComponentsPlugin',
        async (data) => {
          if (
            this.exclude.includes(data.outputName) ||
            !/<vocably-/i.test(data.html)
          ) {
            return data;
          }

          const templateName = this.keepTemplates[data.outputName];

          if (templateName) {
            compilation.emitAsset(
              templateName,
              new compiler.webpack.sources.RawSource(data.html)
            );
          }

          // Picks up rebuilds of the hydrate script in watch mode.
          delete require.cache[require.resolve(hydrateModule)];
          const { renderToString } = require(hydrateModule);

          const canonicalUrl = data.html.match(
            /<link rel="canonical" href="([^"]*)"/i
          )?.[1];

          const result = await renderToString(data.html, {
            // Stencil removes the canonical link when it's not given.
            canonicalUrl,
            prettyHtml: false,
          });

          const errors = result.diagnostics.filter(
            ({ level }) => level === 'error'
          );

          if (errors.length > 0 || !result.html) {
            throw new Error(
              `SSR of ${data.outputName} failed: ${errors
                .map(({ messageText }) => messageText)
                .join('; ')}`
            );
          }

          data.html = result.html;
          return data;
        }
      );
    });
  }
}

module.exports = { SsrWebComponentsPlugin };
