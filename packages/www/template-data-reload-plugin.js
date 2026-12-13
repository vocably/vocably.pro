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
   * @param {{ data: object, files: string[], load: () => object }} options
   * `data` is the object the pages read, `files` the absolute paths of the
   * modules it comes from, and `load` builds the data again from them.
   */
  constructor({ data, files, load }) {
    this.data = data;
    this.files = files.map((file) => require.resolve(file));
    this.load = load;
  }

  apply(compiler) {
    let loadError = null;

    compiler.hooks.watchRun.tap(pluginName, () => {
      const modifiedFiles = compiler.modifiedFiles || new Set();
      if (!this.files.some((file) => modifiedFiles.has(file))) {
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
    // compilation changes, so the data files are made dependencies of it.
    // Child compilers inherit the `compilation` hook.
    compiler.hooks.compilation.tap(pluginName, (compilation) => {
      if (compilation.compiler.name === templateCompilerName) {
        compilation.fileDependencies.addAll(this.files);
      }
    });
  }
}

module.exports = { TemplateDataReloadPlugin };
