# Frame

A frame that encloses content.


## Usage

The most basic invocation create a non-interactable object and looks like this:

{{docs/layout/frame/basic-usage}}

You should use `<Frame>` any time you need to wrap some content, from error banners to selectable cards.

{{docs/layout/frame/advanced-usage}}


## Variants

### default

This is the variant used by the majority of the content.

### no-styles

Has no styling and is used to frame content inside other frames.

{{docs/layout/frame/variant-no-styles}}

### floating

{{docs/layout/frame/variant-floating}}


## Arguments

### highlight
`{string} '{color}-{location}'`

Location can be either `top` or `left`. Color can be any of the swatch colors plus the `brand` color.

{{docs/layout/frame/argument-highlight}}

### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs for detailed usage instructions.

{{docs/layout/frame/argument-margin}}

### onClick
`{closure-action}`

This enables the `data-clickable` attribute for styling by the variant.

{{docs/layout/frame/argument-onclick}}

### onKeyDown
`{closure-action}`

Event to trigger when the user presses a key while focused on the frame. If `onKeyDown` is provided the frame will become focusable in order to capture the event.

{{docs/layout/frame/argument-onkeydown}}

### padding
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds padding inside the frame. See the {{link-to "grid" "docs.scales.grid"}} docs for detailed usage instructions.

{{docs/layout/frame/argument-padding}}

### selected
`{boolean} true |`**`false`**`

Forces the frame into a selected state.

{{docs/layout/frame/argument-selected}}

### tagName
`{string} '`**`div`**`| section | a'`

Controls the tag used by the frame.

{{docs/layout/frame/argument-tag}}

### variant
`{string} '`**`default`**`| no-style'`

Sets the aesthetic style of the frame.
