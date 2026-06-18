import styles from "./PlanCard.module.css";

function PlanCard({ id, title, price, icon, checked, onChange, isYearly }) {
  return (
    <>
      <input
        type="radio"
        name="plan"
        id={id}
        className={`${styles.planRadioInput} visuallyHidden`}
        checked={checked}
        onChange={onChange}
      />
      <label className={styles.planCardLabel} htmlFor={id}>
        <img className={styles.planIcon} src={icon} alt={`${title} Icon`} />
        <div className={styles.planDetailsContainer}>
          <h3 className={styles.planTitle}>{title}</h3>
          <span className={styles.planPrice}>{price}</span>

          <span className={`${styles.planBonus} ${isYearly ? "" : styles.invisible}`}>2 months free</span>
        </div>
      </label>
    </>
  );
}

export default PlanCard;
