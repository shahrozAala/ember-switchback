'use strict';
const version = require('./package.json').version;
const writeFile = require('broccoli-file-creator');
const mergeTrees = require('broccoli-merge-trees');
const autoprefixer = require('autoprefixer');
const postcssColorMod = require('postcss-color-mod-function');
const defaultOptions = require('./config/switchback');
const buildStyles = require('./lib/build-styles');
const fs = require('fs-extra');
const path = require('path');
const Merge = require('broccoli-merge-trees');
const debugTree = require('broccoli-debug').buildDebugCallback(`ember-switchback:${this.name}`);

const buildDestinations = {
  dummy: {
    path: 'tests/dummy/app',
    type: 'app',
  },
  app: {
    path: 'app',
    type: 'app',
  },
  addon: {
    path: 'addon',
    type: 'addon',
  },
};

/*
 * Finds the host given an addon's context by climbing
 * up the parent/app hierarchy.
 *
 * @param {EmberAddon|EmberApp} context
 * @return {EmberApp} app
 */
function findHost(context) {
  var current = context;
  var app;

  // Keep iterating upward until we don't have a grandparent.
  // Has to do this grandparent check because at some point we hit the project.
  do {
    app = current.app || app;
  } while (current.parent && current.parent.parent && (current = current.parent));

  return app;
}

let purgeCssExtrator = require('./lib/purgecss-extractor');

module.exports = {
  name: require('./package').name,

  /**
   * A PurgeCss extractor for use in the consuming app. This extractor
   * will allow you to remove all the {{style}} classes not in use.
   */
  purgeCssExtractor: purgeCssExtrator,

  included(includer) {
    this.options = Object.assign({}, this.options, {
      cssModules: {
        plugins: [autoprefixer(['last 2 versions', 'ie 11']), postcssColorMod()],
        headerModules: [
          '@outdoorsyco/ember-switchback/styles/normalize',
          '@outdoorsyco/ember-switchback/styles/state-errored',
          '@outdoorsyco/ember-switchback/styles/state-focused',
        ],
        footerModules: [
          '@outdoorsyco/ember-switchback/styles/text/font',
          '@outdoorsyco/ember-switchback/styles/text/color',
          '@outdoorsyco/ember-switchback/styles/text/preset',
          '@outdoorsyco/ember-switchback/styles/text/transform',
          '@outdoorsyco/ember-switchback/styles/text/decoration',
          '@outdoorsyco/ember-switchback/styles/text/weight',
          '@outdoorsyco/ember-switchback/styles/text/align',
          '@outdoorsyco/ember-switchback/styles/border/color',
          '@outdoorsyco/ember-switchback/styles/background/color',
          '@outdoorsyco/ember-switchback/styles/background/shadow',
          '@outdoorsyco/ember-switchback/styles/border/size',
          '@outdoorsyco/ember-switchback/styles/radius/radius',
        ],
        virtualModules: defaultOptions.virtualModules,
      },
    });

    let hostApp = findHost(this);
    let parentOptions = (hostApp.options && hostApp.options['ember-switchback']) || {};

    if (parentOptions.virtualModules && parentOptions.virtualModules.theme) {
      this.options.cssModules.virtualModules.theme = Object.assign(
        {},
        defaultOptions.virtualModules.theme,
        parentOptions.virtualModules.theme,
      );
    }

    this.setupStyleBuildProcess(includer);

    this.import('vendor/@outdoorsyco/ember-switchback/register-version.js');

    this._super.included.apply(this, arguments);
  },

  setupPreprocessorRegistry(type, registry) {
    registry.add('htmlbars-ast-plugin', {
      name: 'switchback-transform',
      plugin: require('./lib/transform'),

      baseDir() {
        return __dirname;
      },
    });
  },

  treeForAddonTemplates(type, tree) {
    return debugTree(tree, `${type}-addon-template-tree`);
  },

  preprocessTree(type, tree) {
    return debugTree(tree, `${type}-preprocess-tree`);
  },

  postprocessTree(type, tree) {
    return debugTree(tree, `${type}-postprocess-tree`);
  },

  treeForVendor() {
    const content = `Ember.libraries.register('Switchback', '${version}');`;
    const registerVersionTree = writeFile(
      '@outdoorsyco/ember-switchback/register-version.js',
      content,
    );

    return debugTree(mergeTrees([registerVersionTree]), 'tree-for-vendor');
  },

  treeForStyles(tree) {
    let trees = tree ? [tree] : [];

    if (this.projectType === 'app') {
      trees.push(buildStyles(this));
    }

    let mergedTrees = debugTree(new Merge(trees), 'tree-for-styles');

    return this._super.treeForStyles(mergedTrees);
  },

  setupStyleBuildProcess(includer) {
    let buildTarget;

    if (!includer.root && fs.existsSync(this.project.root + '/app/switchback')) {
      buildTarget = 'app';
    } else if (fs.existsSync(includer.root + '/addon/switchback')) {
      buildTarget = 'addon';
    } else if (
      includer.name === 'dummy' &&
      fs.existsSync(process.cwd() + '/tests/dummy/app/switchback')
    ) {
      buildTarget = 'dummy';
    }

    if (!buildTarget) {
      this.ui.writeWarnLine(
        `Unable to process Switchback styles for ${includer.name}. Are you missing your switchback/config.js file?`,
      );
      return;
    }

    let buildConfig = buildDestinations[buildTarget];

    this.projectType = buildConfig.type;
    this.appPath = this.getInputPath(this.parent.root, buildConfig.path);
    this.switchbackPath = this.root;

    if (!this.appPath) {
      return;
    }

    let defaultConfig = require('./lib/default-config');
    let includerConfig = require(path.join(this.appPath, 'switchback/config.js'));
    this.switchbackConfig = Object.assign({}, defaultConfig, includerConfig);
  },

  getInputPath(root, appPath) {
    if (typeof appPath !== 'string') {
      this.ui.writeWarnLine('Unable to process Switchback styles for a non-string tree');
      return;
    }

    let fullPath = path.join(root, appPath);

    if (fs.existsSync(path.join(fullPath, 'switchback/config.js'))) {
      return fullPath;
    }
  },
};
