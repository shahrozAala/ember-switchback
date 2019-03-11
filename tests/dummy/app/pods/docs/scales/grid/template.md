# Grid

The Outdoorsy grid is based on a `16px` spacing which is the font-size for root element.

`1rem` is equal to the font-size of the root element. All `width`, `margin`, and `padding` measurements should thus be done via rem units to maintain this grid structure.

No fractional `rem` widths, paddings, or margins are allowed except for `0.25rem` and `0.5rem`.


# Spacing

There are two basic spacing arguments: `margin` and `padding`. All components support `margin`, but only layout components support `padding`.

## Margin

All components are designed to have no leaking margin to ensure it is easy to use in any context. This means that you need to manually assign margin to each element as called for. You do so via the `margin` argument. This argument is available on all components.

## Padding

Only layout components such as `<Frame>` support the `padding` argument. See the docs for each individual component to see if it is available.

## How to use

The `margin` and `padding` arguments takes a value in the following structure: `{device?}:{side}-{size}`. You may also specify multiple arguments seperated by a space.

{{docs/scales/grid/spacing-options}}

You can also use the `margin` and `padding` utility classes manually on any element by assigning a `data-margin` or `data-padding` attribute with the same value as above. This should be avoided though if at all possible.


## Example

{{docs/scales/grid/basic-usage}}


