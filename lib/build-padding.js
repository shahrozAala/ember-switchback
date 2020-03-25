/* eslint-env node */
'use strict';

const { buildPositionalSet } = require('./build-utils');

/**
 * Generates all the classes used by the padding argument for
 * the style helper.
 *
 * @param {object} - Switchback config file
 */
module.exports = function buildPadding(config) {
  let extraStyles = {
    0: 0,
  };
  let padding = Object.assign({}, config.theme.padding, extraStyles);
  let screens = config.theme.screens;
  let styles = '';

  // Build base version
  for (let [key, size] of Object.entries(padding)) {
    styles += buildPositionalSet('padding', key, size);
  }

  // Add screen prefix versions
  for (let [screenName, screenSize] of Object.entries(screens)) {
    let mediaStyles = '';

    for (let [key, size] of Object.entries(padding)) {
      mediaStyles += buildPositionalSet('padding', key, size, {
        screen: screenName,
      });
    }

    styles += `@media (max-width: ${screenSize}) { ${mediaStyles} }`;
  }

  return styles;
};
