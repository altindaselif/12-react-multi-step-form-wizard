import styles from "./Step1PersonalInfo.module.css";
import StepHeader from "./StepHeader";
import TextInput from "./TextInput";

function Step1PersonalInfo({ formData, updateFormData, errors }) {
  return (
    <>
      <StepHeader title="Personal info" description="Please provide your name, email address, and phone number." />

      <form className={styles.formContainer} onSubmit={(e) => e.preventDefault()}>
        <TextInput
          label="Name"
          id="name"
          placeholder="e.g. Stephen King"
          value={formData.name}
          onChange={(e) => updateFormData("name", e.target.value)}
          error={errors.name}
        />

        <TextInput
          label="Email Address"
          id="email"
          type="email"
          placeholder="e.g. stephenking@lorem.com"
          value={formData.email}
          onChange={(e) => updateFormData("email", e.target.value)}
          error={errors.email}
        />

        <TextInput
          label="Phone Number"
          id="phone"
          type="tel"
          placeholder="e.g. +1 234 567 890"
          value={formData.phone}
          onChange={(e) => updateFormData("phone", e.target.value)}
          error={errors.phone}
        />
      </form>
    </>
  );
}

export default Step1PersonalInfo;
