# Form

A html form that validates the values of all the inputs inside of it, and if the validations passes, submits the content.

## Basic Usage

{{docs/forms/form/basic-usage}}

If you encounter an error and need to show a form level error you can do so by throwing an error with the name `FormSubmit`.

```javascript
try {
  yield this.model.save();
} catch(error) {
  let errorObject = new Error(error.message);
  errorObject.name = 'FormSubmit';
  throw errorObject;
}
```

## Arguments

### onSubmit
`{action}`

Action to call when the user submits the form and all validation rules have passed.
