import { module, test } from 'qunit';
import { percySnapshot } from 'ember-percy';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, waitFor } from '@ember/test-helpers';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import { setupAnimationTest } from 'ember-animated/test-support';

module('Integration | Component | Form', function (hooks) {
  setupRenderingTest(hooks);
  setupAnimationTest(hooks);

  test('Percy and a11y', async function (assert) {
    let onSubmit = async function () {
      let error = new Error('Error saving form');
      error.name = 'FormSubmit';
      throw error;
    };

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame data-test-form-container {{style padding="all-1" margin="all-1"}}>
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name">Name</Label>
            <TextInput
              @id="name"
              @value={{this.name}}
              @onChange={{fn (mut this.name)}}
              @form={{f}}
              @requirements={{hash required=true}}
              {{style margin="bottom-1"}} />
          </Field>

          <Field>
            <Label for="email">Email</Label>
            <Instructions>We will never spam you, we promise.</Instructions>
            <TextInput
              @id="email"
              @value={{this.email}}
              @onChange={{fn (mut this.email)}}
              @form={{f}}
              @requirements={{hash
                required=true
                email=true}}
              {{style margin="bottom-1"}} />
          </Field>

          <Field>
            <Checkbox
              @value={{this.terms}}
              @onChange={{fn (mut this.terms)}}
              @form={{f}}
              @requirements={{hash required=true}}>
              I agree to the terms
            </Checkbox>
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>

      <Frame {{style padding="all-1" margin="all-1"}}>
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name2">Name</Label>
            <TextInput
              @id="name2"
              @value={{this.name}}
              @onChange={{fn (mut this.name)}}
              @form={{f}}
              {{style margin="bottom-1"}} />
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button-two>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    await click('[data-submit-button-two]');
    await waitFor('[data-test-form-error]');

    await a11yAudit('[data-test-form-container]');
    assert.ok(true, 'No a11y errors found.');

    await click('[data-submit-button]');

    await a11yAudit('[data-test-form-container]');
    assert.ok(true, 'No a11y errors found post submit.');

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);
  });

  test('Validation error messages show after submit', async function (assert) {
    let onSubmit = async function () {};

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name">Name</Label>
            <TextInput
              @id="name"
              @value={{this.name}}
              @onChange={{fn (mut this.name)}}
              @form={{f}}
              @requirements={{hash required=true}}
              {{style margin="bottom-1"}} />
          </Field>

          <Field>
            <Label for="email">Email</Label>
            <Instructions>We will never spam you, we promise.</Instructions>
            <TextInput
              @id="email"
              @value={{this.email}}
              @onChange={{fn (mut this.email)}}
              @form={{f}}
              @requirements={{hash
                required=true
                email=true}}
              {{style margin="bottom-1"}} />
          </Field>

          <Field>
            <Checkbox
              @value={{this.terms}}
              @onChange={{fn (mut this.terms)}}
              @form={{f}}
              @requirements={{hash required=true}}>
              I agree to the terms
            </Checkbox>
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    await click('[data-submit-button]');

    assert.dom('[data-test-input-error]').exists({ count: 3 });
  });

  test('Error returned from onSubmit shows', async function (assert) {
    let onSubmit = async function () {
      let error = new Error('Error saving form');
      error.name = 'FormSubmit';
      throw error;
    };

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name">Name</Label>
            <TextInput
              @id="name"
              @value={{this.name}}
              @onChange={{fn (mut this.name)}}
              @form={{f}}
              {{style margin="bottom-1"}} />
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    await click('[data-submit-button]');

    assert.dom('[data-test-form-error]').hasText('Error saving form');
  });

  test('Submit button shows loading state while onSubmit is in progress', async function (assert) {
    let onSubmit = async function () {
      return new Promise(resolve => {
        setTimeout(resolve, 1000);
      });
    };

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    await click('[data-submit-button]');

    assert.dom('[data-submit-button]').hasAttribute('data-loading', 'true');
  });

  test("Disabled inputs don't stop form from submitting", async function (assert) {
    let onSubmit = async function () {
      let error = new Error('Error saving form');
      error.name = 'FormSubmit';
      throw error;
    };

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name">Name</Label>
            <TextInput
              @id="name"
              @value={{this.name}}
              @onChange={{fn (mut this.name)}}
              @requirements={{hash required=true}}
              @disabled={{true}}
              @form={{f}}
              {{style margin="bottom-1"}} />
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    await click('[data-submit-button]');

    assert.dom('[data-test-form-error]').hasText('Error saving form');
  });

  test("Inputs removed after first render don't cause errors", async function (assert) {
    let onSubmit = async function () {
      let error = new Error('Error saving form');
      error.name = 'FormSubmit';
      throw error;
    };

    this.set('onSubmit', onSubmit);
    this.set('showInput', true);
    this.set('name', '');

    await render(hbs`
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          {{#if this.showInput}}
            <Field>
              <Label for="name">Name</Label>
              <TextInput
                @id="name"
                @value={{this.name}}
                @onChange={{fn (mut this.name)}}
                @requirements={{hash required=true}}
                @form={{f}}
                {{style margin="bottom-1"}} />
            </Field>
          {{/if}}

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    this.set('showInput', false);

    await click('[data-submit-button]');

    assert.dom('[data-test-form-error]').hasText('Error saving form');
  });
});
