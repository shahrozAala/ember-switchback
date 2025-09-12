import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Popup', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    await render(hbs`
      <Switchback />

      <style>
        .padding-all-10 {
          padding: 10rem;
        }
      </style>

      <Frame data-test-popup-container {{style padding="all-10" margin="all-1"}}>
        <Button id="target-top">
          Top Target
        </Button>

        <Popup
          @show={{true}}
          @relativeTo="#target-top"
          @placement="top">
          <div {{style padding="all-2"}}>
            Content
          </div>
        </Popup>
      </Frame>

      <Frame {{style padding="all-10" margin="all-1"}}>
        <Button id="target-top-arrow">
          Top Target
        </Button>

        <Popup
          @show={{true}}
          @relativeTo="#target-top-arrow"
          @placement="top"
          @enableArrow={{true}}>
          <div {{style padding="all-2"}}>
            Content
          </div>
        </Popup>
      </Frame>

      <Frame {{style padding="all-10" margin="all-1"}}>
        <Button id="target-bottom-arrow">
          Bottom Target
        </Button>

        <Popup
          @show={{true}}
          @relativeTo="#target-bottom-arrow"
          @placement="bottom"
          @enableArrow={{true}}>
          <div {{style padding="all-2"}}>
            Content
          </div>
        </Popup>
      </Frame>

      <Frame {{style padding="all-10" margin="all-1"}}>
        <Button id="target-right-arrow">
          Right Target
        </Button>

        <Popup
          @show={{true}}
          @relativeTo="#target-right-arrow"
          @placement="right"
          @enableArrow={{true}}>
          <div {{style padding="all-2"}}>
            Content
          </div>
        </Popup>
      </Frame>

      <Frame {{style padding="all-10" margin="all-1"}}>
        <Button id="target-left-arrow">
          Left Target
        </Button>

        <Popup
          @show={{true}}
          @relativeTo="#target-left-arrow"
          @placement="left"
          @enableArrow={{true}}>
          <div {{style padding="all-2"}}>
            Content
          </div>
        </Popup>
      </Frame>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-popup-container]');
    assert.ok(true, 'No a11y errors found.');
  });
});
