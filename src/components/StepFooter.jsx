import styles from "./StepFooter.module.css";

function StepFooter({ currentStep, onNextStep, onGoBack }) {
  return (
    <div className={styles.stepFooterContainer}>
      {currentStep > 1 && (
        <button className={styles.secondaryButton} type="button" onClick={onGoBack}>
          Go Back
        </button>
      )}

      <button
        className={currentStep === 4 ? styles.confirmButton : styles.primaryButton}
        type="button"
        onClick={onNextStep}
      >
        {currentStep === 4 ? "Confirm" : "Next Step"}
      </button>
    </div>
  );
}

export default StepFooter;
