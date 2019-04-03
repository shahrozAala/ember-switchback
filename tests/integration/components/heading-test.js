import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Heading', function(hooks) {
  setupRenderingTest(hooks);

  test('A11y', async function(assert) {
    await render(hbs`
      <Heading>
        template block text
      </Heading>
    `);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');
  });

  test('Can set heading level', async function(assert) {
    await render(hbs`
      <Heading @level="1">
        template block text
      </Heading>
    `);

    assert.dom('h1').exists('H1 tag used');
  });

  test('Arguments get applied as data attributes', async function(assert) {
    await render(hbs`
      <Heading
        @textStyle="no-style"
        @margin="all-1"
        data-test-heading>
        Label
      </Heading>
    `);

    assert.dom('[data-test-heading').hasAttribute('data-text-style', 'no-style', '@textStyle');
    assert.dom('[data-test-heading').hasAttribute('data-margin', 'all-1', '@margin');
  });
});
