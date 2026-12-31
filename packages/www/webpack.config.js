const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const WebpackWatchPlugin = require('webpack-watch-files-plugin').default;
const glob = require('glob');
const { indexNowKey } = require('./seo/indexNow');
const { SsrWebComponentsPlugin } = require('./ssr-web-components-plugin');
const { TemplateDataReloadPlugin } = require('./template-data-reload-plugin');
const { homeFaqPartialsDir } = require('./home-faq');

const pagesDir = `./src/pages`;
const handlebarsExtension = `handlebars`;
const pagesPattern = `**/*${handlebarsExtension}`;

const basePath = 'https://vocably.pro';

// The data the pages read as htmlWebpackPlugin.options.environment.
// TemplateDataReloadPlugin reloads it when one of these files changes.
const templateDataFiles = [
  `${__dirname}/environment.js`,
  `${__dirname}/template-options.js`,
  `${__dirname}/home-faq.js`,
];
// The same for any file added, changed or removed in these folders.
const templateDataDirectories = [homeFaqPartialsDir];
const loadTemplateData = () => ({
  ...require('./environment').environment,
  ...require('./template-options').templateOptions,
});

// The SEO search pages (/de-en/<word>-in-german.html) are rendered by
// packages/seo-backend from seo/search-data/<pair>.json. Run `npm run serve`
// there to see them in development.
const seoLanguagePairs = glob
  .sync('*.json', { cwd: `${__dirname}/seo/search-data` })
  .map((file) => file.replace(/\.json$/, ''));

module.exports = (env) => {
  const templateData = loadTemplateData();

  return {
    mode: env.production ? 'production' : 'development',
    entry: {
      main: './src/index.ts',
      search: './src/search.ts',
      grammar: './src/grammar.ts',
      ai: './src/ai.ts',
    },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          use: 'ts-loader',
          exclude: /node_modules/,
        },
        {
          test: /\.s?[ac]ss$/i,
          use: [
            MiniCssExtractPlugin.loader,
            'css-loader',
            'resolve-url-loader',
            {
              loader: 'sass-loader',
              options: {
                sassOptions: {
                  silenceDeprecations: [
                    'import',
                    'color-functions',
                    'if-function',
                    'global-builtin',
                  ],
                },
              },
            },
          ],
        },
        {
          test: /\.handlebars$/,
          use: [
            {
              loader: 'handlebars-loader',
              options: {
                partialDirs: [`${__dirname}/src/partials`],
                helperDirs: [`${__dirname}/src/helpers`],
              },
            },
          ],
        },
        { test: /\.(?:ico|gif|png|jpg|jpeg|svg)$/, type: 'asset/resource' },
      ],
    },
    resolve: {
      extensions: ['.tsx', '.ts', '.js', '.png', '.svg'],
    },
    devtool: 'source-map',
    output: {
      chunkFilename: env.production ? '[name].[contenthash].js' : '[name].js',
      filename: env.production ? '[name].[contenthash].js' : '[name].js',
      assetModuleFilename: env.production
        ? '[name].[contenthash][ext][query]'
        : '[name].[ext][query]',
    },
    plugins: [
      ...glob.sync(pagesPattern, { cwd: pagesDir }).map((handlebarsPage) => {
        const pageName = handlebarsPage.replace(`.${handlebarsExtension}`, '');
        const filename = handlebarsPage.replace(handlebarsExtension, 'html');

        let canonicalHref = basePath;

        if (filename !== 'index.html') {
          canonicalHref += `/${filename}`;
        }

        return new HtmlWebpackPlugin({
          template: `${pagesDir}/${handlebarsPage}`,
          filename: filename,
          chunks: ['main', pageName],
          canonicalHref: canonicalHref,
          inject: true,
          favicon: './src/favicon.ico',
          environment: templateData,
        });
      }),
      new SsrWebComponentsPlugin({
        // The template of the SEO search pages: packages/seo-backend renders
        // its components per page, so it reads the page before the rendering.
        keepTemplates: { 'search.html': 'search.template.html' },
      }),
      new MiniCssExtractPlugin({
        filename: env.production ? '[name].[contenthash].css' : '[name].css',
      }),
      new CopyPlugin({
        patterns: [{ from: 'src/assets', to: 'assets' }],
      }),
      new CopyPlugin({
        patterns: [{ from: 'src/robots.txt', to: 'robots.txt' }],
      }),
      new CopyPlugin({
        patterns: [{ from: 'src/llms.txt', to: 'llms.txt' }],
      }),
      new CopyPlugin({
        patterns: [
          { from: `src/${indexNowKey}.txt`, to: `${indexNowKey}.txt` },
        ],
      }),
      // Lets iOS offer passwords saved for vocably.pro in the mobile app.
      new CopyPlugin({
        patterns: [{ from: 'src/.well-known', to: '.well-known' }],
      }),
      new TemplateDataReloadPlugin({
        data: templateData,
        files: templateDataFiles,
        directories: templateDataDirectories,
        load: loadTemplateData,
      }),
      new WebpackWatchPlugin({
        files: [`${pagesDir}/${pagesPattern}`],
      }),
    ],
    devServer: {
      port: 8050,
      hot: false,
      liveReload: true,
      proxy: {
        ...Object.fromEntries(
          seoLanguagePairs.map((pair) => [
            `/${pair}/`,
            { target: 'http://127.0.0.1:8060' },
          ])
        ),
        '/app': {
          target: 'http://localhost:8030', // the other app's real port
          changeOrigin: true, // rewrites the Host header to match target
          secure: false, // set false if target uses a self-signed https cert
          ws: true, // forward websocket upgrades (needed for HMR)
        },
      },
    },
  };
};
