# Heading

## Basic Usage

Heading separates the concept of level (h1, h2, etc.) and aesthetic. The level should be used to enhance the accessibility and SEO of the page and be purely functional.

{{docs/typography/heading/basic-usage}}


## Variants

### default

Basic heading.


## Arguments

### align
`{string} 'left | right | center'`

Utility Argument. Controls the alignment of the text.

### level
`{number|string} '1 |`**`2`**`| 3 | 4 | 5 | 6'`

Controls which `h` tag to use for accessibility and SEO purposes. Defaults to `2`. This does not affect the aesthetic of the heading.

{{docs/typography/heading/argument-level}}

### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs for detailed usage instructions.

{{docs/typography/heading/argument-margin}}

### textStyle
`{string} '`**`heading`**`'`

Sets the typographic style of the text.
