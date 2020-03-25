# Shadows

Similar to colors, there is a palette of nine shadows going from small to large. One set for raising an object higher, and one set for making it look more sunken.

## Shadow Palettes

{{#each shadowSets as |set|}}
  {{#each set as |shadow index|}}
    {{#if (eq index 0)}}
      <h2 local-class="title">{{shadow.name}}</h2>
    {{/if}}
  {{/each}}

  <div local-class="shadow-set">
    {{#each set as |shadow index|}}
      <div
        local-class="swatch"
        style="box-shadow: {{shadow.boxShadow}};">
        {{shadow.level}}
      </div>
    {{/each}}
  </div>
{{/each}}


## Using in Code

To make use of these shadows in your code simply import them in your css files. You can only use these shadows inside css-modules files:

```css
@value raisedShadow200 from "@outdoorsyco/ember-switchback/styles/shadow";

.className {
  box-shadow: raisedShadow200;
}
```
