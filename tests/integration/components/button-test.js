import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Button', function(hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function(assert) {
    await render(hbs`
      <svg xmlns="http://www.w3.org/2000/svg" style="display: none;">
        <symbol id="example-icon" viewBox="0 0 448 512">
          <path fill="currentColor" d="M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z"></path>
        </symbol>
      </svg>

      <Frame @padding="all-1">
        <Button @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button>
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @disabled={{true}}>
          Disabled
        </Button>

        <Button @active={{true}}>
          Active
        </Button>

        <Button @focused={{true}}>
          Focused
        </Button>

        <Button @errored={{true}}>
          Errored
        </Button>

        <Button @loading={{true}}>
          Loading
        </Button>

        <br><br>

        <Button @variant="primary" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="primary" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="primary">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="primary" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="primary" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="primary" @active={{true}}>
          Active
        </Button>

        <Button @variant="primary" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="primary" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="primary" @loading={{true}}>
          Loading
        </Button>

        <br><br>

        <Button @variant="dangerous" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="dangerous" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="dangerous">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="dangerous" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="dangerous" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="dangerous" @active={{true}}>
          Active
        </Button>

        <Button @variant="dangerous" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="dangerous" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="dangerous" @loading={{true}}>
          Loading
        </Button>

        <br><br>

        <Button @variant="red" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="red" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="red">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="red" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="red" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="red" @active={{true}}>
          Active
        </Button>

        <Button @variant="red" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="red" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="red" @loading={{true}}>
          Loading
        </Button>

        <br><br>

        <Button @variant="text" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="text" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="text">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="text" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="text" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="text" @active={{true}}>
          Active
        </Button>

        <Button @variant="text" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="text" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="text" @loading={{true}}>
          Loading
        </Button>

        <br><br>

        <Button @variant="filter-activated" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>
      </Frame>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');
  });

  test('Content renders', async function(assert) {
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

  test('Arguments get applied as data attributes', async function(assert) {
    await render(hbs`
      <Button
        @variant="primary"
        @size="small"
        @width="full"
        @margin="all-1"
        @disabled={{true}}
        @active={{true}}
        @focused={{true}}
        @errored={{true}}
        @type="submit"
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
    assert.dom('button').hasAttribute('type', 'submit', '@type');
  });

  test('Loading argument disabled button and shows loading indicator', async function(assert) {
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

  test('Can override element tagName', async function(assert) {
    await render(hbs`
      <Button @tagName="a">
        Label
      </Button>
    `);

    assert.dom('a').exists('Can use custom tag');
  });
});
