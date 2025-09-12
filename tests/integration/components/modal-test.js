import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, triggerKeyEvent, settled, waitUntil } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Modal', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    await render(hbs`
      <Switchback />
      <Modal data-test-model-container @maxWidth="30" as |m|>
        <Layout::Modal::Default @modal={{m}} as |l|>
          <l.Heading {{style margin="bottom-0.5 right-2"}}>
            Add an additional driver to your rental
          </l.Heading>

          <l.P {{style margin="bottom-1.5"}}>
            Additional drivers are allowed to drive the rental with full Outdoorsy protection coverage.
          </l.P>

          <div>
            [form goes here]
          </div>

          <l.ActionBar {{style margin="top-3"}}>
            <Button @variant="brand-primary">Add Driver</Button>
            <Button>Cancel</Button>
          </l.ActionBar>
          <l.Close />
        </Layout::Modal::Default>
      </Modal>
    `);
    // wait for any resize listeners to be done
    await settled();

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-model-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Can close with ESC, onClose gets called when modal closes', async function (assert) {
    assert.expect(1);

    this.set('onClose', function (options) {
      assert.ok(options.cancelled, 'onClose function gets called after pressing ESC.');
    });

    await render(hbs`
      <Switchback />
      <Modal @onClose={{action onClose}}>
        content
      </Modal>

      <button></button>
    `);
    // wait for any resize listeners to be done
    await settled();

    await triggerKeyEvent('[data-test-modal]', 'keydown', 27 /* ESC */);
  });

  test('Can close with click on overlay', async function (assert) {
    assert.expect(1);

    this.set('onClose', function (options) {
      assert.ok(options.cancelled, 'onClose function gets called after clicking overlay.');
    });

    await render(hbs`
      <Switchback />
      <Modal @onClose={{action onClose}}>
        content
      </Modal>
    `);
    // wait for any resize listeners to be done
    await settled();

    await click('[data-test-overlay');
  });

  test('Can close via yielded action', async function (assert) {
    assert.expect(2);

    this.set('onClose', function (options) {
      assert.ok(!options.cancelled, 'onClose function gets called after clicking overlay.');
    });

    await render(hbs`
      <Switchback />
      <Modal @onClose={{action onClose}} as |m|>
        content
        <button {{on "click" m.close}} data-test-button>Close</button>
      </Modal>
    `);
    // wait for any resize listeners to be done
    await settled();

    await click('[data-test-button]');
    await waitUntil(() => !document.querySelectorAll('[data-test-modal]').length);

    assert.dom('[data-test-modal]').doesNotExist();
  });

  test('closeOnEsc disables closing modal via clicking on overlay', async function (assert) {
    await render(hbs`
      <Switchback />
      <Modal @closeOnEsc={{false}}>
        content
      </Modal>
    `);
    // wait for any resize listeners to be done
    await settled();

    assert.dom('[data-test-overlay]').hasAttribute('data-enabled', 'false');
  });

  test('Verify binding of size (fullscreen=false)', async function (assert) {
    await render(hbs`
      <Switchback />
      <Modal @minWidth={{1}}>
        content
      </Modal>
    `);
    // wait for any resize listeners to be done
    await settled();

    assert.dom('[data-test-modal]').hasAttribute('data-fullscreen', 'false');
  });

  test('Verify binding of size (fullscreen=true)', async function (assert) {
    await render(hbs`
      <Switchback />
      <Modal @minWidth={{200}} @maxWidth={{200}}>
        <div style="width: 2000px">
          test
        </div>
      </Modal>
    `);
    // wait for any resize listeners to be done
    await settled();

    assert.dom('[data-test-modal]').hasAttribute('data-fullscreen', 'true');
  });

  test('Verify tabbing wraps around', async function (assert) {
    await render(hbs`
      <Switchback />
      <Modal>
        <button data-test-button>test</button>
        <input data-test-input />
      </Modal>

      <input />
    `);
    // wait for any resize listeners to be done
    await settled();

    document.querySelector('[data-test-input]').focus();

    await triggerKeyEvent('[data-test-modal]', 'keydown', 9 /* TAB */);

    assert.ok(document.activeElement.dataset.testButton === '', 'Focus wrapped around bottom');

    await triggerKeyEvent('[data-test-button]', 'keydown', 9 /* TAB */, { shiftKey: true });

    assert.ok(document.activeElement.dataset.testInput === '', 'Button wrapped around top');
  });
});
