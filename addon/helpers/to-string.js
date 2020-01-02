import { helper } from '@ember/component/helper';

export function toString([value]) {
  if (typeof value !== 'undefined' && value !== null && value.toString) {
    return value.toString();
  }
}

export default helper(toString);
