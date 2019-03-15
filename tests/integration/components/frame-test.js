import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, triggerKeyEvent } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Frame', function(hooks) {
  setupRenderingTest(hooks);

  test('Content renders', async function(assert) {
    await render(hbs`
      <Frame>
        template block text
      </Frame>
    `);

    assert.equal(this.element.textContent.trim(), 'template block text');
  });

  test('onClick and onKeyDown works', async function(assert) {
    assert.expect(3);

    this.set('onClick', function() {
      assert.deepEqual(true, true, 'onClick function gets called.');
    });

    this.set('onKeyDown', function() {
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

    assert.dom('[data-test-frame]').hasAttribute('tabindex', '0', 'Frame can be tabbed on to.')

    await click('[data-test-frame]');
    await triggerKeyEvent('[data-test-frame]', 'keydown', 65);
  });

  test('Frame not focusable without onKeyDown action', async function(assert) {
    await render(hbs`
      <Frame
        data-test-frame>
        Label
      </Frame>
    `);

    assert.dom('[data-test-frame]').hasAttribute('tabindex', '-1', 'Frame can not be tabbed on to.')
  });

  test('Arguments get applied as data attributes', async function(assert) {
    await render(hbs`
      <Frame
        @variant="no-style"
        @margin="all-1"
        @padding="all-1"
        @highlight="left-red"
        @selected="true"
        data-test-frame>
        Label
      </Frame>
    `);

    assert.dom('[data-test-frame').hasAttribute('data-variant', 'no-style', '@variant');
    assert.dom('[data-test-frame').hasAttribute('data-margin', 'all-1', '@margin');
    assert.dom('[data-test-frame').hasAttribute('data-padding', 'all-1', '@padding');
    assert.dom('[data-test-frame').hasAttribute('data-highlight', 'left-red', '@highlight');
    assert.dom('[data-test-frame').hasAttribute('data-selected', 'true', '@selected');
  });

  test('Can override element tagName', async function(assert) {
    await render(hbs`
      <Frame @tagName="section">
        Label
      </Frame>
    `);

    assert.dom('section').exists('Can use custom tag');
  });
});
