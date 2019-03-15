import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Heading', function(hooks) {
  setupRenderingTest(hooks);

  test('Content renders', async function(assert) {
    await render(hbs`
      <Heading>
        template block text
      </Heading>
    `);

    assert.equal(this.element.textContent.trim(), 'template block text');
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
        @variant="no-style"
        @margin="all-1"
        data-test-heading>
        Label
      </Heading>
    `);

    assert.dom('[data-test-heading').hasAttribute('data-variant', 'no-style', '@variant');
    assert.dom('[data-test-heading').hasAttribute('data-margin', 'all-1', '@margin');
  });
});
