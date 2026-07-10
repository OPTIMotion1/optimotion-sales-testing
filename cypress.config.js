const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://sales.optimotion.in",
    viewportWidth: 1366,
    viewportHeight: 768,
    chromeWebSecurity: false,
  },
});