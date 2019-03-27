import Component from '@ember/component';
import styles from '@outdoorsyco/ember-switchback/styles/breakpoints';

export default class Button extends Component {
  get breakpoints() {
    return styles;
  }
}
