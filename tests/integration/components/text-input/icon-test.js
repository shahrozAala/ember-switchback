import { module, test } from 'qunit';
import { percySnapshot } from 'ember-percy';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import a11yAudit from 'ember-a11y-testing/test-support/audit';

module('Integration | Component | TextInput/Icon', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    await render(hbs`
      <Frame data-test-textinput-icon {{style margin="all-1" padding="all-1"}}>
        <TextInput
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}
          placeholder="Medium Input and Icon"
          aria-label="medium" as |t|>
          <t.Icon>
            <svg>
              <path d="M12 11.727A2.109 2.109 0 0 1 9.894 9.62 2.11 2.11 0 0 1 12 7.512a2.11 2.11 0 0 1 2.107 2.108A2.11 2.11 0 0 1 12 11.727m0-5.715A3.611 3.611 0 0 0 8.394 9.62 3.61 3.61 0 0 0 12 13.227a3.611 3.611 0 0 0 3.607-3.607A3.611 3.611 0 0 0 12 6.012m0 14.905C9.68 18.444 5.131 12.915 5.131 9.62c0-4.462 3.54-6.87 6.87-6.87s6.868 2.408 6.868 6.87c0 3.295-4.548 8.824-6.869 11.297M12 1.25c-4.114 0-8.369 3.13-8.369 8.37 0 4.918 7.515 12.584 7.836 12.908a.75.75 0 0 0 1.066 0c.321-.324 7.836-7.99 7.836-12.908 0-5.24-4.255-8.37-8.369-8.37" fill="currentColor" fill-rule="nonzero" />
            </svg>
          </t.Icon>
        </TextInput>

        <div {{style margin="top-2"}}>
          <TextInput
            @value={{this.value}}
            @onChange={{fn (mut this.value)}}
            @size="large"
            placeholder="Large Input and Icon"
            aria-label="large" as |t|>
            <t.Icon>
              <svg>
                <path d="M12 11.727A2.109 2.109 0 0 1 9.894 9.62 2.11 2.11 0 0 1 12 7.512a2.11 2.11 0 0 1 2.107 2.108A2.11 2.11 0 0 1 12 11.727m0-5.715A3.611 3.611 0 0 0 8.394 9.62 3.61 3.61 0 0 0 12 13.227a3.611 3.611 0 0 0 3.607-3.607A3.611 3.611 0 0 0 12 6.012m0 14.905C9.68 18.444 5.131 12.915 5.131 9.62c0-4.462 3.54-6.87 6.87-6.87s6.868 2.408 6.868 6.87c0 3.295-4.548 8.824-6.869 11.297M12 1.25c-4.114 0-8.369 3.13-8.369 8.37 0 4.918 7.515 12.584 7.836 12.908a.75.75 0 0 0 1.066 0c.321-.324 7.836-7.99 7.836-12.908 0-5.24-4.255-8.37-8.369-8.37" fill="currentColor" fill-rule="nonzero" />
              </svg>
            </t.Icon>
          </TextInput>
        </div>
      </Frame>
    `);

    assert.dom('svg').isVisible({ count: 2 });

    await percySnapshot(assert);
    assert.ok(true, 'Percy screenshot taken.');

    await a11yAudit('[data-test-textinput-icon]');
    assert.ok(true, 'No a11y errors found.');
  });
});
