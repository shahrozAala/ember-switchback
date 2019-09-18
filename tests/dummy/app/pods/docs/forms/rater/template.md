# Rater

An input that lets the user rate something out of 5 stars.

## Basic Usage

{{docs/forms/rater/basic-usage}}

## Arguments

### value
`{number}`

Assigns a value to to the Rater. Most invocations will provide a value of 0.

### onChange
`{closure-action}`

Called when the user clicks on a star.


### requirements
`{object}`

Object describing which validations to run on the value.

{{docs/forms/rater/argument-requirements}}


### errorMessages
`{object}`

An object providing custom error messages to show when validation fails.
