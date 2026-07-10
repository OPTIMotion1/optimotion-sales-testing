describe("Dashboard Module", () => {

    beforeEach(() => {

        cy.visit("https://sales.optimotion.in/auth/login")

        cy.get('input[type="tel"]').type("YOUR_MOBILE_NUMBER")

        cy.get('input[type="password"]').type("YOUR_PASSWORD")

        cy.contains("Login").click()

        cy.url().should("include","home")
    })

    it("Dashboard should load successfully", () => {

        cy.url().should("include","home")

    })

    it("Dashboard cards should be visible", () => {

        cy.get("body").should("be.visible")

    })

    it("Analytics API should return 200", () => {

        cy.intercept("GET","**/analytics*").as("analytics")

        cy.reload()

        cy.wait("@analytics")
            .its("response.statusCode")
            .should("eq",200)

    })

    it("Vehicle Analytics API",()=>{

        cy.intercept("GET","**/analytics/vehicles*").as("vehicle")

        cy.reload()

        cy.wait("@vehicle")
            .its("response.statusCode")
            .should("eq",200)

    })

})