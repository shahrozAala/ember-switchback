import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Helper | to-string', function (hooks) {
  setupRenderingTest(hooks);

  // TODO: Write proper tests
  test('It works', async function (assert) {
    this.set('inputValue', true);

    await render(hbs`{{to-string inputValue}}`);

    assert.equal(this.element.textContent.trim(), 'true');
  });
});
