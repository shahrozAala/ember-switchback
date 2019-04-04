# Like

A button that indicates if you have liked something. It can also show how many other people have liked something and let you change your liked status.

## Basic Usage

The most basic invocation looks like this:

{{docs/utility/like/basic-usage}}


## Arguments

### count
`{string|boolean}`

The current amount of likes that this buttons' associated item has received.

{{docs/utility/like/argument-count}}

### labelLike
`{string} '`**`Save`**`'`

The label read by screen readers when the like button receives focus and the action will be to like the item.

### labelUnlike
`{string} '`**`Unsave`**`'`

The label read by screen readers when the like button receives focus and the action will be to unlike the item.

### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs.

### onLike
`closure-action`

The action to call when the user interacts with the button. This action will be passed a boolean that reflects the intent of the interaction.

### value
`{boolean}`

Required. Status of whether the user has liked the associated item or not.
