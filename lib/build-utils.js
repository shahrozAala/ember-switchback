/* eslint-env node */
'use strict';

let buildPositionalSet = function(property, key, size, options = {}) {
  let escapedKey = key.replace('.', '\\.');
  let screenPrefix = options.screen ? `${options.screen}\\:` : '';
  let symbol = options.negative ? '-' : '';

  return `
    .${property}-${symbol}${screenPrefix}all-${escapedKey} {
      ${property}: ${symbol}${size};
    }
    .${property}-${symbol}${screenPrefix}x-${escapedKey} {
      ${property}-left: ${symbol}${size};
      ${property}-right: ${symbol}${size};
    }
    .${property}-${symbol}${screenPrefix}y-${escapedKey} {
      ${property}-top: ${symbol}${size};
      ${property}-bottom: ${symbol}${size};
    }
    .${property}-${symbol}${screenPrefix}top-${escapedKey} {
      ${property}-top: ${symbol}${size};
    }
    .${property}-${symbol}${screenPrefix}right-${escapedKey} {
      ${property}-right: ${symbol}${size};
    }
    .${property}-${symbol}${screenPrefix}bottom-${escapedKey} {
      ${property}-bottom: ${symbol}${size};
    }
    .${property}-${symbol}${screenPrefix}left-${escapedKey} {
      ${property}-left: ${symbol}${size};
    }
  `;
};

module.exports = {
  buildPositionalSet: buildPositionalSet,
};
