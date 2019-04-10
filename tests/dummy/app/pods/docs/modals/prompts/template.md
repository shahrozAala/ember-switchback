# Prompt Service

A service that allows you to programmatically prompt the user for information via a modal.

## Basic Usage

{{docs/modals/prompts/basic-usage}}

## Methods

### show (component, data, options)

Shows a component inside a modal and returns a promise. If the promise resolves the user successfully completed the interaction. If you receive a rejection it means they cancelled it. The show method takes three arguments:

- component {string} - The name of the component you want to render into the modal.
- data {object} - Any data you want to pass in to the component.
- options {object} - Any modal arguments you want to assign to the modal instance.

The component that you passed in will receive three arguments:

- data {object} - The data you provided to the show method.
- accept {closure-action} - Closes the modal and resolve the prompt as a success.
- cancel {closure-action} - Closes the modal and rejects the prompt as unsuccessful.
