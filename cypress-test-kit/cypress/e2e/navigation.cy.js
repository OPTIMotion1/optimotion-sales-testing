// cypress/e2e/navigation.cy.js
describe("Navigation - Optimotion Sales App", () => {

  beforeEach(() => {
    cy.login();
  });

  it("TC_NAV_001: all main menu links navigate without errors", () => {
    // TODO: replace this selector with the real menu item selector once
    // you inspect the rendered DOM (e.g. nav a, .sidebar-item, etc.)
    cy.get("nav a, .menu-item, [role='navigation'] a").each(($link) => {
      const href = $link.attr("href");
      if (href && !href.startsWith("http")) {
        cy.wrap($link).click({ force: true });
        cy.url().should("include", href);
        cy.go("back");
      }
    });
  });
});
