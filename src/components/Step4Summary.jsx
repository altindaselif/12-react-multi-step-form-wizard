import styles from "./Step4Summary.module.css";
import StepHeader from "./StepHeader";

const PLAN_DETAILS = {
  arcade: { name: "Arcade", monthly: 9, yearly: 90 },
  advanced: { name: "Advanced", monthly: 12, yearly: 120 },
  pro: { name: "Pro", monthly: 15, yearly: 150 },
};

const ADDON_DETAILS = {
  onlineService: { name: "Online service", monthly: 1, yearly: 10 },
  largerStorage: { name: "Larger storage", monthly: 2, yearly: 20 },
  customProfile: { name: "Customizable profile", monthly: 2, yearly: 20 },
};

function Step4Summary({ formData, setStep }) {
  const isYearly = formData.billing === "yearly";
  const billingText = isYearly ? "Yearly" : "Monthly";
  const shortBilling = isYearly ? "yr" : "mo";

  const currentPlan = PLAN_DETAILS[formData.plan];
  const planPrice = currentPlan[formData.billing];

  const addonsTotal = formData.addons.reduce((total, addonKey) => {
    return total + ADDON_DETAILS[addonKey][formData.billing];
  }, 0);

  const totalPrice = planPrice + addonsTotal;

  return (
    <>
      <StepHeader title="Finishing up" description="Double-check everything looks OK before confirming." />

      <div className={styles.summaryWrapper}>
        <div className={styles.summaryContainer}>
          <div className={styles.summaryPlanContainer}>
            <div className={styles.summaryPlanDetails}>
              <h3 className={styles.summaryPlanTitle}>
                {currentPlan.name} ({billingText})
              </h3>
              <button className={styles.summaryChangeButton} type="button" onClick={() => setStep(2)}>
                Change
              </button>
            </div>
            <span className={styles.summaryPlanPrice}>
              ${planPrice}/{shortBilling}
            </span>
          </div>

          <hr className={styles.summaryDivider} />

          <div className={styles.summaryAddonsContainer}>
            {formData.addons.map((addonKey) => {
              const addon = ADDON_DETAILS[addonKey];
              return (
                <div key={addonKey} className={styles.summaryAddonRow}>
                  <span className={styles.summaryAddonName}>{addon.name}</span>
                  <span className={styles.summaryAddonPrice}>
                    +${addon[formData.billing]}/{shortBilling}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.summaryTotalContainer}>
          <span className={styles.summaryTotalText}>Total (per {isYearly ? "year" : "month"})</span>
          <span className={styles.summaryTotalPrice}>
            ${totalPrice}/{shortBilling}
          </span>
        </div>
      </div>
    </>
  );
}

export default Step4Summary;
