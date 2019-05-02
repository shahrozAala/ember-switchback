import Service from '@ember/service';
import { getOwner } from '@ember/application';

export default class SwitchbackService extends Service {
  get intl() {
    return getOwner(this).lookup('service:intl');
  }
}
