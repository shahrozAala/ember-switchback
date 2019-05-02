# Text Styles

Text styles build on the typography scale to add in colour, font-weight, and other decorations to give a complete visual aesthetic.

## Basics

<P @class="type-sample" @textStyle="default">
  default: This is the body copy test style. It should be used for the vast majority of text on the page and is focused on legibility and minimalism.
</P>

<P @class="type-sample" @textStyle="subtle">
  subtle: This is generally paired with the default text style to style text that is slightly less important and needs to be presented in a more subtle way.
</P>

<P @class="type-sample" @textStyle="link">
  link: Make text look like a link.
</P>


## Headings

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


## Pairings

### Frame

Frame provides a text pairing designed to be used inside the `<Frame />` component.

<Frame data-padding="all-1.5" local-class="frame-sample">
  <Heading @textStyle="frame-title" @margin="bottom-0.25">
    frame-title: Short and sweet
  </Heading>
  <P @textStyle="frame-intro" @margin="bottom-0.5">
    frame-intro: Extends on the title and provide more contextual information in a conversational manner.
  </P>
</Frame>


## Using in Code

All the Typography components support a `@textStyle` argument that allows you to assign a style to that component.
