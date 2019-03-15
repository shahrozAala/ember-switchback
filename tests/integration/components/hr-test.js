import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Hr', function(hooks) {
  setupRenderingTest(hooks);

  test('It renders', async function(assert) {
    await render(hbs`
      <Hr />
    `);

    assert.dom('hr').exists('It renders');
  });

  test('Arguments get applied as data attributes', async function(assert) {
    await render(hbs`
      <Hr
        @variant="no-style"
        @margin="all-1"
        data-test-hr />
    `);

    assert.dom('[data-test-hr').hasAttribute('data-variant', 'no-style', '@variant');
    assert.dom('[data-test-hr').hasAttribute('data-margin', 'all-1', '@margin');
  });
});
