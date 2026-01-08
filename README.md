# QA Automation Challenge

This website is designed as a challenge for automation engineers to test their skills in creating fast, reliable, and efficient test automation scripts.

## Challenge Objective

Automate the complete user flow **in under 1 minute** using your preferred automation framework (Selenium, Playwright, Cypress, etc.).

## Challenge Flow

Your automation script must complete the following steps:

### 1. Login with Access Code
- Navigate to the login page
- Extract the displayed access code (note: the access code changes each time the page is loaded)
- Enter the access code to proceed to the wizard

### 2. Select Countries
- From the country selection dropdown, select the following countries:
  - Croatia
  - Montenegro
  - Slovenia
- Navigate to the next step

### 3. Set Trip Parameters
- Set the trip duration to **14 days**
- Set the budget to **$3000**
- Set the number of people to **4**
- Navigate to the next step

### 4. Select Activities
- Select the following activities:
  - Excursions
  - Landmarks
  - Restaurants
- Navigate to the next step

### 5. Verify Summary Screen
- Verify that the confirmation screen displays:
  - Selected countries: Croatia, Montenegro, Slovenia
  - Trip duration: 14 days
  - Budget: $3,000
  - People: 4
  - Selected activities: Excursions, Landmarks, Restaurants
- Return to the login page

## Success Criteria

- ✅ Complete the entire flow successfully
- ✅ Execute in **under 1 minute**
- ✅ Handle dynamic access code extraction
- ✅ Verify all selections on the confirmation screen
- ✅ Return to the login page at the end

## Technical Notes

- The login page uses Shadow DOM for the access code input
- The access code is randomly generated on each page load (6-digit number, zero-padded)
- Country selection uses a dropdown with virtual scrolling
- Activity buttons are revealed on hover
- The wizard uses a multi-step form with navigation buttons

## Getting Started

```bash
npm install
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## Tips for Automation

- Use appropriate wait strategies to handle dynamic content
- Consider using Shadow DOM selectors for the login page
- Handle the dropdown interactions carefully (may require scrolling)
- Activity buttons require hover interactions before they become clickable
- The access code is displayed on the page and needs to be extracted dynamically

Good luck! 🚀
