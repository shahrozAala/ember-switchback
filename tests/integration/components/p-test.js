import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, getRootElement } from '@ember/test-helpers';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | P', function (hooks) {
  setupRenderingTest(hooks);

  test('A11y', async function (assert) {
    getRootElement().setAttribute('tabIndex', '0');
    await render(hbs`
      <P data-test-p-container >
        template block text
      </P>
    `);

    await a11yAudit('[data-test-p-container]');
    assert.ok(true, 'No a11y errors found.');
  });
});
