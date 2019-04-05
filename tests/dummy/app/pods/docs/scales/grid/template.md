# Grid

The Outdoorsy grid is based on an interval of `16px`. The font-size for root element is also set to `16px` so we can define each grid interval as `1rem`. All `width`, `margin`, and `padding` measurements should thus be done via `rem` units to ensure  a consistent grid.

To allow for some spacing nuance at smaller scales three fractional uses of rems are allowed: `0.25rem`, `0.5rem`, and `1.5rem`. All other measurements should be in whole rems.


## Margin

All components are designed to have no leaking margin to ensure it is easy to use in any context. This means that you need to manually assign margin to each element as called for. You do so via the `margin` argument. This argument is available on all components.


## Padding

Layout components such as `<Frame>` support the `padding` argument where it makes sense. See the docs for each individual component to see if it is available. It can be set via the `padding` argument.


## How to use

The `margin` and `padding` arguments takes a value in the following structure: `{breakpoint?}:{side}-{size}`. You may also specify multiple arguments separated by a space.

{{docs/scales/grid/spacing-options}}

If you wish to have negative margin prefix the `side` with a `-`.

You can also use the `margin` and `padding` utility classes manually on any element by assigning a `data-margin` or `data-padding` attribute with the same value as above. This should be avoided though if at all possible.


## Example

{{docs/scales/grid/basic-usage}}


