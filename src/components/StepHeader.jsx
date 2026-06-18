import styles from "./StepHeader.module.css";

function StepHeader({ title, description }) {
  return (
    <div className={styles.stepHeaderContainer}>
      <h1 className={styles.stepMainTitle}>{title}</h1>
      <p className={styles.stepDescriptionText}>{description}</p>
    </div>
  );
}

export default StepHeader;
