# Select Time

A time selector that returns the seconds since midnight for a specific time.


## Basic Usage

{{docs/forms/select-time/basic-usage}}


## Customize option display

When invoked as a block component, select-time will yield the current value in seconds. This allows you to format the seconds however you want for display.

{{docs/forms/select-time/advanced-usage}}


## Arguments

### disabled
`{boolean} true |`**`false`**

Disables the select.


### errorMessages
`{object}`

An object providing custom error messages to show when validation fails.


### Increment
`{number} `**`900`**

How many seconds between each time option. Default to 15 minutes worth of seconds.

{{docs/forms/select-time/argument-increment}}


### max
`{number} `**`86400`**

The maximum seconds since midnight the user may select. Default to 24 hours worth of seconds.


### min
`{number} `**`0`**

The minimum seconds since midnight the user may select.

### onChange
`{closure-action}`

Called when the user selects an option.


### placeholder
`{string}`

The placeholder text to show when no option is selected.


### requirements
`{object}`

Object describing which validations to run on the value.


### size
`{string} '`**`medium`**`| large'`

Controls the size of the Select.


### value
`{any}`

The current option that is selected.
