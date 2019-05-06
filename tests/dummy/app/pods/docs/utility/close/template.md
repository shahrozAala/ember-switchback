# Close

A button that allows you to close things such as modals and banners.

## Basic Usage

The most basic invocation looks like this:

{{docs/utility/close/basic-usage}}


## Arguments

### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs.

### position
`{string} 'top-right'`

Positions the Close button absolutely.

## Accessibility

By default the `<Close />` component has an `aria-label` with an English value that reads `Close`. This should be overridden if the language of the user is not English.
