# Colors

To ensure a consistant visual aesthetic, Lighthouse provides five predefine color palettes composed of nine colors each:


## Color Palettes

{{#each colorSets as |set|}}
  {{#each set as |color index|}}
    {{#if (eq index 0)}}
      <h2 local-class="title">{{color.name}}</h2>
    {{/if}}
  {{/each}}

  <div local-class="color-set">
    {{#each set as |color index|}}
      <div local-class="swatch">
        <div
          local-class="color"
          style="background: {{color.hsl}}">
        </div>
        <div local-class="name">
          {{color.level}}
        </div>
      </div>
    {{/each}}
  </div>
{{/each}}


## Using in Code

To make use of these colors in your code simply import them in your css files. You can only use these colors inside css-modules files:

```css
@value gray100 from "@outdoorsyco/ember-lighthouse/styles/color";

.className {
  color: gray100;
}
```
