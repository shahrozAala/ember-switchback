# Typography

There are five possible font size/weight combinations you can use. The 200 font style is used for body text. This give you access to one smaller size, and three larger ones:

## Type Scale

{{#each fontOptions as |type index|}}
  <div style="font: {{type.font}}">
    {{type.level}}: The quick brown fox jumps over the lazy dog
  </div>
{{/each}}


## Using in Code

To make use of these font presets in your code simply import them in your css module file:

```css
@value font300 from 'ember-lighthouse/styles/typography';

.className {
  shadow: font300;
}
```


## Default Font

The default font stack makes use of system fonts:

`-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol;`

To switch out the font family stack you can override the Lighthouse theme via the consuming app's `ember-cli-build.js`:

```
cssModules: {
  virtualModules: {
    "theme": {
      "fontFamily": "Comic Sans, sans-serif;"
    }
  }
```
