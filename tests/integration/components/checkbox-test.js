import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, settled, click, triggerKeyEvent } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Checkbox', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    this.set('trueValue', true);
    this.set('falseValue', false);
    this.set('mixedValue', 'mixed');

    await render(hbs`
      <Frame data-test-checkbox-container {{style padding="all-1" margin="all-1"}}>
        <Heading {{style margin="bottom-1"}}>Normal</Heading>

        <Field>
          <Checkbox
            @value={{this.trueValue}}
            @disabled={{false}}
            @onChange={{fn (mut this.trueValue)}}>
            True
          </Checkbox>
        </Field>

        <Field>
          <Checkbox
            @value={{this.falseValue}}
            @onChange={{fn (mut this.falseValue)}}>
            False
          </Checkbox>
        </Field>

        <Field>
          <Checkbox
            @value={{this.mixedValue}}
            @onChange={{fn (mut this.mixedValue)}}>
            Mixed
          </Checkbox>
        </Field>

        <Heading {{style margin="y-1"}}>Disabled</Heading>

        <Field>
          <Checkbox
            @value={{this.trueValue}}
            @disabled={{true}}
            @onChange={{fn (mut this.trueValue)}}>
            True
          </Checkbox>
        </Field>

        <Field>
          <Checkbox
            @value={{this.falseValue}}
            @disabled={{true}}
            @onChange={{fn (mut this.falseValue)}}>
            False
          </Checkbox>
        </Field>

        <Field>
          <Checkbox
            @value={{this.mixedValue}}
            @disabled={{true}}
            @onChange={{fn (mut this.mixedValue)}}>
            Mixed
          </Checkbox>
        </Field>

        <Heading {{style margin="y-1"}}>Focused</Heading>

        <Field>
          <Checkbox
            @value={{this.falseValue}}
            @onChange={{fn (mut this.falseValue)}}
            @requirements={{hash required=true}}
            data-test-checkbox-focus>
            Focused
          </Checkbox>
        </Field>

        <Heading {{style margin="top-1 bottom-3"}}>Errored</Heading>

        <Field>
          <Checkbox
            @value={{this.falseValue}}
            @onChange={{fn (mut this.falseValue)}}
            @requirements={{hash required=true}}
            data-test-checkbox-errored>
            Errored
          </Checkbox>
        </Field>
      </Frame>
    `);

    document.querySelector('[data-test-checkbox-errored').focus();
    document.querySelector('[data-test-checkbox-focus').focus();

    await settled();

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-checkbox-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Can update value via click', async function (assert) {
    this.set('value', 'mixed');

    await render(hbs`
      <Frame {{style padding="all-1"}}>
        <Checkbox
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}
          data-test-checkbox>
          Label
        </Checkbox>
      </Frame>
    `);

    await click('[data-test-checkbox]');

    assert.ok(this.value === true, 'Mixed value goes to true.');

    await click('[data-test-checkbox]');

    assert.ok(this.value === false, 'True goes to false.');

    await click('[data-test-checkbox]');

    assert.ok(this.value === true, 'False goes toto true.');
  });

  test('Can update value via space', async function (assert) {
    this.set('value', 'mixed');

    await render(hbs`
      <Frame {{style padding="all-1"}}>
        <Checkbox
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}
          data-test-checkbox>
          Label
        </Checkbox>
      </Frame>
    `);

    await triggerKeyEvent('[data-test-checkbox]', 'keydown', 32 /* Space */);

    assert.ok(this.value === true, 'Mixed value goes to true.');

    await triggerKeyEvent('[data-test-checkbox]', 'keydown', 32 /* Space */);

    assert.ok(this.value === false, 'True goes to false.');

    await triggerKeyEvent('[data-test-checkbox]', 'keydown', 32 /* Space */);

    assert.ok(this.value === true, 'False goes toto true.');
  });

  test('Can update value via @onChange', async function (assert) {
    let onChangeNoAction = function () {
      return;
    };

    let onChange = function (value) {
      this.set('value', value);
    };

    this.set('value', false);
    this.set('onChange', onChangeNoAction);

    await render(hbs`
      <Frame {{style padding="all-1"}}>
        <Checkbox
          @value={{this.value}}
          @onChange={{action this.onChange}}
          data-test-checkbox>
          Label
        </Checkbox>
      </Frame>
    `);

    await click('[data-test-checkbox]');

    assert.ok(this.value === false, 'Value is not updated');

    this.set('onChange', onChange);

    await triggerKeyEvent('[data-test-checkbox]', 'keydown', 32 /* Space */);

    assert.ok(this.value === true, 'Value updated via @onChange');
  });
});
