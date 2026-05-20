import React from 'react';

export default function Stepper({ currentStep = 1 }) {
  const steps = [
    {
      number: '01',
      title: 'Personal details',
      description: 'Enter personal details',
    },
    {
      number: '02',
      title: 'Professional details',
      description: 'Enter professional details',
    },
    {
      number: '03',
      title: 'Review & Submit',
      description: 'Review your details',
    },
  ];

  return (
    <div className="stepper-sidebar">
      {steps.map((step, idx) => {
        const stepNum = idx + 1;
        const isActive = currentStep === stepNum;
        const isCompleted = currentStep > stepNum;
        
        return (
          <div
            key={step.number}
            className={`stepper-item ${isActive ? 'active' : ''} ${
              isCompleted ? 'completed' : ''
            }`}
          >
            {/* Step Circle & Connector Line */}
            <div className="stepper-left">
              <div className="stepper-circle">
                {stepNum}
              </div>
              {idx < steps.length - 1 && (
                <div className={`stepper-line ${isCompleted ? 'completed' : ''}`} />
              )}
            </div>

            {/* Step Content */}
            <div className="stepper-content">
              <span className="stepper-step-num">Step {step.number}</span>
              <h3 className="stepper-title">{step.title}</h3>
              <p className="stepper-desc">{step.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
