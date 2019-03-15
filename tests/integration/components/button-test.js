import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | button', function(hooks) {
  setupRenderingTest(hooks);

  test('Content renders', async function(assert) {
    await render(hbs`
      <Button @size="small">
        Small
      </Button>

      <Button data-test-button>
        Medium
      </Button>

      <Button @size="large">
        Large
      </Button>

      <Button @disabled="true">
        Disabled
      </Button>

      <Button @active="true">
        Active
      </Button>

      <Button @focused="true">
        Focused
      </Button>

      <Button @errored="true">
        Errored
      </Button>

      <Button @loading="true">
        Loading
      </Button>

      <br><br>

      <Button @variant="primary" @size="small">
        Small
      </Button>

      <Button @variant="primary">
        Medium
      </Button>

      <Button @variant="primary" @size="large">
        Large
      </Button>

      <Button @variant="primary" @disabled="true">
        Disabled
      </Button>

      <Button @variant="primary" @active="true">
        Active
      </Button>

      <Button @variant="primary" @focused="true">
        Focused
      </Button>

      <Button @variant="primary" @errored="true">
        Errored
      </Button>

      <Button @variant="primary" @loading="true">
        Loading
      </Button>

      <br><br>

      <Button @variant="dangerous" @size="small">
        Small
      </Button>

      <Button @variant="dangerous">
        Medium
      </Button>

      <Button @variant="dangerous" @size="large">
        Large
      </Button>

      <Button @variant="dangerous" @disabled="true">
        Disabled
      </Button>

      <Button @variant="dangerous" @active="true">
        Active
      </Button>

      <Button @variant="dangerous" @focused="true">
        Focused
      </Button>

      <Button @variant="dangerous" @errored="true">
        Errored
      </Button>

      <Button @variant="dangerous" @loading="true">
        Loading
      </Button>
    `);

    await this.pauseTest()
    assert.equal(this.element.textContent.trim(), 'medium');

    percySnapshot('Button');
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
        type="submit"
        data-test-button>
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
      <Button @loading="true" data-test-button>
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
