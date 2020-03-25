/* eslint-env node */
'use strict';

const { buildPositionalSet } = require('./build-utils');

/**
 * Generates all the classes used by the padding argument for
 * the style helper.
 *
 * @param {object} - Switchback config file
 */
module.exports = function buildMargin(config) {
  let extraStyles = {
    auto: 'auto',
    0: 0,
  };
  let margin = Object.assign({}, config.theme.margin, extraStyles);
  let screens = config.theme.screens;
  let styles = '';

  // Build base version
  for (let [key, size] of Object.entries(margin)) {
    styles += buildPositionalSet('margin', key, size);
    styles += buildPositionalSet('margin', key, size, {
      negative: true,
    });
  }

  // Add screen prefix versions
  for (let [screenName, screenSize] of Object.entries(screens)) {
    let mediaStyles = '';

    for (let [key, size] of Object.entries(margin)) {
      mediaStyles += buildPositionalSet('margin', key, size, {
        screen: screenName,
      });
      mediaStyles += buildPositionalSet('margin', key, size, {
        screen: screenName,
        negative: true,
      });
    }

    styles += `@media (max-width: ${screenSize}) { ${mediaStyles} }`;
  }

  return styles;
};
