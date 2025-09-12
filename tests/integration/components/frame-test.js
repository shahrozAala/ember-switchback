import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, triggerKeyEvent, getRootElement } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Frame', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    getRootElement().setAttribute('tabIndex', '0');
    await render(hbs`
      <div data-test-frame-container>
        <Frame>
          default
        </Frame>

        <br>

        <Frame
          @highlight="left-red"
          {{style padding="all-1"}}>
          left-red<br>
          padding=all-1
        </Frame>

        <br>

        <Frame
          @highlight="left-green"
          {{style margin="all-1"}}>
          left-green<br>
          margin=all-1
        </Frame>

        <br>

        <Frame
          @highlight="left-orange">
          left-orange
        </Frame>

        <br>

        <Frame
          @highlight="left-blue">
          left-blue
        </Frame>

        <br>

        <Frame
          @highlight="top-red">
          top-red
        </Frame>

        <br>

        <Frame
          @highlight="top-green">
          top-green
        </Frame>

        <br>

        <Frame
          @highlight="top-orange">
          top-orange
        </Frame>

        <br>

        <Frame
          @highlight="top-blue">
          top-blue
        </Frame>

        <br>

        <Frame
          @selected={{true}}>
          Selected
        </Frame>
      </div>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-frame-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Content renders', async function (assert) {
    await render(hbs`
      <Frame
        data-test-frame>
        default
      </Frame>
    `);

    assert.dom('[data-test-frame]').hasText('default');
  });

  test('onClick and onKeyDown works', async function (assert) {
    assert.expect(3);

    this.set('onClick', () => {
      assert.deepEqual(true, true, 'onClick function gets called.');
    });

    this.set('onKeyDown', () => {
      assert.deepEqual(true, true, 'onKeyDown function gets called.');
    });

    await render(hbs`
      <Frame
        @onClick={{action onClick}}
        @onKeyDown={{action onKeyDown}}
        data-test-frame>
        Label
      </Frame>
    `);

    assert.dom('[data-test-frame]').hasAttribute('tabindex', '0', 'Frame can be tabbed on to.');

    await click('[data-test-frame]');
    await triggerKeyEvent('[data-test-frame]', 'keydown', 65 /* a */);
  });

  test('Frame not focusable without onKeyDown action', async function (assert) {
    await render(hbs`
      <Frame
        data-test-frame>
        Label
      </Frame>
    `);

    assert
      .dom('[data-test-frame]')
      .hasAttribute('tabindex', '-1', 'Frame can not be tabbed on to.');
  });

  test('Arguments get applied as data attributes', async function (assert) {
    await render(hbs`
      <Frame
        @variant="no-style"
        @highlight="left-red"
        @selected="true"
        data-test-frame
        {{style
          padding="all-1"
          margin="all-1"}}>
        Label
      </Frame>
    `);

    assert.dom('[data-test-frame').hasAttribute('data-variant', 'no-style', '@variant');
    assert.dom('[data-test-frame').hasAttribute('data-highlight', 'left-red', '@highlight');
    assert.dom('[data-test-frame').hasAttribute('data-selected', 'true', '@selected');
  });

  test('Can override element tagName', async function (assert) {
    await render(hbs`
      <Frame @tagName="section">
        Label
      </Frame>
    `);

    assert.dom('section').exists('Can use custom tag');
  });
});
