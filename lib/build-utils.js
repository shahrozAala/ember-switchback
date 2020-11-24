/* eslint-env node */
'use strict';

let buildPositionalSet = function (property, key, size, options = {}) {
  let escapedKey = key.replace('.', '\\.');
  let screenPrefix = options.screen ? `${options.screen}\\:` : '';
  let symbol = options.negative ? '-' : '';

  return `
    .${property}-${screenPrefix}${symbol}all-${escapedKey} {
      ${property}: ${symbol}${size};
    }
    .${property}-${screenPrefix}${symbol}x-${escapedKey} {
      ${property}-left: ${symbol}${size};
      ${property}-right: ${symbol}${size};
    }
    .${property}-${screenPrefix}${symbol}y-${escapedKey} {
      ${property}-top: ${symbol}${size};
      ${property}-bottom: ${symbol}${size};
    }
    .${property}-${screenPrefix}${symbol}top-${escapedKey} {
      ${property}-top: ${symbol}${size};
    }
    .${property}-${screenPrefix}${symbol}right-${escapedKey} {
      ${property}-right: ${symbol}${size};
    }
    .${property}-${screenPrefix}${symbol}bottom-${escapedKey} {
      ${property}-bottom: ${symbol}${size};
    }
    .${property}-${screenPrefix}${symbol}left-${escapedKey} {
      ${property}-left: ${symbol}${size};
    }
  `;
};

module.exports = {
  buildPositionalSet: buildPositionalSet,
};
