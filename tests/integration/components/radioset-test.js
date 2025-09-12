import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, focus, blur, triggerKeyEvent, click, settled } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import hbs from 'htmlbars-inline-precompile';
import a11yAudit from 'ember-a11y-testing/test-support/audit';

module('Integration | Component | Radioset', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    this.set('value', 'one');
    this.set('emptyValue', '');

    await render(hbs`
      <Frame data-test-radioset-container {{style padding="all-1" margin="all-1"}}>
        <Radioset
          @value={{this.value}}
          @onChange={{fn (mut this.value)}} as |r|>
          <r.Option @value="one">One</r.Option>
          <r.Option @value="two">Two</r.Option>
          <r.Option @value="three">Three</r.Option>
        </Radioset>

        <br>

        <Radioset
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}} as |r|>
          <r.Option @value="one">One</r.Option>
          <r.Option @value="two">Two</r.Option>
          <r.Option @value="three">Three</r.Option>
        </Radioset>

        <br>
        <br>

        <Radioset
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          @requirements={{hash required=true}} as |r|>
          <r.Option @value="one" data-option>One</r.Option>
          <r.Option @value="two">Two</r.Option>
          <r.Option @value="three">Three</r.Option>
        </Radioset>
      </Frame>
    `);

    focus('[data-option]');
    blur('[data-option]');

    await settled();

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-radioset-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Keyboard navigation works', async function (assert) {
    this.set('value', '');

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Radioset
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}
          @requirements={{hash required=true}}
          data-radioset as |r|>
          <r.Option @value="one" data-option-one>One</r.Option>
          <r.Option @value="two" data-option-two>Two</r.Option>
          <r.Option @value="three" data-option-three>Three</r.Option>
        </Radioset>
      </Frame>
    `);

    focus('[data-option-one]');
    await triggerKeyEvent('[data-option-one]', 'keydown', 40 /* Down arrow */);

    assert.dom('[data-option-two]').isFocused();

    await triggerKeyEvent('[data-option-two]', 'keydown', 40 /* Down arrow */);
    await triggerKeyEvent('[data-option-three]', 'keydown', 40 /* Down arrow */);

    assert.dom('[data-option-one]').isFocused();

    await triggerKeyEvent('[data-option-one]', 'keydown', 38 /* Up arrow */);

    assert.dom('[data-option-three]').isFocused();
  });

  test('Can update value via @onChange', async function (assert) {
    let onChangeNoAction = function () {
      return;
    };

    let onChange = function (value) {
      this.set('value', value);
    };

    this.set('value', '');
    this.set('onChange', onChangeNoAction);

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Radioset
          @value={{this.value}}
          @onChange={{action this.onChange}}
          @requirements={{hash required=true}}
          data-radioset as |r|>
          <r.Option @value="one" data-option-one>One</r.Option>
          <r.Option @value="two" data-option-two>Two</r.Option>
          <r.Option @value="three" data-option-three>Three</r.Option>
        </Radioset>
      </Frame>
    `);

    await click('[data-option-one]');

    assert.ok(this.value === '', 'Value is not updated');

    this.set('onChange', onChange);

    await click('[data-option-one]');

    assert.ok(this.value === 'one', 'Value updated via @onChange');
  });

  test('Keyboard navigation on textarea and input should not change the radioset selection', async function (assert) {
    let onChangeNoAction = function () {
      return;
    };

    this.set('value', '');
    this.set('onChange', onChangeNoAction);

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Radioset
          @value={{this.value}}
          @onChange={{action this.onChange}}
          @requirements={{hash required=true}}
          data-radioset as |r|>
          <r.Option @value="one" data-option-one>One</r.Option>
          <r.Option @value="two" data-option-two>Two</r.Option>
          <r.Option @value="three" data-option-three>Three</r.Option>
          <textarea data-test-textarea>Text Area</textarea>
          <input placeholder="an input" data-test-input>
        </Radioset>
      </Frame>

    `);

    focus('[data-option-one]');

    await triggerKeyEvent('[data-test-textarea]', 'keydown', 40 /* Down arrow */);
    await triggerKeyEvent('[data-test-input]', 'keydown', 40 /* Down arrow */);

    assert.dom('[data-option-two]').isNotFocused();
  });

  test('Validation works', async function (assert) {
    let noop = () => {};

    this.set('value', '');
    this.set('onChange', noop);
    this.set('onSubmit', noop);

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Form @onSubmit={{this.onSubmit}} as |f|>
          <Radioset
            @value={{this.value}}
            @onChange={{this.onChange}}
            @form={{f}}
            @requirements={{hash required=true}}
            data-radioset as |r|>
            <r.Option @value="one" >One</r.Option>
            <r.Option @value="two" >Two</r.Option>
            <r.Option @value="three" >Three</r.Option>
          </Radioset>
          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-test-submit>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    await click('[data-test-submit]');
    assert.dom('[data-test-input-error]').exists();
  });
});
