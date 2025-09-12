import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { getRootElement, render } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Badge', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    getRootElement().setAttribute('tabIndex', '0');
    await render(hbs`
      <Frame data-test-badge-container {{style padding="all-1"}}>
        <Heading {{style margin="y-1"}}>brand</Heading>

        <Badge>
          Label
        </Badge>

        <Badge @variant="brand">
          Label
        </Badge>

        <Badge @variant="gray">
          Label
        </Badge>
      </Frame>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-badge-container]');
    assert.ok(true, 'No a11y errors found.');
  });
});
