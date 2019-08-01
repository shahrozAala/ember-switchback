# Range

A range slider component.

## Basic Usage

{{docs/forms/range/basic-usage}}


## Arguments

### disabled
`{boolean} true |`**`false`**

Disables the range slider.

{{docs/forms/range/argument-disabled}}

### max
`{number}`

Maximum number the range slider will increment to.

### maxLabel
`{string} 'Maximum'`

The accessibility label to assign to the maximum button.

### maxValue
`{number}`

The maximum value the range slider should bind to.

### min
`{number}`

Minimum number the range slider will decrement to.

### minLabel
`{string} 'Minimum'`

The accessibility label to assign to the minimum button.

### minRange
`{number} 'maxValue - minValue / steps'`

The minimum distance allowed between minValue and maxValue.

### minValue
`{number}`

The minimum value the range slider should bind to.

### onChange
`{closure-action}`

Responsible for updating the value. Gets passed an object with both the min and max values.

### steps
`{number} '30'`

The number of steps the slider has when the user is using the keyboard to manipulate the value.
