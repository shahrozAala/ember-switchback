import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { timeout } from 'ember-concurrency';
import { task } from 'ember-concurrency-decorators';

// BEGIN-SNIPPET fieldset-basic-usage.js
export default class FieldsetBasicUsageComponent extends Component {
  @tracked email;
  @tracked password;

  @tracked value;
  @tracked options = ['Canada', 'United Sates', 'Mexico'];

  @task
  onSubmit = function* () {
    yield timeout(1000);
    let error = new Error('Error saving form');
    error.name = 'FormSubmit';
    throw error;
  };
}
// END-SNIPPET
