import { isEmpty } from '@ember/utils';

export function maxlength(value, maxlength) {
  const validatorIsDisabled = !maxlength;
  const noValueToValidate = isEmpty(value);
  const validValue = `${value}`.length <= parseInt(maxlength);

  return validatorIsDisabled || noValueToValidate || validValue;
}

export default {
  param: 'maxlength',
  error: {
    key: 'error.validator.maxlength',
    message: "Too long. This can't be more than %@ characters.",
  },
  validate: maxlength,
};
