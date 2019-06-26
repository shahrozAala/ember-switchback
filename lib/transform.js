/* eslint-env node */
'use strict';

class StyleTransform {
  transform(ast) {
    let b = this.syntax.builders;

    this.syntax.traverse(ast, {
      ElementNode(node) {
        let styleModifier = findModifier(node.modifiers, 'style');

        if (!styleModifier) {
          return;
        }

        let modifierPairs = styleModifier.hash.pairs;
        let newClasses = buildClasses(modifierPairs);
        let classAttribute = findAttribute(node.attributes, 'class');

        if (!classAttribute) {
          classAttribute = b.attr('class', b.text(''));

          // TODO Add at same location as modifier was used in
          node.attributes.unshift(classAttribute);
        }

        let textNode;

        if (classAttribute.value.type === 'ConcatStatement') {
          textNode = classAttribute.value.parts.find(node => node.type === 'TextNode');
          if (!textNode) {
            textNode = b.text('');
            classAttribute.value.parts.push(textNode);
          }
        } else if (classAttribute.value.type === 'TextNode') {
          textNode = classAttribute.value;
        } else if (classAttribute.value.type === 'MustacheStatement') {
          classAttribute.value = b.concat([classAttribute.value, b.text('')]);
          textNode = classAttribute.value.parts[1];
        }

        textNode.chars = ` ${textNode.chars} ${newClasses} `;

        node.modifiers = node.modifiers.filter(modifier => {
          return modifier !== styleModifier;
        });
      },
    });

    return ast;
  }
}

function findModifier(modifiers, name) {
  if (!modifiers || !modifiers.length > 0) {
    return;
  }

  return modifiers.find(modifier => {
    return modifier.type === 'ElementModifierStatement' && modifier.path.original === name;
  });
}

function findAttribute(attributes, name) {
  return attributes.find(item => {
    return item.name === name;
  });
}

function buildClasses(pairs) {
  let classes = [];

  pairs.forEach(pair => {
    let key = pair.key;
    let values = pair.value.value;
    let args = values.split(' ');

    classes.push(`${key}-` + args.join(` ${key}-`));
  });

  return classes.join(' ');
}

module.exports = StyleTransform;
