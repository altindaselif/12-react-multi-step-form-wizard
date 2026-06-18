import styles from "./BillingToggle.module.css";

function BillingToggle({ billing, onToggle }) {
  return (
    <div className={styles.billingToggleContainer}>
      <span className={`${styles.billingOption} ${billing === "monthly" ? styles.active : ""}`}>Monthly</span>

      <label className={styles.toggleSwitchLabel} htmlFor="billingToggle">
        <input
          type="checkbox"
          id="billingToggle"
          className={`${styles.toggleInput} visuallyHidden`}
          checked={billing === "yearly"}
          onChange={onToggle}
        />
        <span className={styles.toggleSlider}></span>
      </label>

      <span className={`${styles.billingOption} ${billing === "yearly" ? styles.active : ""}`}>Yearly</span>
    </div>
  );
}

export default BillingToggle;
