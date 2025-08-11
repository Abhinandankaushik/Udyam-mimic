const { validateFormData } = require('../src/validation');

describe('Form Validation', () => {
  test('valid data passes', () => {
    const data = {
      aadhaar_number: '123456789012',
      entrepreneur_name: 'John Doe',
      organisation_type: 'Proprietorship',
      pan_number: 'ABCDE1234F',
    };
    expect(validateFormData(data)).toEqual({});
  });

  test('invalid PAN triggers error', () => {
    const data = {
      aadhaar_number: '123456789012',
      entrepreneur_name: 'John Doe',
      organisation_type: 'Proprietorship',
      pan_number: 'invalid',
    };
    expect(validateFormData(data)).toHaveProperty('pan_number');
  });

  test('empty fields trigger error', () => {
    const data = {};
    const errors = validateFormData(data);
    expect(errors).toHaveProperty('aadhaar_number');
    expect(errors).toHaveProperty('entrepreneur_name');
    expect(errors).toHaveProperty('organisation_type');
    expect(errors).toHaveProperty('pan_number');
  });
});