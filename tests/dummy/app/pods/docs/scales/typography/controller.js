import headingScales from '@outdoorsyco/ember-switchback/styles/typography';
import Controller from '@ember/controller';

export default class ColorsController extends Controller {
  get fontOptions() {
    let types = [];

    for (var key in headingScales) {
      // Only include values that are on a 100-900 scale
      if (key.slice(-3) > 0 && key.includes('font')) {
        types.push({
          level: key.slice(-3),
          size: headingScales[key].match(/(\d.[px])\w/g)[0],
          font: headingScales[key],
        });
      }
    }

    return types;
  }
}
