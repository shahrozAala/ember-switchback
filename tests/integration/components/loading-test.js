import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Loading', function (hooks) {
  setupRenderingTest(hooks);

  test('It renders', async function (assert) {
    await render(hbs`
      <Loading data-test-loading-container />
    `);

    await a11yAudit('[data-test-loading-container]');
    assert.ok(true, 'No a11y errors found.');
  });
});
