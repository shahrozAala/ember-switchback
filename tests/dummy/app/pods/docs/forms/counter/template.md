# Counter

A counter component.

## Basic Usage

{{docs/forms/counter/basic-usage}}


## Arguments

### disabled
`{boolean} true |`**`false`**

Disables the counter.

{{docs/forms/counter/argument-disabled}}

### displayValue
`{string}`

Overrides the value for display purposes only.

{{docs/forms/counter/argument-display-value}}

### errorMessages
`{object}`

Object providing overrides to the default error messages from the requirements.

### max
`{number}`

Maximum number the counter will increment to.

{{docs/forms/counter/argument-max}}

### min
`{number}`

Minimum number the counter will decrement to.

{{docs/forms/counter/argument-min}}

### onChange
`{closure-action}`

Responsible for updating the value.

### requirements
`{object}`

Object describing the rules this counter must be validated against.

### step
`{number}`

How much to increment or decrement the value by on each click.

{{docs/forms/counter/argument-step}}

### value
`{string}`

The value the counter should bind to.
