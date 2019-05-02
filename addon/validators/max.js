import { isEmpty } from '@ember/utils';

export function max(value, max) {
  const validatorIsDisabled = !max;
  const noValueToValidate = isEmpty(value);
  const validValue = parseFloat(value) <= parseFloat(max);

  return validatorIsDisabled || noValueToValidate || validValue;
}

export default {
  param: 'max',
  error: {
    key: 'error.validator.max',
    message: 'This must be %@ or less.',
  },
  validate: max,
};
