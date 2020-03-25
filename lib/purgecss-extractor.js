/* eslint-env node */
'use strict';

/**
 * This regex captures all text in the format of x="y". This captures
 * non-style helper arguments, but we are going to let that happen f
 * for v1.
 */
let styleTagRegex = /\s+(\w+="[\S ]+")/gm;
let matchAll = require('match-all');

module.exports = function extractor(content) {
  let styleArguments = matchAll(content, styleTagRegex).toArray();

  if (!styleArguments.length) {
    return [];
  }

  return buildSelectors(styleArguments);
};

function buildSelectors(styleArguments) {
  let pairs = styleArguments.map(value => {
    return value.replace(/"/g, '').split('=');
  });

  let selectors = [];

  pairs.forEach(pair => {
    let key = pair[0];
    let values = pair[1];
    let args = values.split(' ');

    args.forEach(arg => {
      // Escape : and . with \
      let escapedArg = arg.replace(/:/g, '/:').replace(/\./g, '\\.');
      selectors.push(`${key}-${escapedArg}`);
    });
  });

  return selectors;
}
