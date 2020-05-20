import Component from '@glimmer/component';

/**
 * Renders the default label for SelectTime by converting
 * seconds into a human readable label.
 *
 * @private
 */
export default class SelectTime extends Component {
  get label() {
    let date = new Date(null);
    date.setHours(0, 0, 0, 0);
    date.setSeconds(this.args.seconds);

    return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: 'numeric',
    }).format(date);
  }
}
