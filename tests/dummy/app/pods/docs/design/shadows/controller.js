import shadowPalettes from 'ember-lighthouse/styles/shadow';
import Controller from '@ember/controller';

export default class ColorsController extends Controller {
  get shadowSets() {
    let shadows = [];

    for (var key in shadowPalettes) {
      let name = key.search('inset') > -1 ? 'inset' : 'raised';
      let level = key.slice(-3);
      let shadowSet = shadows.find((item) => {
        return item[0].name === name;
      });

      if (!shadowSet) {
        shadowSet = [];
        shadows.push(shadowSet);
      }

      shadowSet.push({
        name: name,
        level: level,
        boxShadow: shadowPalettes[key]
      });
    }

    return shadows;
  }
}
