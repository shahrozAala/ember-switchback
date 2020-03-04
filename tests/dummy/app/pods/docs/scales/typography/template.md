# Typography

There are nine possible font size/line height combinations you can use. 200 is used for body text while 800 and higher should only be used very selectively for high impact headings.

These type samples only concerns themselves with font, size, and line-height. Font weight, colours, etc. will get implemented via the `<Heading>`, `<Paragraph>`, and `<Text>` components.

## Type Scale

{{#each fontOptions as |type index|}}
  <div local-class="type-sample" style="font: {{type.font}}">
    {{type.level}}: ({{type.size}}) The quick brown fox jumps over the lazy dog. How vexingly quick daft zebras jump! Jived fox nymph grabs quick waltz.
  </div>
{{/each}}


## Using in Code

To make use of these font presets in your code simply import them in your css module file:

```css
@value font300 from "@outdoorsyco/ember-switchback/styles/typography";

.className {
  font: font300;
}
```


## Font Stacks

The font stack for levels 100 to 700 makes use of system fonts:

`-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol;`

To switch out the font family stack you can override the Switchback theme via the consuming app's `ember-cli-build.js`:

```js
cssModules: {
  virtualModules: {
    'theme': {
      'fontFamily': 'Comic Sans, sans-serif;'
    }
  }
```
