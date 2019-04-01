import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Loading', function(hooks) {
  setupRenderingTest(hooks);

  test('It renders', async function(assert) {
    await render(hbs`
      <Loading />
    `);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');
  });

  test('Arguments get applied as data attributes', async function(assert) {
    await render(hbs`
      <Loading
        @variant="no-style"
        @margin="all-1"
        data-test-loading />
    `);

    assert.dom('[data-test-loading').hasAttribute('data-variant', 'no-style', '@variant');
    assert.dom('[data-test-loading').hasAttribute('data-margin', 'all-1', '@margin');
  });
});
