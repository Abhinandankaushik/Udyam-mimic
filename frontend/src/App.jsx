import { useState } from 'react';
import ProgressTracker from './components/ProgressTracker';
import DynamicForm from './components/DynamicForm';

function App() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => setCurrentStep(2);
  const handleSubmit = () => alert('Form submitted successfully!');

  return (
    <div className="form-container">
      <ProgressTracker currentStep={currentStep} />
      <DynamicForm currentStep={currentStep} onNext={handleNext} onSubmit={handleSubmit} />
    </div>
  );
}

export default App;