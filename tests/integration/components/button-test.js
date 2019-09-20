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
        <Heading {{style margin="y-1"}}>gray-secondary</Heading>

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

        <Heading {{style margin="bottom-1"}}>gray-tertiary</Heading>

        <Button @variant="gray-tertiary" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="gray-tertiary" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="gray-tertiary">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="gray-tertiary" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="gray-tertiary" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="gray-tertiary" @active={{true}}>
          Active
        </Button>

        <Button @variant="gray-tertiary" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="gray-tertiary" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="gray-tertiary" @loading={{true}}>
          Loading
        </Button>

        <Heading {{style margin="y-1"}}>brand-primary</Heading>

        <Button @variant="brand-primary" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="brand-primary" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="brand-primary">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="brand-primary" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="brand-primary" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="brand-primary" @active={{true}}>
          Active
        </Button>

        <Button @variant="brand-primary" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="brand-primary" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="brand-primary" @loading={{true}}>
          Loading
        </Button>

        <Heading {{style margin="y-1"}}>brand-secondary</Heading>

        <Button @variant="brand-secondary" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="brand-secondary" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="brand-secondary">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="brand-secondary" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="brand-secondary" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="brand-secondary" @active={{true}}>
          Active
        </Button>

        <Button @variant="brand-secondary" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="brand-secondary" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="brand-secondary" @loading={{true}}>
          Loading
        </Button>

        <Heading {{style margin="y-1"}}>brand-tertiary</Heading>

        <Button @variant="brand-tertiary" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="brand-tertiary" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="brand-tertiary">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="brand-tertiary" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="brand-tertiary" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="brand-tertiary" @active={{true}}>
          Active
        </Button>

        <Button @variant="brand-tertiary" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="brand-tertiary" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="brand-tertiary" @loading={{true}}>
          Loading
        </Button>

        <Heading {{style margin="y-1"}}>red-primary</Heading>

        <Button @variant="red-primary" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="red-primary" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="red-primary">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="red-primary" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="red-primary" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="red-primary" @active={{true}}>
          Active
        </Button>

        <Button @variant="red-primary" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="red-primary" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="red-primary" @loading={{true}}>
          Loading
        </Button>

        <Heading {{style margin="y-1"}}>red-secondary</Heading>

        <Button @variant="red-secondary" @size="tiny">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Tiny
        </Button>

        <Button @variant="red-secondary" @size="small">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Small
        </Button>

        <Button @variant="red-secondary">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Medium
        </Button>

        <Button @variant="red-secondary" @size="large">
          <svg>
            <use xlink:href="#example-icon" />
          </svg>
          Large
        </Button>

        <Button @variant="red-secondary" @disabled={{true}}>
          Disabled
        </Button>

        <Button @variant="red-secondary" @active={{true}}>
          Active
        </Button>

        <Button @variant="red-secondary" @focused={{true}}>
          Focused
        </Button>

        <Button @variant="red-secondary" @errored={{true}}>
          Errored
        </Button>

        <Button @variant="red-secondary" @loading={{true}}>
          Loading
        </Button>

        <Heading {{style margin="y-1"}}>filter-activated</Heading>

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
        @variant="brand-primary"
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

    assert.dom('button').hasAttribute('data-variant', 'brand-primary', '@variant');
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
