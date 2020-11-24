import { maxlength } from '@outdoorsyco/ember-switchback/validators/maxlength';
import { module, test } from 'qunit';

module('Unit | Validators | maxlength', function () {
  test('#maxlength', function (assert) {
    assert.equal(maxlength(), true, 'Passing no arguments it returns true');
    assert.equal(maxlength(8), true, 'Passing one arg it returns true');
    assert.equal(
      maxlength('12345678', 8),
      true,
      'When values length equals maxlength returns true',
    );
    assert.equal(
      maxlength('123456789', 8),
      false,
      'When values length is greater than maxlength returns false',
    );
  });
});
