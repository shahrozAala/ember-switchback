import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | button', function(hooks) {
  setupRenderingTest(hooks);

  test('Content renders', async function(assert) {
    await render(hbs`
      <Button>
        template block text
      </Button>
    `);

    assert.equal(this.element.textContent.trim(), 'template block text');
  });

  test('Arguments get applied as data attributes', async function(assert) {
    await render(hbs`
      <Button
        @variant="primary"
        @size="small"
        @width="full"
        @margin="all-1"
        @disabled="true"
        @active="true"
        @focused="true"
        @errored="true"
        type="submit">
        Label
      </Button>
    `);

    assert.dom('button').hasAttribute('data-variant', 'primary', '@variant');
    assert.dom('button').hasAttribute('data-size', 'small', '@size');
    assert.dom('button').hasAttribute('data-width', 'full', '@width');
    assert.dom('button').hasAttribute('data-margin', 'all-1', '@margin');
    assert.dom('button').hasAttribute('disabled', '', '@disabled');
    assert.dom('button').hasAttribute('aria-disabled', 'true', '@disabled (ARIA)');
    assert.dom('button').hasAttribute('data-active', 'true', '@active');
    assert.dom('button').hasAttribute('data-focused', 'true', '@focused');
    assert.dom('button').hasAttribute('data-errored', 'true', '@errored');
    assert.dom('button').hasAttribute('type', 'submit', '...attributes works and overrides default attributes');
  });

  test('Loading argument disabled button and shows loading indicator', async function(assert) {
    await render(hbs`
      <Button @loading="true">
        Label
      </Button>
    `);

    assert.dom('button').hasAttribute('data-loading', 'true', 'Data-loading attribute is added');
    assert.dom('button').hasAttribute('disabled', '', 'Button is disabled when loading');
    assert.dom('button').hasAttribute('aria-disabled', 'true', 'Button is disabled when loading (ARIA)');
    assert.dom('[data-test-loading]').exists('Loading spinner is rendered')
  });

  test('Can override element tagName', async function(assert) {
    await render(hbs`
      <Button @tagName="a">
        Label
      </Button>
    `);

    assert.dom('a').exists('Can use custom tag');
  });
});
