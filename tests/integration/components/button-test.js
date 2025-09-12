import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Button', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    await render(hbs`
      <svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
        <symbol id="example-icon" viewBox="0 0 448 512">
          <path fill="currentColor" d="M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z"></path>
        </symbol>
      </svg>

      <Frame data-test-button-container {{style padding="all-1"}}>
        {{#each (array "gray-secondary" "gray-tertiary" "brand-primary" "brand-secondary" "brand-tertiary" "red-primary" "red-secondary" "filter-activated" "green-light-secondary") as |variant|}}
          <Heading {{style margin="y-1"}}>{{variant}}</Heading>

          <Button @variant={{variant}} @size="tiny">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
            Tiny
          </Button>

          <Button @variant={{variant}} @size="small">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
            Small
          </Button>

          <Button @variant={{variant}}>
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
            Medium
          </Button>

          <Button @variant={{variant}} @size="large">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
            Large
          </Button>

          <Button @variant={{variant}} @disabled={{true}}>
            Disabled
          </Button>

          <Button @variant={{variant}} @active={{true}}>
            Active
          </Button>

          <Button @variant={{variant}} @focused={{true}}>
            Focused
          </Button>

          <Button @variant={{variant}} @errored={{true}}>
            Errored
          </Button>

          <Button @variant={{variant}} @loading={{true}}>
            Loading
          </Button>

          <Button @variant={{variant}} @shape="circle" @size="tiny" aria-label="button">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
          </Button>

          <Button @variant={{variant}} @shape="circle" @size="small" aria-label="button">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
          </Button>

          <Button @variant={{variant}} @shape="circle" aria-label="button">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
          </Button>

          <Button @variant={{variant}} @shape="circle" @size="large" aria-label="button">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
          </Button>

          <Button @variant={{variant}} @shape="circle" @disabled={{true}} aria-label="button">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
          </Button>

          <Button @variant={{variant}} @shape="circle" @active={{true}} aria-label="button">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
          </Button>

          <Button @variant={{variant}} @shape="circle" @focused={{true}} aria-label="button">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
          </Button>

          <Button @variant={{variant}} @shape="circle" @errored={{true}} aria-label="button">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
          </Button>

          <Button @variant={{variant}} @shape="circle" @loading={{true}} aria-label="button">
            <svg>
              <use xlink:href="#example-icon" />
            </svg>
          </Button>
        {{/each}}
      </Frame>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-button-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Content renders', async function (assert) {
    await render(hbs`
      <svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
        <symbol id="example-icon" viewBox="0 0 448 512">
          <path fill="currentColor" d="M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z"></path>
        </symbol>
      </svg>

      <Button data-test-button>
        <svg>
          <use xlink:href="#example-icon" />
        </svg>
        Medium
      </Button>
    `);

    assert.dom('[data-test-button]').hasText('Medium');
  });

  test('Arguments get applied as data attributes', async function (assert) {
    await render(hbs`
      <Button
        @variant="brand-primary"
        @size="small"
        @width="full"
        @disabled={{true}}
        @active={{true}}
        @focused={{true}}
        @errored={{true}}
        @type="submit"
        data-test-button
        {{style margin="all-1"}}>
        Label
      </Button>
    `);

    assert.dom('button').hasAttribute('data-variant', 'brand-primary', '@variant');
    assert.dom('button').hasAttribute('data-size', 'small', '@size');
    assert.dom('button').hasAttribute('data-width', 'full', '@width');
    assert.dom('button').hasAttribute('disabled', '', '@disabled');
    assert.dom('button').hasAttribute('aria-disabled', 'true', '@disabled (ARIA)');
    assert.dom('button').hasAttribute('data-active', 'true', '@active');
    assert.dom('button').hasAttribute('data-focused', 'true', '@focused');
    assert.dom('button').hasAttribute('data-errored', 'true', '@errored');
    assert.dom('button').hasAttribute('type', 'submit', '@type');
  });

  test('Loading argument disabled button and shows loading indicator', async function (assert) {
    await render(hbs`
      <Button @loading={{true}} data-test-button>
        Label
      </Button>
    `);

    assert.dom('button').hasAttribute('data-loading', 'true', 'Data-loading attribute is added');
    assert.dom('button').hasAttribute('disabled', '', 'Button is disabled when loading');
    assert
      .dom('button')
      .hasAttribute('aria-disabled', 'true', 'Button is disabled when loading (ARIA)');
    assert.dom('[data-test-loading]').exists('Loading spinner is rendered');
  });

  test('Can override element tagName', async function (assert) {
    await render(hbs`
      <Button @tagName="a">
        Label
      </Button>
    `);

    assert.dom('a').exists('Can use custom tag');
  });
});
