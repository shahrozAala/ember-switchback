import { module, test } from 'qunit';
import { percySnapshot } from 'ember-percy';
import { render, click, triggerKeyEvent } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import a11yAudit from 'ember-a11y-testing/test-support/audit';

module('Integration | Component | Counter', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    this.set('value', '2');

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Counter
          aria-label="counter"
          @value={{this.value}}
          data-test-focus />

        <br><br>

        <Counter
          aria-label="counter"
          @value={{this.value}}
          @disabled={{true}} />

        <br><br>

        <Counter
          aria-label="counter"
          @value={{this.value}}
          @min="2" />

        <br><br>

        <Counter
          aria-label="counter"
          @value={{this.value}}
          @max="2" />

        <Counter
          aria-label="counter"
          @value={{this.value}}
          @displayValue={{concat "$" this.value ".00"}} />
      </Frame>
    `);

    await click('[data-test-focus]');

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    /**
     * Axe requires aria-valuemin and aria-valuemax to be present which is
     * incorrect.
     */
    let axeOptions = {
      rules: {
        'aria-required-attr': {
          enabled: false,
        },
      },
    };

    await a11yAudit(axeOptions);
    assert.ok(true, 'No a11y errors found.');
  });

  test('It increments and decrements respecting the step value', async function (assert) {
    let onChange = async function (value) {
      this.set('value', value);
    };

    this.set('value', undefined);
    this.set('step', undefined);
    this.set('onChange', onChange);

    await render(hbs`
      <Counter
        @value={{this.value}}
        @step={{this.step}}
        @onChange={{action this.onChange}} />
    `);

    await click('[data-test-add-for]');

    assert.equal(this.value, 1);

    await click('[data-test-subtract-for]');

    assert.equal(this.value, 0);

    this.set('step', 5);

    await click('[data-test-add-for]');

    assert.equal(this.value, 5);

    await click('[data-test-subtract-for]');

    assert.equal(this.value, 0);
  });

  test("It snaps to max and won't go higher", async function (assert) {
    let onChange = async function (value) {
      this.set('value', value);
    };

    this.set('value', 20);
    this.set('onChange', onChange);

    await render(hbs`
      <Counter
        @max="10"
        @value={{this.value}}
        @onChange={{action this.onChange}} />
    `);

    await click('[data-test-subtract-for]');

    assert.equal(this.value, 10);

    await click('[data-test-add-for]');

    assert.equal(this.value, 10);
  });

  test("It snaps to min and won't go lower", async function (assert) {
    let onChange = async function (value) {
      this.set('value', value);
    };

    this.set('value', 0);
    this.set('onChange', onChange);

    await render(hbs`
      <Counter
        @min="10"
        @value={{this.value}}
        @onChange={{action this.onChange}} />
    `);

    await click('[data-test-add-for]');

    assert.equal(this.value, 10);

    await click('[data-test-subtract-for]');

    assert.equal(this.value, 10);
  });

  test('Keyboard manipulation works', async function (assert) {
    let onChange = async function (value) {
      this.set('value', value);
    };

    this.set('value', 10);
    this.set('onChange', onChange);

    await render(hbs`
      <Counter
        @min="0"
        @max="20"
        @value={{this.value}}
        @onChange={{action this.onChange}} />
    `);

    await triggerKeyEvent('[data-test-value]', 'keydown', 38); /* UP */
    await triggerKeyEvent('[data-test-value]', 'keydown', 39); /* RIGHT */

    assert.equal(this.value, 12);

    await triggerKeyEvent('[data-test-value]', 'keydown', 40); /* DOWN */
    await triggerKeyEvent('[data-test-value]', 'keydown', 37); /* LEFT */

    assert.equal(this.value, 10);

    await triggerKeyEvent('[data-test-value]', 'keydown', 36); /* HOME */

    assert.equal(this.value, 0);

    await triggerKeyEvent('[data-test-value]', 'keydown', 35); /* END */

    assert.equal(this.value, 20);
  });
});
