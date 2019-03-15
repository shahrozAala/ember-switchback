import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | P', function(hooks) {
  setupRenderingTest(hooks);

  test('Content renders', async function(assert) {
    await render(hbs`
      <P>
        template block text
      </P>
    `);

    assert.equal(this.element.textContent.trim(), 'template block text');
  });

  test('Arguments get applied as data attributes', async function(assert) {
    await render(hbs`
      <P
        @variant="no-style"
        @margin="all-1"
        data-test-p>
        template block text
      </P>
    `);

    assert.dom('[data-test-p').hasAttribute('data-variant', 'no-style', '@variant');
    assert.dom('[data-test-p').hasAttribute('data-margin', 'all-1', '@margin');
  });
});
