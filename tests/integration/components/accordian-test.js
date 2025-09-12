import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import { animationsSettled } from 'ember-animated/test-support';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Accordion', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    await render(hbs`
      <Frame {{style padding="all-1"}}>
        <Accordion data-test-accordion>
          <:title>
            1997 Airstream Flying Cloud
          </:title>
          <:subhead>
            Trailer
          </:subhead>
          <:body>
            <div {{style margin="bottom-1"}}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec luctus purus. Sed tempus eleifend tortor ut dictum. Vivamus vitae ligula nec leo bibendum eleifend.
            </div>
            <div {{style margin="bottom-1"}}>
              Donec faucibus, dui at sollicitudin porta, magna ligula laoreet nulla, eu convallis neque odio nec arcu. Praesent bibendum, mauris maximus dignissim condimentum, leo libero vulputate nibh, sed mollis nulla enim quis orci. Nam id sodales ante, sed rhoncus leo. Donec sagittis vehicula lectus non rutrum. Sed sed massa risus. Sed ultrices metus quam, consequat fringilla purus maximus eget. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </div>
            <div>
              Nam at eros ac nulla sagittis pretium. Proin id magna nec nunc vestibulum venenatis id eu urna. Quisque egestas tellus nisi, eu efficitur odio lacinia non. Nam ac ex lacinia, porttitor massa id, iaculis lacus. Maecenas vel erat enim. Nulla vitae sagittis enim.
            </div>
          </:body>
        </Accordion>
      </Frame>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-accordion]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('It can open and close', async function (assert) {
    await render(hbs`
      <Frame {{style padding="all-1"}}>
        <Accordion data-test-accordion>
          <:title>
            1997 Airstream Flying Cloud
          </:title>
          <:body>
            <div {{style margin="bottom-1"}}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec luctus purus. Sed tempus eleifend tortor ut dictum. Vivamus vitae ligula nec leo bibendum eleifend.
            </div>
            <div {{style margin="bottom-1"}}>
              Donec faucibus, dui at sollicitudin porta, magna ligula laoreet nulla, eu convallis neque odio nec arcu. Praesent bibendum, mauris maximus dignissim condimentum, leo libero vulputate nibh, sed mollis nulla enim quis orci. Nam id sodales ante, sed rhoncus leo. Donec sagittis vehicula lectus non rutrum. Sed sed massa risus. Sed ultrices metus quam, consequat fringilla purus maximus eget. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </div>
            <div>
              Nam at eros ac nulla sagittis pretium. Proin id magna nec nunc vestibulum venenatis id eu urna. Quisque egestas tellus nisi, eu efficitur odio lacinia non. Nam ac ex lacinia, porttitor massa id, iaculis lacus. Maecenas vel erat enim. Nulla vitae sagittis enim.
            </div>
          </:body>
        </Accordion>
      </Frame>
    `);

    await click('[data-test-accordion] [data-test-title]');

    assert.dom('[data-test-body]').exists({ count: 1 }, 'Content shows');

    await click('[data-test-accordion] [data-test-title]');
    await animationsSettled();

    assert.dom('[data-test-body]').doesNotExist('Content hides');
  });
});
