import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, triggerKeyEvent } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Modal', function(hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function(assert) {
    await render(hbs`
      <Modal @padding="all-6" @minWidth="1" as |m|>
        <Heading id={{m.labelledbyId}}>
          Heading
        </Heading>

        content
      </Modal>
    `);

    // Ensures modal is done animating in when we take screenshot
    await new Promise(resolve => setTimeout(resolve, 200));

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');
  });

  test('Can close with ESC, onClose gets called when modal closes', async function(assert) {
    assert.expect(1);

    this.set('onClose', function(options) {
      assert.ok(options.cancelled, 'onClose function gets called after pressing ESC.');
    });

    await render(hbs`
      <Modal @onClose={{action onClose}} data-test-modal>
        content
      </Modal>

      <button></button>
    `);

    await triggerKeyEvent('[data-test-modal]', 'keydown', 27 /* ESC */);
  });

  test('Can close with click on overlay', async function(assert) {
    assert.expect(1);

    this.set('onClose', function(options) {
      assert.ok(options.cancelled, 'onClose function gets called after clicking overlay.');
    });

    await render(hbs`
      <Modal @onClose={{action onClose}}>
        content
      </Modal>
    `);

    await click('[data-test-overlay');
  });

  test('Can close via yielded action', async function(assert) {
    assert.expect(2);

    this.set('onClose', function(options) {
      assert.ok(!options.cancelled, 'onClose function gets called after clicking overlay.');
    });

    await render(hbs`
      <Modal @onClose={{action onClose}} data-test-modal as |m|>
        content
        <button onclick={{m.close}} data-test-button>Close</button>
      </Modal>
    `);

    await click('[data-test-button]');

    // Ensures modal is done animating in when we take screenshot
    await new Promise(resolve => setTimeout(resolve, 300));

    assert.dom('[data-test-modal').doesNotExist();
  });

  test('closeOnEsc disables closing modal via clicking on overlay', async function(assert) {
    await render(hbs`
      <Modal @closeOnEsc={{false}} data-test-modal>
        content
      </Modal>
    `);

    assert.dom('[data-test-overlay]').hasAttribute('data-enabled', 'false');
  });

  test('Verify binding of size (fullscreen=false)', async function(assert) {
    await render(hbs`
      <Modal @minWidth={{1}} data-test-modal>
        content
      </Modal>
    `);

    assert.dom('[data-test-modal]').hasAttribute('data-fullscreen', 'false');
  });

  test('Verify binding of size (fullscreen=true)', async function(assert) {
    await render(hbs`
      <Modal @minWidth={{200}} @maxWidth={{200}} data-test-modal>
        <div style="width: 2000px">
          test
        </div>
      </Modal>
    `);

    assert.dom('[data-test-modal]').hasAttribute('data-fullscreen', 'true');
  });

  test('Verify tabbing wraps around', async function(assert) {
    await render(hbs`
      <Modal data-test-modal>
        <button data-test-button>test</button>
        <input data-test-input />
      </Modal>

      <input />
    `);

    document.querySelector('[data-test-input]').focus();

    await triggerKeyEvent('[data-test-modal]', 'keydown', 9 /* TAB */);

    assert.ok(document.activeElement.dataset.testButton === '', 'Focus wrapped around bottom');

    await triggerKeyEvent('[data-test-button]', 'keydown', 9 /* TAB */, { shiftKey: true });

    assert.ok(document.activeElement.dataset.testInput === '', 'Button wrapped around top');
  });
});
