import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Close', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    await render(hbs`
      <Frame data-test-close-container {{style padding="all-2" margin="all-1"}}>
        <Close />
      </Frame>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-close-container]');
    assert.ok(true, 'No a11y errors found.');
  });
});
