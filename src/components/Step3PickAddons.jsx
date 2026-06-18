import styles from "./Step3PickAddons.module.css";
import StepHeader from "./StepHeader";
import AddonCard from "./AddonCard";

function Step3PickAddons({ formData, updateFormData }) {
  const isYearly = formData.billing === "yearly";

  const handleToggleAddon = (addonId) => {
    const currentAddons = formData.addons;

    if (currentAddons.includes(addonId)) {
      updateFormData(
        "addons",
        currentAddons.filter((id) => id !== addonId),
      );
    } else {
      updateFormData("addons", [...currentAddons, addonId]);
    }
  };

  return (
    <>
      <StepHeader title="Pick add-ons" description="Add-ons help enhance your gaming experience." />

      <form className={styles.addonsFormContainer} onSubmit={(e) => e.preventDefault()}>
        <AddonCard
          id="onlineService"
          title="Online service"
          subtitle="Access to multiplayer games"
          price={isYearly ? "+$10/yr" : "+$1/mo"}
          checked={formData.addons.includes("onlineService")}
          onChange={() => handleToggleAddon("onlineService")}
        />
        <AddonCard
          id="largerStorage"
          title="Larger storage"
          subtitle="Extra 1TB of cloud save"
          price={isYearly ? "+$20/yr" : "+$2/mo"}
          checked={formData.addons.includes("largerStorage")}
          onChange={() => handleToggleAddon("largerStorage")}
        />
        <AddonCard
          id="customProfile"
          title="Customizable profile"
          subtitle="Custom theme on your profile"
          price={isYearly ? "+$20/yr" : "+$2/mo"}
          checked={formData.addons.includes("customProfile")}
          onChange={() => handleToggleAddon("customProfile")}
        />
      </form>
    </>
  );
}

export default Step3PickAddons;
