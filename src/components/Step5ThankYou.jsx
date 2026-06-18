import styles from "./Step5ThankYou.module.css";

function Step5ThankYou() {
  return (
    <div className={styles.successContentContainer}>
      <img className={styles.successIcon} src="./images/icon-thank-you.svg" alt="Thank You Icon" />

      <h1 className={styles.successTitle}>Thank you!</h1>

      <p className={styles.successDescriptionText}>
        Thanks for confirming your subscription! We hope you have fun using our platform. If you ever need support,
        please feel free to email us at support@loremgaming.com.
      </p>
    </div>
  );
}

export default Step5ThankYou;
