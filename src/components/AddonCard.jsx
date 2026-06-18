import styles from "./AddonCard.module.css";
import checkmarkIcon from "../assets/icon-checkmark.svg";

function AddonCard({ id, title, subtitle, price, checked, onChange }) {
  return (
    <label
      className={`${styles.addonCardLabel} ${checked ? styles.active : ""}`}
      htmlFor={id}
      style={{ "--bg-checkmark": `url("${checkmarkIcon}")` }}
    >
      <div className={styles.addonCheckboxContainer}>
        <input type="checkbox" id={id} className={styles.addonCheckboxInput} checked={checked} onChange={onChange} />
      </div>
      <div className={styles.addonDetailsContainer}>
        <h3 className={styles.addonTitle}>{title}</h3>
        <span className={styles.addonSubtitle}>{subtitle}</span>
      </div>
      <span className={styles.addonPrice}>{price}</span>
    </label>
  );
}

export default AddonCard;
