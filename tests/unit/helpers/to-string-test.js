import { toString } from '@outdoorsyco/ember-switchback/helpers/to-string';
import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';

module('Unit | Helper | to-string', function (hooks) {
  setupTest(hooks);

  test('it returns correct values', function (assert) {
    assert.equal(toString([true]), 'true');
    assert.equal(toString([false]), 'false');
    assert.equal(toString([13]), '13');
    assert.equal(toString([0]), '0');
    assert.equal(toString([null]), null);
    assert.equal(toString([undefined]), null);
  });
});
