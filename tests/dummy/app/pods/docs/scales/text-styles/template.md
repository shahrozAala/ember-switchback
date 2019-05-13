# Text Styles

Text styles build on the typography scale to add in colour, font-weight, and other decorations to give a complete visual aesthetic.


## Basics

<P @class="type-sample" @textStyle="default" @margin="bottom-1">
  default: This is the body copy test style. It should be used for the vast majority of text on the page and is focused on legibility and minimalism.
</P>

<P @class="type-sample" @textStyle="subtle" @margin="bottom-1">
  subtle: This is generally paired with the default text style to style text that is slightly less important and needs to be presented in a more subtle way.
</P>

<P @class="type-sample" @textStyle="link" @margin="bottom-1">
  link: Make text look like a link.
</P>

<P @class="type-sample" @textStyle="label" @margin="bottom-1">
  label: Style used by form input labels.
</P>


## Thin

<P @class="type-sample" @textStyle="thin-sm" @margin="bottom-1">
  thin-sm: Pairs well with <strong>heading400</strong>.
</P>

<P @class="type-sample" @textStyle="thin-md" @margin="bottom-1">
  thin-md: Pairs well with <strong>heading500</strong>.
</P>

<P @class="type-sample" @textStyle="thin-lg" @margin="bottom-1">
  thin-lg
</P>


## Headings

<Heading @class="type-sample" @textStyle="heading100">
  heading100
</Heading>

<Heading @class="type-sample" @textStyle="heading200">
  heading200
</Heading>

<Heading @class="type-sample" @textStyle="heading300">
  heading300
</Heading>

<Heading @class="type-sample" @textStyle="heading400">
  heading400: Default heading style
</Heading>

<Heading @class="type-sample" @textStyle="heading500">
  heading500
</Heading>


## Using in Code

All the Typography components support a `@textStyle` argument that allows you to assign a style to that component.
