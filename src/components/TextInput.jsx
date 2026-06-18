import styles from "./TextInput.module.css";

function TextInput({ label, id, type = "text", placeholder, value, onChange, error }) {
  return (
    <div className={`${styles.inputGroupContainer} ${error ? styles["has-error"] : ""}`}>
      <div className={styles.inputLabelContainer}>
        <label className={styles.inputLabel} htmlFor={id}>
          {label}
        </label>

        <span className={styles.errorMessage} aria-hidden={!error}>
          {error || "This field is required"}
        </span>
      </div>

      <input
        className={styles.inputField}
        type={type}
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default TextInput;
