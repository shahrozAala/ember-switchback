import { min } from '@outdoorsyco/ember-switchback/validators/min';
import { module, test } from 'qunit';

module('Unit | Validators | min', function () {
  test('#min', function (assert) {
    assert.expect(7);

    assert.equal(min(), true, 'Passing no arguments it returns true');
    assert.equal(min(8), true, 'Passing one arg it returns true');
    assert.equal(min('1', 1), true, 'When values equal, min returns true');
    assert.equal(min('-1', 0), false, 'When values is negative, 0 min is not coerced to false');
    assert.equal(min('4', 5), false, 'When values is less than, min returns false');

    try {
      min('5', null);
    } catch (error) {
      assert.ok(true, 'passing null requirement throws error');
    }

    try {
      min('5', 'string');
    } catch (error) {
      assert.ok(true, 'passing text requirement throws error');
    }
  });
});
