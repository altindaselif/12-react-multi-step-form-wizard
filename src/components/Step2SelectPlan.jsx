import styles from "./Step2SelectPlan.module.css";
import StepHeader from "./StepHeader";
import PlanCard from "./PlanCard";
import BillingToggle from "./BillingToggle";

function Step2SelectPlan({ formData, updateFormData }) {
  const isYearly = formData.billing === "yearly";

  const handleBillingToggle = () => {
    const newBilling = isYearly ? "monthly" : "yearly";
    updateFormData("billing", newBilling);
  };

  return (
    <>
      <StepHeader title="Select your plan" description="You have the option of monthly or yearly billing." />

      <form className={styles.planFormContainer} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.planCardsContainer}>
          <PlanCard
            id="arcade"
            title="Arcade"
            price={isYearly ? "$90/yr" : "$9/mo"}
            icon="./images/icon-arcade.svg"
            checked={formData.plan === "arcade"}
            onChange={() => updateFormData("plan", "arcade")}
            isYearly={isYearly}
          />
          <PlanCard
            id="advanced"
            title="Advanced"
            price={isYearly ? "$120/yr" : "$12/mo"}
            icon="./images/icon-advanced.svg"
            checked={formData.plan === "advanced"}
            onChange={() => updateFormData("plan", "advanced")}
            isYearly={isYearly}
          />
          <PlanCard
            id="pro"
            title="Pro"
            price={isYearly ? "$150/yr" : "$15/mo"}
            icon="./images/icon-pro.svg"
            checked={formData.plan === "pro"}
            onChange={() => updateFormData("plan", "pro")}
            isYearly={isYearly}
          />
        </div>

        <BillingToggle billing={formData.billing} onToggle={handleBillingToggle} />
      </form>
    </>
  );
}

export default Step2SelectPlan;
