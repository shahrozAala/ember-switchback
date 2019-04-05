import { helper } from '@ember/component/helper';
import { htmlSafe } from '@ember/string';

/**
 * TODO I thought this helper was a stock ember helper, but the outdoorsy-search
 * app throws an error so adding it for now.
 */
export function convertToHtmlSafe(params) {
  return htmlSafe(params.join(''));
}

export default helper(convertToHtmlSafe);
