import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | P', function(hooks) {
  setupRenderingTest(hooks);

  test('A11y', async function(assert) {
    await render(hbs`
      <P>
        template block text
      </P>
    `);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');
  });

  test('Arguments get applied as data attributes', async function(assert) {
    await render(hbs`
      <P
        @textStyle="no-style"
        @margin="all-1"
        data-test-p>
        template block text
      </P>
    `);

    assert.dom('[data-test-p').hasAttribute('data-text-style', 'no-style', '@textStyle');
    assert.dom('[data-test-p').hasAttribute('data-margin', 'all-1', '@margin');
  });
});
