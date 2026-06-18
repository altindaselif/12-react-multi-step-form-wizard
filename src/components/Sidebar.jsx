import styles from "./Sidebar.module.css";
import bgDesktop from "../assets/bg-sidebar-desktop.svg";
import bgMobile from "../assets/bg-sidebar-mobile.svg";

const STEPS = [
  { id: 1, subtitle: "STEP 1", title: "YOUR INFO" },
  { id: 2, subtitle: "STEP 2", title: "SELECT PLAN" },
  { id: 3, subtitle: "STEP 3", title: "ADD-ONS" },
  { id: 4, subtitle: "STEP 4", title: "SUMMARY" },
];

function Sidebar({ currentStep }) {
  return (
    <aside
      className={styles.sideWrapper}
      style={{
        "--bg-desktop": `url("${bgDesktop}")`,
        "--bg-mobile": `url("${bgMobile}")`,
      }}
    >
      <div className={styles.sideListContainer}>
        {STEPS.map((step) => (
          <div
            key={step.id}
            className={`${styles.sideContainer} ${
              currentStep === step.id || (currentStep === 5 && step.id === 4) ? styles.active : ""
            }`}
          >
            <div className={styles.sideNumber}>{step.id}</div>
            <div className={styles.sideDetailsContainer}>
              <span className={styles.sideSubtitle}>{step.subtitle}</span>
              <span className={styles.sideTitle}>{step.title}</span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
