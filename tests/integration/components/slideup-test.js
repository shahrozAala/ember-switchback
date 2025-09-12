import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, triggerEvent } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import { animationsSettled } from 'ember-animated/test-support';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Slideup', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    await render(hbs`
      <Switchback />
      <Frame  data-test-slideup-container @padding="all-1" @margin="all-1">
        <Heading {{style margin="top-10"}}>Open</Heading>

        <Slideup
          @show={{true}}
          @onDismiss={{fn (mut this.show) false}}>
          <div {{style padding="all-4"}}>
            Content
          </div>
        </Slideup>
      </Frame>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-slideup-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Calls onDismiss', async function (assert) {
    assert.expect(3);

    this.set('show', true);
    this.set('onDismiss', () => {
      assert.ok(true, 'onDismiss is called');
      this.set('show', false);
    });

    await render(hbs`
      <Switchback />
      <Frame @padding="all-1" @margin="all-1">
        <Heading {{style margin="top-10"}}>Open</Heading>

        <Slideup
          @show={{this.show}}
          @onDismiss={{fn this.onDismiss}}
          data-test-slideup>
          <div {{style padding="all-4"}}>
            Content
          </div>
        </Slideup>
      </Frame>
    `);

    assert.dom('[data-test-slideup]').exists('Slideup renders when show is true');

    await click('[data-test-overlay]');
    await animationsSettled();

    assert.dom('[data-test-overlay]').doesNotExist('Slideup hides when show is false');
  });

  test('Drag to dismiss works', async function (assert) {
    assert.expect(1);

    this.set('onDismiss', () => {
      assert.ok(true, 'onDismiss is called');
    });

    await render(hbs`
      <Switchback />
      <Frame @padding="all-1" @margin="all-1">
        <Heading {{style margin="top-10"}}>Open</Heading>

        <Slideup
          @show={{true}}
          @onDismiss={{fn this.onDismiss}}
          data-test-slideup>
          <div {{style padding="all-4"}}>
            Content
          </div>
        </Slideup>
      </Frame>
    `);

    await triggerEvent('[data-test-overlay]', 'touchstart');

    await triggerEvent('[data-test-overlay]', 'touchmove', {
      touches: [
        {
          clientY: 100,
        },
      ],
    });

    await triggerEvent('[data-test-overlay]', 'touchmove', {
      touches: [
        {
          clientY: 110,
        },
      ],
    });

    await triggerEvent('[data-test-overlay]', 'touchend');

    assert.dom('[data-test-overlay]').exists('Does not get dismissed on small swipe');
    await animationsSettled();

    await triggerEvent('[data-test-overlay]', 'touchstart');

    await triggerEvent('[data-test-overlay]', 'touchmove', {
      touches: [
        {
          clientY: 100,
        },
      ],
    });

    await triggerEvent('[data-test-overlay]', 'touchmove', {
      touches: [
        {
          clientY: 150,
        },
      ],
    });

    await triggerEvent('[data-test-overlay]', 'touchend');
  });
});
