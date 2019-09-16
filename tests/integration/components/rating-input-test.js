import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, focus, blur, click, settled, triggerKeyEvent } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import hbs from 'htmlbars-inline-precompile';
import a11yAudit from 'ember-a11y-testing/test-support/audit';

module('Integration | Component | Rating Input', function(hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function(assert) {
    this.set('rating', 0);

    await render(hbs`
      <Frame @padding="all-1" @margin="all-1">
        <Heading {{style margin="bottom-1"}}>Ratings</Heading>

        <RatingInput
          @value=1
          @onChange={{action (mut this.novalue)}} />

        <RatingInput
          @value=2
          @onChange={{action (mut this.novalue)}} />

        <RatingInput
          @value=3
          @onChange={{action (mut this.novalue)}} />

        <RatingInput
          @value=4
          @onChange={{action (mut this.novalue)}} />

        <RatingInput
          @value=5
          @onChange={{action (mut this.novalue)}} />

        <Heading {{style margin="top-1 bottom-3"}}>Errored</Heading>

        <RatingInput
          @value={{this.empty}}
          @onChange={{action (mut this.empty)}}
          @requirements={{hash required=true}}
          data-test-errored />

        <Heading {{style margin="y-1"}}>Focused</Heading>

        <RatingInput
          @value={{this.rating}}
          @onChange={{action (mut this.rating)}}
          data-test-focus />
      </Frame>
    `);

    focus('[data-test-errored]');

    await settled();

    focus('[data-test-focus]');

    await settled();

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');
  });

  test('Value binds and validation works', async function(assert) {
    let onChange = async function(rating) {
      this.set('rating', rating);
    };
    let onSubmit = async () => true;

    this.setProperties({
      onChange,
      onSubmit,
      rating: 0,
    });

    await render(hbs`
      <Form @onSubmit={{action this.onSubmit}} as |f|>
        <RatingInput
          @form={{f}}
          @requirements={{hash required=true}}
          @value={{this.rating}}
          @onChange={{action this.onChange}}
        />
      </Form>
    `);

    await focus('[data-test-rating-input]');
    await blur('[data-test-rating-input]');

    await settled();

    assert.dom('[data-test-input-error]').exists();

    await click('[data-test-star="1"]');
    assert.equal(this.rating, 1);

    assert.dom('[data-test-input-error]').doesNotExist();

    await click('[data-test-star="2"]');
    assert.equal(this.rating, 2);

    await click('[data-test-star="3"]');
    assert.equal(this.rating, 3);

    await click('[data-test-star="4"]');
    assert.equal(this.rating, 4);

    await click('[data-test-star="5"]');
    assert.equal(this.rating, 5);

    await click('[data-test-star="4"]');
    assert.equal(this.rating, 4);

    await click('[data-test-star="3"]');
    assert.equal(this.rating, 3);

    await click('[data-test-star="2"]');
    assert.equal(this.rating, 2);

    await click('[data-test-star="1"]');
    assert.equal(this.rating, 1);
  });

  test('Can update value via keyboard', async function(assert) {
    let onChange = async function(rating) {
      this.set('rating', rating);
    };

    this.setProperties({
      onChange,
      rating: null,
    });

    await render(hbs`
      <RatingInput
        @value={{this.rating}}
        @onChange={{action this.onChange}}
      />
    `);

    await click('[data-test-rating-input]');

    await triggerKeyEvent('[data-test-rating-input]', 'keydown', 38); /* UP */
    assert.equal(this.rating, 1);

    await triggerKeyEvent('[data-test-rating-input]', 'keydown', 39); /* RIGHT */
    assert.equal(this.rating, 2);

    await triggerKeyEvent('[data-test-rating-input]', 'keydown', 39); /* RIGHT */
    assert.equal(this.rating, 3);

    await triggerKeyEvent('[data-test-rating-input]', 'keydown', 40); /* DOWN */
    assert.equal(this.rating, 2);

    await triggerKeyEvent('[data-test-rating-input]', 'keydown', 37); /* LEFT */
    assert.equal(this.rating, 1);

    await triggerKeyEvent('[data-test-rating-input]', 'keydown', 36); /* HOME */
    assert.equal(this.rating, 1);

    await triggerKeyEvent('[data-test-rating-input]', 'keydown', 35); /* END */
    assert.equal(this.rating, 5);

    this.set('rating', 'test');

    await triggerKeyEvent('[data-test-rating-input]', 'keydown', 38); /* UP */
    assert.equal(this.rating, 1);
  });
});
