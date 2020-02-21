'use strict';
const version = require('./package.json').version;
const writeFile = require('broccoli-file-creator');
const mergeTrees = require('broccoli-merge-trees');
const autoprefixer = require('autoprefixer');
const postcssColorMod = require('postcss-color-mod-function');
const defaultOptions = require('./config/switchback');

const BroccoliDebug = require('broccoli-debug');
const debugTree = BroccoliDebug.buildDebugCallback(`ember-switchback:${this.name}`);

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

module.exports = {
  name: require('./package').name,

  included() {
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
          '@outdoorsyco/ember-switchback/styles/margin/margin',
          '@outdoorsyco/ember-switchback/styles/padding/padding',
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

    if (parentOptions.includeSentinel) {
      this.options.cssModules.headerModules.push(
        '@outdoorsyco/ember-switchback/styles/fonts/sentinel',
      );
    }

    if (parentOptions.virtualModules && parentOptions.virtualModules.theme) {
      this.options.cssModules.virtualModules.theme = Object.assign(
        {},
        defaultOptions.virtualModules.theme,
        parentOptions.virtualModules.theme,
      );
    }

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

  treeForVendor() {
    const content = `Ember.libraries.register('Switchback', '${version}');`;
    const registerVersionTree = writeFile(
      '@outdoorsyco/ember-switchback/register-version.js',
      content,
    );

    return debugTree(mergeTrees([registerVersionTree]), 'tree-for-vendor');
  },

  treeForStyles(tree) {
    return debugTree(mergeTrees([tree]), 'tree-for-styles');
  },
};
