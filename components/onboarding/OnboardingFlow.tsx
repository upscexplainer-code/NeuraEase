import React, { useState } from 'react';
import WelcomeOverlay from '../WelcomeOverlay';
import InputSourceScreen from './InputSourceScreen';
import PermissionsScreen from './PermissionsScreen';
import MicroCalibrationScreen from './MicroCalibrationScreen';
import SystemBootTransition from './SystemBootTransition';

interface Props {
  onComplete: () => void;
}

const OnboardingFlow: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const handleNext = () => {
    setStep(prev => prev + 1);
  };

  const handleBootComplete = () => {
    setIsFadingOut(true);
    setTimeout(onComplete, 1000);
  };

  return (
    <div className={`fixed inset-0 z-[500] bg-[#0b1121] transition-opacity duration-1000 ${isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      {step === 1 && <WelcomeOverlay onComplete={handleNext} />}
      {step === 2 && <InputSourceScreen onNext={handleNext} />}
      {step === 3 && <PermissionsScreen onNext={handleNext} />}
      {step === 4 && <MicroCalibrationScreen onNext={handleNext} />}
      {step === 5 && <SystemBootTransition onComplete={handleBootComplete} />}
    </div>
  );
};

export default OnboardingFlow;
