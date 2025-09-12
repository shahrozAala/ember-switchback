import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, getRootElement } from '@ember/test-helpers';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Heading', function (hooks) {
  setupRenderingTest(hooks);

  test('A11y', async function (assert) {
    getRootElement().setAttribute('tabIndex', '0');
    await render(hbs`
      <Heading data-test-heading-container>
        template block text
      </Heading>
    `);

    await a11yAudit('[data-test-heading-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Can set heading level', async function (assert) {
    await render(hbs`
      <Heading @level="1">
        template block text
      </Heading>
    `);

    assert.dom('h1').exists('H1 tag used');
  });
});
