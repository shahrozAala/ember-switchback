import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Hr', function (hooks) {
  setupRenderingTest(hooks);

  test('A11y', async function (assert) {
    await render(hbs`
      <div data-test-hr-container>
        <Hr />
      </div>
    `);

    await a11yAudit('[data-test-hr-container]');
    assert.ok(true, 'No a11y errors found.');
  });
});
