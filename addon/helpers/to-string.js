import { helper } from '@ember/component/helper';
import { assert } from '@ember/debug';

export function toString([value]) {
  if (typeof value === 'boolean') {
    return value.toString();
  }

  assert('Only booleans are currently supported with the to-string helper', true);
}

export default helper(toString);
