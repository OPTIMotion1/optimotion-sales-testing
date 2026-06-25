const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://sales.optimotion.in",
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 8000,
    video: true,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      return config;
    },
  },
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports",
    charts: true,
    reportPageTitle: "Optimotion Sales App - Test Report",
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  env: {
    // Set real values in cypress.env.json (gitignored) — never hardcode here
    testUsername: "",
    testPassword: "",
  },
});
