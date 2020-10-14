# Button

A button that allows you to use it as a traditional button or as a link styled to look like a button.

## Basic Usage

The most basic invocation looks like this:

{{docs/buttons/button/basic-usage}}

## Including an icon

You can include an icon before the button label with an SVG.

{{docs/buttons/button/icon-usage}}


## Variants

### brand-primary

{{docs/buttons/button/variant-brand-primary}}

### brand-secondary

{{docs/buttons/button/variant-brand-secondary}}

### brand-tertiary

{{docs/buttons/button/variant-brand-tertiary}}

### green-light-secondary

{{docs/buttons/button/variant-green-light-secondary}}

### gray-secondary

{{docs/buttons/button/variant-gray-secondary}}

### gray-tertiary

{{docs/buttons/button/variant-gray-tertiary}}

### red-primary

{{docs/buttons/button/variant-red-primary}}

### red-secondary

{{docs/buttons/button/variant-red-secondary}}


## Arguments

### disabled
`{boolean} true |`**`false`**

Disables the button and prevents the action from working.

{{docs/buttons/button/argument-disabled}}

### errored
`{boolean} true |`**`false`**

Sets the button to an errored state.

{{docs/buttons/button/argument-errored}}

### focused
`{boolean} true |`**`false`**

Sets the button to a focused state.

{{docs/buttons/button/argument-focused}}

### loading
`{boolean} true |`**`false`**

Sets the button to an loading state. This also disables the button.

{{docs/buttons/button/argument-loading}}

### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs.

### shape
`{string} 'circle |`**`rectangle`**`'`

Controls the shape of the button.

{{docs/buttons/button/argument-shape}}

### size
`{string} 'small |`**`medium`**`| large'`

Controls the size of the button.

{{docs/buttons/button/argument-size}}

### tagName
`{string} '`**`button`**`| a | span'`

Controls the tag used by the button.

### variant
`{string} '`**`gray-secondary`**`'`

Sets the aesthetic style of the button.

### width
`{string} '`**`auto`**` | full'`

Utility argument. Controls how wide the button is. `auto` will grow to fit the content and `full` will be as wide as possible.

{{docs/buttons/button/argument-width}}
