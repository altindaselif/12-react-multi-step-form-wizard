import { useState } from "react";
import styles from "./App.module.css";
import Sidebar from "./components/Sidebar";
import Step1PersonalInfo from "./components/Step1PersonalInfo";
import Step2SelectPlan from "./components/Step2SelectPlan";
import Step3PickAddons from "./components/Step3PickAddons";
import Step4Summary from "./components/Step4Summary";
import Step5ThankYou from "./components/Step5ThankYou";
import StepFooter from "./components/StepFooter";

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "arcade",
    billing: "monthly",
    addons: [],
  });
  const [errors, setErrors] = useState({});

  const handleNextStep = () => {
    if (currentStep === 1) {
      const isStep1Valid = validateStep1();
      if (!isStep1Valid) return;
    }

    if (currentStep < 5) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleGoBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const updateFormData = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateStep1 = () => {
    let newErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "This field is required";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "This field is required";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Valid email required";
      isValid = false;
    }

    const phoneRegex = /^\+?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4,6}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "This field is required";
      isValid = false;
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Valid format required (e.g. +1 234 567 890)";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  return (
    <main>
      <div className={styles.multiStepContainer}>
        <Sidebar currentStep={currentStep} />

        <section className={styles.stepContentContainer}>
          {currentStep === 1 && (
            <Step1PersonalInfo formData={formData} updateFormData={updateFormData} errors={errors} />
          )}
          {currentStep === 2 && <Step2SelectPlan formData={formData} updateFormData={updateFormData} />}
          {currentStep === 3 && <Step3PickAddons formData={formData} updateFormData={updateFormData} />}
          {currentStep === 4 && <Step4Summary formData={formData} setStep={setCurrentStep} />}
          {currentStep === 5 && <Step5ThankYou />}

          {currentStep < 5 && (
            <StepFooter currentStep={currentStep} onNextStep={handleNextStep} onGoBack={handleGoBack} />
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
