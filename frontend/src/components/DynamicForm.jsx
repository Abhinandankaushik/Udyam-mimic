import { useState } from 'react';
import schema from './schema.json';

function DynamicForm({ currentStep, onNext, onSubmit }) {
  const step = schema.steps.find(s => s.step === currentStep);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [showOtp, setShowOtp] = useState(false);
  const [city, setCity] = useState('');
  const [state, setState] = useState('');

  if (!step) return null;

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
    if (name === 'pin_code' && value.length === 6) {
      fetchPinDetails(value);
    }
  };

  const validateField = (name, value) => {
    const allFields = [...step.fields, ...(step.dynamic_section ? step.dynamic_section.fields : [])];
    const field = allFields.find(f => f.name === name);
    if (field && field.validation && field.validation.pattern) {
      const regex = new RegExp(field.validation.pattern);
      if (!regex.test(value)) {
        setErrors({ ...errors, [name]: field.validation.error_message });
        return false;
      }
    }
    setErrors({ ...errors, [name]: '' });
    return true;
  };

  const validateForm = () => {
    let valid = true;
    step.fields.forEach(field => {
      if (field.required && !formData[field.name]) {
        setErrors(prev => ({ ...prev, [field.name]: 'This field is required.' }));
        valid = false;
      } else if (formData[field.name]) {
        valid = validateField(field.name, formData[field.name]) && valid;
      }
    });
    if (showOtp && step.dynamic_section) {
      step.dynamic_section.fields.forEach(field => {
        if (field.required && !formData[field.name]) {
          setErrors(prev => ({ ...prev, [field.name]: 'This field is required.' }));
          valid = false;
        } else if (formData[field.name]) {
          valid = validateField(field.name, formData[field.name]) && valid;
        }
      });
    }
    return valid;
  };

  const handleAction = async action => {
    if (!validateForm()) return;

    if (action === 'generate_otp') {
      alert('OTP generated (simulated).');
      setShowOtp(true);
    } else if (action === 'verify_otp') {
      alert('OTP verified (simulated).');
      onNext();
    } else if (action === 'validate_pan') {
      const response = await fetch('http://localhost:4000/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, city, state }),
      });
      if (response.ok) {
        onSubmit();
      } else {
        alert('Submission failed.');
      }
    }
  };

  const fetchPinDetails = async pin => {
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();
      if (data[0].Status === 'Success') {
        const postOffice = data[0].PostOffice[0];
        setCity(postOffice.District);
        setState(postOffice.State);
      } else {
        setCity('');
        setState('');
      }
    } catch (error) {
      console.error('API error:', error);
    }
  };

  const extraFields = currentStep === 2 ? [
    { label: 'PIN Code (Bonus)', name: 'pin_code', type: 'text', placeholder: 'Enter 6 digit PIN', required: false, validation: { pattern: '^\\d{6}$', error_message: 'PIN must be 6 digits.' } },
    { label: 'City (Auto-filled)', name: 'city', type: 'text', value: city, readOnly: true },
    { label: 'State (Auto-filled)', name: 'state', type: 'text', value: state, readOnly: true },
  ] : [];

  const renderField = field => (
    <div key={field.name}>
      <label>{field.label}</label>
      {field.type === 'select' ? (
        <select name={field.name} onChange={handleChange} className="input-field">
          <option value="">Select</option>
          {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      ) : (
        <input
          type={field.type}
          name={field.name}
          placeholder={field.placeholder}
          value={field.value || formData[field.name] || ''}
          onChange={handleChange}
          className="input-field"
          pattern={field.validation ? field.validation.pattern : undefined}
          title={field.validation ? field.validation.error_message : undefined}
          required={field.required}
          readOnly={field.readOnly}
        />
      )}
      {errors[field.name] && <div className="error">{errors[field.name]}</div>}
    </div>
  );

  return (
    <form onSubmit={e => e.preventDefault()}>
      <h2>{step.title}</h2>
      <p>{step.description}</p>
      {[...step.fields, ...extraFields].map(renderField)}
      {step.buttons.map(btn => (
        <button key={btn.action} type="button" onClick={() => handleAction(btn.action)} className="button">
          {btn.label}
        </button>
      ))}
      {showOtp && step.dynamic_section && (
        <div>
          {step.dynamic_section.fields.map(renderField)}
          {step.dynamic_section.buttons.map(btn => (
            <button key={btn.action} type="button" onClick={() => handleAction(btn.action)} className="button">
              {btn.label}
            </button>
          ))}
        </div>
      )}
    </form>
  );
}

export default DynamicForm;