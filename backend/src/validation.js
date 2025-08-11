const schema = require('./schema.json');

function validateFormData(data) {
  const errors = {};
  schema.steps.forEach(step => {
    step.fields.forEach(field => {
      const value = data[field.name];
      if (field.required && !value) {
        errors[field.name] = 'This field is required.';
      } else if (value && field.validation.pattern) {
        const regex = new RegExp(field.validation.pattern);
        if (!regex.test(value)) {
          errors[field.name] = field.validation.error_message;
        }
      }
    });
  });
  return errors;
}

module.exports = { validateFormData };