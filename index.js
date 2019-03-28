'use strict';
var autoprefixer = require('autoprefixer'); //eslint-disable-line node/no-unpublished-require
var postcssColorMod = require('postcss-color-mod-function'); //eslint-disable-line node/no-unpublished-require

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
        virtualModules: {
          theme: {
            fontFamily:
              '-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol;',
            brandedFontFamily:
              'Sentinel, -apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol;',
            contentBackground: 'hsl(0, 0%, 100%)',
            brand100: 'hsl(100, 63%, 92%)',
            brand200: 'hsl(103, 54%, 83%)',
            brand300: 'hsl(103, 61%, 69%)',
            brand400: 'hsl(103, 48%, 55%)',
            brand500: 'hsl(103, 50%, 43%)',
            brand600: 'hsl(103, 55%, 34%)',
            brand700: 'hsl(103, 53%, 29%)',
            brand800: 'hsl(103, 47%, 20%)',
            brand900: 'hsl(103, 39%, 14%)',
          },
        },
      },
    });

    let switchbackOptions = (includer.options && includer.options['ember-switchback']) || {};

    if (switchbackOptions.includeSentinel) {
      this.options.cssModules.headerModules.push(
        '@outdoorsyco/ember-switchback/styles/fonts/sentinel',
      );
    }

    this._super.included.apply(this, arguments);
  },
};
