import { module, test } from 'qunit';
import { percySnapshot } from 'ember-percy';
import { render, triggerKeyEvent } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import {
  moveMinToPercent,
  moveMaxToPercent,
} from '@outdoorsyco/ember-switchback/test-support/helpers/range';

module('Integration | Component | Range', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    let onChange = async function (value) {
      this.set('minValue', value.min);
      this.set('maxValue', value.max);
    };

    this.set('min', '10');
    this.set('minValue', 15);
    this.set('max', '110');
    this.set('maxValue', 90);
    this.set('onChange', onChange);

    await render(hbs`
      <Frame data-test-range-container {{style padding="all-2" margin="all-1"}}>
        <Heading {{style margin="bottom-1"}}>Normal</Heading>

        <Range
          @minValue={{this.minValue}}
          @maxValue={{this.maxValue}}
          @min={{this.min}}
          @max={{this.max}}
          @minLabel="Minimum price"
          @maxLabel="Maximum price"
          @onChange={{action this.onChange}} />

        <Heading {{style margin="y-1"}}>Disabled</Heading>

        <Range
          @minValue={{this.minValue}}
          @maxValue={{this.maxValue}}
          @disabled={{true}}
          @min={{this.min}}
          @max={{this.max}}
          @minLabel="Minimum price"
          @maxLabel="Maximum price"
          @onChange={{action this.onChange}} />
      </Frame>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-range-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Max knob works via mouse', async function (assert) {
    let onChange = async function (value) {
      this.set('minValue', value.min);
      this.set('maxValue', value.max);
    };

    this.set('min', '0');
    this.set('minValue', 50);
    this.set('max', '100');
    this.set('maxValue', 100);
    this.set('onChange', onChange);

    await render(hbs`
    {{this.minValue}} | {{this.maxValue}}
      <Range
        @minValue={{this.minValue}}
        @maxValue={{this.maxValue}}
        @min={{this.min}}
        @max={{this.max}}
        @steps="20"
        @minRange="5"
        @onChange={{action this.onChange}}
        data-test-range />
    `);

    // Drag to far left and make sure max knob doesn't go too far
    await moveMaxToPercent('[data-test-range]', 0);

    assert.equal(this.minValue, 0);
    assert.equal(this.maxValue, 5);

    // Drag to far right and make sure max knob updates value and min knob stays put
    await moveMaxToPercent('[data-test-range]', 100);

    assert.equal(this.minValue, 0);
    assert.equal(this.maxValue, 100);
  });

  test('Min knob works via mouse', async function (assert) {
    let onChange = async function (value) {
      this.set('minValue', value.min);
      this.set('maxValue', value.max);
    };

    this.set('min', '0');
    this.set('minValue', 0);
    this.set('max', '100');
    this.set('maxValue', 20);
    this.set('onChange', onChange);

    await render(hbs`
    {{this.minValue}} | {{this.maxValue}}
      <Range
        @minValue={{this.minValue}}
        @maxValue={{this.maxValue}}
        @min={{this.min}}
        @max={{this.max}}
        @steps="20"
        @minRange="5"
        @onChange={{action this.onChange}}
        data-test-range />
    `);

    // Drag all the way to right end and make sure min knob doesn't go too far
    await moveMinToPercent('[data-test-range]', 100);

    assert.equal(this.minValue, 95);
    assert.equal(this.maxValue, 100);

    // Drag all the way to left end and make sure min knob doesn't go too far
    // and max knob stays put
    await moveMinToPercent('[data-test-range]', 0);

    assert.equal(this.minValue, 0);
    assert.equal(this.maxValue, 100);
  });

  test('Max knob works via keyboard', async function (assert) {
    let onChange = async function (value) {
      this.set('minValue', value.min);
      this.set('maxValue', value.max);
    };

    this.set('min', '10');
    this.set('minValue', 15);
    this.set('max', '110');
    this.set('maxValue', 90);
    this.set('onChange', onChange);

    await render(hbs`
    {{this.minValue}} | {{this.maxValue}}
      <Range
        @minValue={{this.minValue}}
        @maxValue={{this.maxValue}}
        @min={{this.min}}
        @max={{this.max}}
        @steps="20"
        @minRange="5"
        @onChange={{action this.onChange}} />
    `);

    await triggerKeyEvent('[data-test-max]', 'keydown', 38); /* UP */
    await triggerKeyEvent('[data-test-max]', 'keydown', 39); /* RIGHT */

    assert.equal(this.maxValue, 100);
    assert.equal(this.minValue, 15);

    await triggerKeyEvent('[data-test-max]', 'keydown', 40); /* DOWN */
    await triggerKeyEvent('[data-test-max]', 'keydown', 37); /* LEFT */

    assert.equal(this.maxValue, 90);
    assert.equal(this.minValue, 15);

    await triggerKeyEvent('[data-test-max]', 'keydown', 36); /* HOME */

    assert.equal(this.maxValue, 15);
    assert.equal(this.minValue, 10);

    await triggerKeyEvent('[data-test-max]', 'keydown', 35); /* END */

    assert.equal(this.maxValue, 110);
    assert.equal(this.minValue, 10);
  });

  test('Min knob works via keyboard', async function (assert) {
    let onChange = async function (value) {
      this.set('minValue', value.min);
      this.set('maxValue', value.max);
    };

    this.set('min', '10');
    this.set('minValue', 15);
    this.set('max', '110');
    this.set('maxValue', 90);
    this.set('onChange', onChange);

    await render(hbs`
    {{this.minValue}} | {{this.maxValue}}
      <Range
        @minValue={{this.minValue}}
        @maxValue={{this.maxValue}}
        @min={{this.min}}
        @max={{this.max}}
        @steps="20"
        @minRange="5"
        @onChange={{action this.onChange}} />
    `);

    await triggerKeyEvent('[data-test-min]', 'keydown', 38); /* UP */
    await triggerKeyEvent('[data-test-min]', 'keydown', 39); /* RIGHT */

    assert.equal(this.maxValue, 90);
    assert.equal(this.minValue, 25);

    await triggerKeyEvent('[data-test-min]', 'keydown', 40); /* DOWN */
    await triggerKeyEvent('[data-test-min]', 'keydown', 37); /* LEFT */

    assert.equal(this.maxValue, 90);
    assert.equal(this.minValue, 15);

    await triggerKeyEvent('[data-test-min]', 'keydown', 36); /* HOME */

    assert.equal(this.maxValue, 90);
    assert.equal(this.minValue, 10);

    await triggerKeyEvent('[data-test-min]', 'keydown', 35); /* END */

    assert.equal(this.maxValue, 110);
    assert.equal(this.minValue, 105);
  });
});
