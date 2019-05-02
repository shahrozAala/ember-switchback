import { isEmpty } from '@ember/utils';

export function minlength(value, minlength) {
  const validatorIsDisabled = !minlength;
  const noValueToValidate = isEmpty(value);
  const validValue = `${value}`.length >= parseInt(minlength);

  return validatorIsDisabled || noValueToValidate || validValue;
}

export default {
  param: 'minlength',
  error: {
    key: 'error.validator.minlength',
    message: 'Too short. This must have at least %@ characters.',
  },
  validate: minlength,
};
