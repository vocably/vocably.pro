const path = require('path');

const pluginName = 'TemplateDataReloadPlugin';

// The name of the child compiler that compiles the HtmlWebpackPlugin templates.
const templateCompilerName = 'HtmlWebpackCompiler';

/**
 * Rerenders the pages when a file the template data is read from (such as
 * template-options.js) changes in watch mode. Webpack reads its config once,
 * so the plugin requires those files again and updates, in place, the data
 * object every HtmlWebpackPlugin was given.
 */
class TemplateDataReloadPlugin {
  /**
   * @param {{ data: object, files: string[], directories?: string[], load: () => object }} options
   * `data` is the object the pages read, `files` the absolute paths of the
   * modules it comes from, `directories` the absolute paths of the folders
   * those modules read files from, and `load` builds the data again from them.
   */
  constructor({ data, files, directories = [], load }) {
    this.data = data;
    this.files = files.map((file) => require.resolve(file));
    this.directories = directories.map((directory) => path.resolve(directory));
    this.load = load;
  }

  isDataSource(changedPath) {
    return (
      this.files.includes(changedPath) ||
      this.directories.some(
        (directory) =>
          changedPath === directory ||
          changedPath.startsWith(directory + path.sep)
      )
    );
  }

  apply(compiler) {
    let loadError = null;

    compiler.hooks.watchRun.tap(pluginName, () => {
      const changedPaths = [
        ...(compiler.modifiedFiles || []),
        ...(compiler.removedFiles || []),
      ];
      if (!changedPaths.some((changed) => this.isDataSource(changed))) {
        return;
      }

      this.files.forEach((file) => delete require.cache[file]);
      try {
        const freshData = this.load();
        Object.keys(this.data).forEach((key) => delete this.data[key]);
        Object.assign(this.data, freshData);
        loadError = null;
      } catch (error) {
        // Keep the previous data until the file is fixed.
        loadError = error;
      }
    });

    compiler.hooks.thisCompilation.tap(pluginName, (compilation) => {
      if (loadError) {
        compilation.errors.push(
          new compiler.webpack.WebpackError(
            `${pluginName}: ${loadError.stack || loadError}`
          )
        );
      }
    });

    // HtmlWebpackPlugin renders a page again only when its template
    // compilation changes, so the data sources are made dependencies of it.
    // Child compilers inherit the `compilation` hook.
    compiler.hooks.compilation.tap(pluginName, (compilation) => {
      if (compilation.compiler.name === templateCompilerName) {
        compilation.fileDependencies.addAll(this.files);
        compilation.contextDependencies.addAll(this.directories);
      }
    });
  }
}

module.exports = { TemplateDataReloadPlugin };
