import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, settled, click, triggerKeyEvent } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Toggle', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    this.set('trueValue', true);
    this.set('falseValue', false);
    this.set('nonbooleanValue', 'foo');

    await render(hbs`
      <Frame data-test-toggle-container {{style padding="all-1" margin="all-1"}}>
        <Toggle @value={{this.trueValue}}>
          True
        </Toggle>
        <Toggle @value={{this.falseValue}}>
          False
        </Toggle>
        <Toggle @value={{this.nonbooleanValue}}>
          Non-Boolean
        </Toggle>
        <Toggle
          @value={{this.trueValue}}
          @disabled={{true}}>
          Disabled with a true value
        </Toggle>
        <Toggle
          @value={{this.falseValue}}
          @disabled={{true}}>
          Disabled with a false value
        </Toggle>
        <Toggle
          @value={{this.falseValue}}
          @reverseLayout={{true}}>
          Left aligned label
        </Toggle>

        <br><br><br>

        <Toggle
          @value={{this.falseValue}}
          @requirements={{hash required=true}}
          data-test-toggle-errored>
          Errored
        </Toggle>
      </Frame>
    `);

    document.querySelectorAll('[data-test-toggle-errored] [data-test-toggle]')[0].focus();
    document.querySelectorAll('[data-test-toggle-errored] [data-test-toggle]')[0].blur();

    await settled();

    percySnapshot(assert);
    assert.ok(true, 'Percy screenshot taken.');

    await a11yAudit('[data-test-toggle-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Can update value via click', async function (assert) {
    this.set('value', 'foo');

    await render(hbs`
      <Frame {{style padding="all-1"}}>
        <Toggle
        @value={{this.value}}
        @onChange={{fn (mut this.value)}}>
          Label
        </Toggle>
      </Frame>
    `);

    await click('[data-test-toggle]');

    assert.ok(this.value === true, 'Non-boolean value is false and goes to true.');

    await click('[data-test-toggle]');

    assert.ok(this.value === false, 'True goes to false.');

    await click('[data-test-toggle]');

    assert.ok(this.value === true, 'False goes to true.');
  });

  test('Can update value via space', async function (assert) {
    this.set('value', 'foo');

    await render(hbs`
      <Frame {{style padding="all-1"}}>
        <Toggle
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}>
          Label
        </Toggle>
      </Frame>
    `);

    await triggerKeyEvent('[data-test-toggle]', 'keydown', 32 /* Space */);

    assert.ok(this.value === true, 'Non-boolean value is false and goes to true.');

    await triggerKeyEvent('[data-test-toggle]', 'keydown', 32 /* Space */);

    assert.ok(this.value === false, 'True goes to false.');

    await triggerKeyEvent('[data-test-toggle]', 'keydown', 32 /* Space */);

    assert.ok(this.value === true, 'False goes toto true.');
  });

  test('Calls the onChange action with the correct value', async function (assert) {
    assert.expect(1);

    this.set('value', 'false');

    this.set('onChange', function (value) {
      assert.ok(value === true, 'onChange called with opposite of initial value.');
    });

    await render(hbs`
      <Frame {{style padding="all-1"}}>
        <Toggle
          @value={{this.value}}
          @onChange={{action onChange}}>
          Label
        </Toggle>
      </Frame>
    `);

    await click('[data-test-toggle]');
  });

  test('Disabled is disabled', async function (assert) {
    assert.expect(1);

    this.set('value', false);
    this.set('disabled', true);

    // expect the disabled toggle to not call the onChange action. Error if it does.
    this.set('onChange', function (value) {
      assert.ok(value === true, 'this assert should not be called');
    });

    await render(hbs`
      <Frame {{style padding="all-1"}}>
        <Toggle
          @value={{this.value}}
          @disabled={{this.disabled}}
          @onChange={{action onChange}}>
          Label
        </Toggle>
      </Frame>
    `);

    await click('[data-test-toggle]');

    assert.ok(this.value === false, 'Value was correctly not updated.');
  });
});
