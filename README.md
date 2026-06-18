# Multi-Step Form Wizard 📋

A fully functional multi-step subscription form built with **React** and **Vite**. This project focuses on component-based architecture, controlled form state management, client-side validation, and animated error feedback — all styled with CSS Modules.

## 🚀 Overview

The goal was to build a 4-step subscription wizard where users enter their personal information, choose a plan, pick optional add-ons, and review a summary before confirming. The application features real-time form validation, smooth error animations, monthly/yearly billing toggle, and a dynamic order summary with accurate pricing.

## 🔗 Links

- **Live Site:** [View Live Demo](https://altindaselif.github.io/12-react-multi-step-form-wizard/)
- **Code:** [View GitHub Repository](https://github.com/altindaselif/12-react-multi-step-form-wizard)

## 💡 Key Features

- **📝 Multi-Step Navigation:** Progress through 4 steps with Next and Go Back controls, plus a visual sidebar indicator that tracks the current step.
- **✅ Client-Side Validation:** Step 1 validates name, email (regex), and phone number (regex) before allowing the user to proceed, with animated error messages that fade in smoothly.
- **💳 Billing Toggle:** Switch between monthly and yearly billing at any point; all plan and add-on prices update instantly, and yearly plans display a "2 months free" badge.
- **🧩 Dynamic Add-Ons:** Three optional add-ons can be toggled independently, each priced according to the selected billing cycle.
- **🧾 Order Summary:** Step 4 displays a full breakdown of the selected plan and add-ons with a calculated total, and allows jumping back to change the plan directly.
- **♿ Accessibility:** Semantic HTML with `<form>` and `<label>` elements, `aria-hidden` on always-present error spans to prevent screen readers from announcing them when inactive, and `visuallyHidden` utility class for checkbox/radio inputs.

## 📸 Screenshots

- [View Desktop Version](./desktop-screenshot.png)
- [View Tablet Version](./tablet-screenshot.png)
- [View Mobile Version](./mobile-screenshot.png)

## 🛠️ Technical Implementation

### 1. Component Architecture

The UI is split into focused, single-responsibility components: `Sidebar`, `StepHeader`, `StepFooter`, `TextInput`, `PlanCard`, `BillingToggle`, `AddonCard`, and one component per step (`Step1PersonalInfo` through `Step5ThankYou`). All form state lives in `App` and flows down as props, keeping step components presentational.

### 2. Form State Management

A single `formData` object in `App` holds all user input: `name`, `email`, `phone`, `plan`, `billing`, and `addons`. A shared `updateFormData(field, value)` handler updates any field and simultaneously clears its validation error, avoiding stale error messages after the user corrects their input.

### 3. Validation

Validation runs only when the user attempts to advance from Step 1. Name is checked for non-empty input; email is tested with a regex pattern; phone accepts international formats via a flexible regex. Errors are stored in a separate `errors` state object and passed to `TextInput` as props.

### 4. Animated Error Messages

`TextInput` keeps the error `<span>` in the DOM at all times (with `aria-hidden` when inactive) and toggles visibility via `opacity` and a CSS transition. This approach produces a smooth `0.3s ease` fade-in rather than an abrupt appearance that would occur if the element were conditionally rendered.

### 5. Pricing Logic

Plan and add-on prices are defined as data objects in `Step4Summary`, keyed by plan name and billing cycle. The order total is calculated with `.reduce()` over the active add-ons, ensuring the summary always reflects the current billing selection without duplicating price data across components.

### 6. CSS Modules for Scoped Styles

Each component has a co-located `.module.css` file. Dynamic class combinations are composed with template literals — for example, applying an active border to the selected plan card or toggling the billing label highlight.

## 🧰 Built With

- **React 19**
- **Vite**
- **CSS Modules**
- **ESLint** (with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`)
- **gh-pages** (for deployment)

## ✍️ Author

- **LinkedIn:** [Elif Altındaş](https://www.linkedin.com/in/elifaltindas/)
- **Frontend Mentor:** [@altindaselif](https://www.frontendmentor.io/profile/altindaselif)
- **GitHub:** [@altindaselif](https://github.com/altindaselif)
