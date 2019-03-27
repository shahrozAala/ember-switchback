# Typography

There are five possible font size/weight combinations you can use. The 200 font style is used for body text while 600 and higher should only be used very selectively for high impact headings.

These type samples only concerns themselves with font, size, and line-height. Decorations, colours, etc. will get implemented via the `<Heading>` and `<Paragraph>` components.

## Type Scale

{{#each fontOptions as |type index|}}
  <div local-class="type-sample" style="font: {{type.font}}">
    {{type.level}}: The quick brown fox jumps over the lazy dog. How vexingly quick daft zebras jump! Jived fox nymph grabs quick waltz.
  </div>
{{/each}}


## Using in Code

To make use of these font presets in your code simply import them in your css module file:

```css
@value font300 from "@outdoorsyco/ember-switchback/styles/typography";

.className {
  shadow: font300;
}
```


## Font Stacks

The font stack for levels 100 to 500 makes use of system fonts:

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

The font stack for levels 600 to 700 makes use of a custom font called Sentinel:

`Sentinel, Georgia, Cambria, Times New Roman, Times, serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol;`

Sentinel is **not** loaded by default and needs to be manually enabled. You can tell switchback to load the Sentinel font files via the the consuming app's `ember-cli-build.js`:

```js
'ember-switchback': {
  includeSentinel: true
}
```
