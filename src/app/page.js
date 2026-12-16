"use client";
import { Account } from "@/components/Account";
import { Created } from "@/components/Completed";
import { Personal } from "@/components/Personal";
import { Profile } from "@/components/Profile";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(1);
  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };
  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };
  const handleStartOver = () => {
    setStep(1);
  };
  return (
    <div>
      {step === 1 && <Account daraa={handleNext} />}
      {step === 2 && <Personal next={handleNext} back={handleBack} />}
      {step === 3 && <Profile onBack={handleBack} onNext={handleNext} />}
      {step === 4 && <Created onStartOver={handleStartOver} />}
    </div>
  );
}
