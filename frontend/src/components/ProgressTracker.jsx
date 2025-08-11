function ProgressTracker({ currentStep }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
      <div style={{ padding: '8px', backgroundColor: currentStep === 1 ? 'blue' : 'lightgray', color: currentStep === 1 ? 'white' : 'black' }}>Step 1: Aadhaar</div>
      <div style={{ padding: '8px', backgroundColor: currentStep === 2 ? 'blue' : 'lightgray', color: currentStep === 2 ? 'white' : 'black' }}>Step 2: PAN</div>
    </div>
  );
}

export default ProgressTracker;