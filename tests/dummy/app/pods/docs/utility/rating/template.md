# Rating

Shows a five star rating that rounds to the nearest half-star.

## Basic Usage

The most basic invocation looks like this:

{{docs/utility/rating/basic-usage}}


## Accessibility

By default the `<Rating />` component has an `aria-label` with an English value that reads `{rating} stars.` This should be overridden if the language of the user is not English.

{{docs/utility/rating/aria-label}}


## Arguments

### count
`{number}`

Optionally show the total number of reviews that the `rating` is composed of.

### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs for detailed usage instructions.

### rating
`{number} '1 - 5'`

You rating you wish to show. Can be any number between 1 and 5 with as many decimal places as you want, but will get rounded to the nearest half value.

### size
`{string} 'small | medium'`

Size of the stars. Defaults to small.

{{docs/utility/rating/argument-size}}
