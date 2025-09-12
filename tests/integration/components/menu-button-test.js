import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, triggerKeyEvent } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import { animationsSettled } from 'ember-animated/test-support';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Menu Button', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    this.set('action', () => {});
    this.set('options', [
      { label: 'Edit', icon: 'edit', action: this.action },
      { label: 'Duplicate', icon: 'copy', action: this.action },
      { label: 'Delete', icon: 'delete', action: this.action },
    ]);

    await render(hbs`
      <Switchback />
      <Icons />

      <style>
        .padding-all-12 {
          padding: 12rem;
        }
      </style>

      <Frame data-test-menu-button-container {{style padding="all-12" margin="all-1"}}>
        <Heading>Open</Heading>

        <MenuButton
          @options={{this.options}}
          {{style margin="bottom-1"}} as |m|>
          <m.Button
            @variant="gray-tertiary"
            aria-label="options"
            data-test-trigger>
            <svg><use xlink:href="#settings" /></svg>
          </m.Button>

          <m.Options data-test-options as |option close|>
            <m.Option {{on "click" (fn option.action close)}}>
              <svg><use xlink:href="#{{option.icon}}" /></svg>
              {{option.label}}
            </m.Option>
          </m.Options>
        </MenuButton>
      </Frame>

      <Frame {{style padding="all-10" margin="all-1"}}>
        <Heading {{style margin="bottom-1"}}>Default</Heading>

        <MenuButton
          @options={{this.options}}
          {{style margin="bottom-1"}} as |m|>
          <m.Button>
            <svg><use xlink:href="#settings" /></svg> Actions
          </m.Button>

          <m.Options as |option close|>
            <m.Option {{on "click" (fn option.action close)}}>
              <svg><use xlink:href="#{{option.icon}}" /></svg>
              {{option.label}}
            </m.Option>
          </m.Options>
        </MenuButton>
      </Frame>
    `);

    await click('[data-test-trigger]');
    await animationsSettled();

    await triggerKeyEvent('[data-test-options]', 'keydown', 40); /* DOWN */

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-menu-button-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Can select an option with mouse', async function (assert) {
    assert.expect(2);

    this.set('action', async () => {
      assert.ok(true, 'Option action is triggered');
    });

    this.set('options', [
      { label: 'one', action: this.action },
      { label: 'two', action: this.action },
      { label: 'three', action: this.action },
    ]);

    await render(hbs`
      <Switchback />
      <Frame @padding="all-1" @margin="all-1">
        <MenuButton @options={{this.options}} as |m|>
          <m.Button data-test-trigger>
            Options
          </m.Button>
          <m.Options data-test-options as |option close|>
            <m.Option {{on "click" (fn option.action close)}} data-test-option>
              {{option.label}}
            </m.Option>
          </m.Options>
        </MenuButton>
      </Frame>
    `);

    await click('[data-test-trigger]');
    await animationsSettled();

    assert.dom('[data-test-options]').exists('Popup is shown');

    await click('[data-test-option]:first-of-type');
  });

  test('Can navigate and select an option with keyboard', async function (assert) {
    assert.expect(5);

    this.set('action', async () => {
      assert.ok(true, 'Option action is triggered');
    });

    this.set('options', [
      { label: 'one', action: this.action },
      { label: 'two', action: this.action },
      { label: 'three', action: this.action },
    ]);

    await render(hbs`
      <Switchback />
      <Frame @padding="all-1" @margin="all-1">
        <MenuButton @options={{this.options}} as |m|>
          <m.Button data-test-trigger>
            Options
          </m.Button>
          <m.Options data-test-options as |option close|>
            <m.Option {{on "click" (fn option.action close)}} data-test-option>
              {{option.label}}
            </m.Option>
          </m.Options>
        </MenuButton>
      </Frame>
    `);

    await click('[data-test-trigger]');
    await animationsSettled();

    await triggerKeyEvent('[data-test-options]', 'keydown', 40); /* DOWN */

    assert.dom('[data-test-option]:nth-child(3n+1)').isFocused('First option selected');

    await triggerKeyEvent('[data-test-options]', 'keydown', 27); /* ESC */
    await animationsSettled();

    assert.dom('[data-test-options]').doesNotExist('Popup is closed on ESC');

    await click('[data-test-trigger]');
    await animationsSettled();
    await triggerKeyEvent('[data-test-options]', 'keydown', 38); /* UP */

    assert.dom('[data-test-option]:nth-child(3n+3)').hasText('three', 'Last option selected');

    await triggerKeyEvent('[data-test-options]', 'keydown', 38); /* UP */

    assert.dom('[data-test-option]:nth-child(3n+2)').hasText('two', 'Middle option selected');

    await triggerKeyEvent('[data-test-option]:nth-child(3n+2)', 'keydown', 32); /* SPACE */
  });
});
