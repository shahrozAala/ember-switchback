'use strict';
var autoprefixer = require('autoprefixer'); //eslint-disable-line node/no-unpublished-require
var postcssColorMod = require('postcss-color-mod-function'); //eslint-disable-line node/no-unpublished-require
var defaultOptions = require('./config/switchback');

module.exports = {
  name: require('./package').name,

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
          '@outdoorsyco/ember-switchback/styles/margin/margin',
          '@outdoorsyco/ember-switchback/styles/padding/padding',
        ],
        virtualModules: defaultOptions.virtualModules,
      },
    });

    let parentOptions = (includer.options && includer.options['ember-switchback']) || {};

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
};
