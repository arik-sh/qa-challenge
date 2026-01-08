'use client';

import { useState, createContext, useContext } from 'react';
import { Step1Countries } from './Step1Countries';
import { Step2Parameters } from './Step2Parameters';
import { Step3Activities } from './Step3Activities';
import { Step4Confirmation } from './Step4Confirmation';

export interface WizardState {
  selectedCountries: string[];
  duration: number;
  budget: number;
  people: number;
  selectedActivities: string[];
}

const WizardContext = createContext<{
  state: WizardState;
  setState: React.Dispatch<React.SetStateAction<WizardState>>;
  onFinish: () => void;
} | null>(null);

export function useWizardState() {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error('useWizardState must be used within Wizard');
  }
  return context;
}

const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  .wizard-container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    padding: 40px;
    background-color: #ffffff;
    color: #000000;
    font-family: system-ui, -apple-system, sans-serif;
  }
  
  .wizard-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  
  .wizard-navigation {
    display: flex;
    justify-content: space-between;
    padding: 20px 0;
    gap: 20px;
  }
  
  .wizard-button {
    padding: 12px 24px;
    font-size: 16px;
    border: 1px solid #cccccc;
    border-radius: 4px;
    background-color: #ffffff;
    color: #000000;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  
  .wizard-button:hover {
    background-color: #f0f0f0;
  }
  
  .wizard-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export function Wizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [state, setState] = useState<WizardState>({
    selectedCountries: [],
    duration: 7,
    budget: 1000,
    people: 2,
    selectedActivities: [],
  });

  const handleFinish = () => {
    if (window.parent && window.parent !== window) {
      window.parent.location.href = '/';
    } else {
      window.location.href = '/';
    }
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Countries />;
      case 2:
        return <Step2Parameters />;
      case 3:
        return <Step3Activities />;
      case 4:
        return <Step4Confirmation />;
      default:
        return null;
    }
  };

  return (
    <>
      <style>{styles}</style>
      <WizardContext.Provider value={{ state, setState, onFinish: handleFinish }}>
        <div className="wizard-container">
          <div className="wizard-content">
            {renderStep()}
          </div>
          <div className="wizard-navigation">
            <button
              className="wizard-button"
              onClick={handleBack}
              disabled={currentStep === 1}
            >
              Back
            </button>
            <button
              className="wizard-button"
              onClick={currentStep === 4 ? handleFinish : handleNext}
            >
              Next
            </button>
          </div>
        </div>
      </WizardContext.Provider>
    </>
  );
}
