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
          '@outdoorsyco/ember-switchback/styles/max-width',
          '@outdoorsyco/ember-switchback/styles/state-errored',
          '@outdoorsyco/ember-switchback/styles/state-focused',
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
};
