describe("User Module",()=>{

    beforeEach(()=>{

        cy.visit("https://sales.optimotion.in/auth/login")

        cy.get('input[type="tel"]').type("YOUR_MOBILE_NUMBER")

        cy.get('input[type="password"]').type("YOUR_PASSWORD")

        cy.contains("Login").click()

    })

    it("Search User Page",()=>{

        cy.visit("https://sales.optimotion.in/search-user")

        cy.url().should("include","search-user")

    })

    it("Search Existing User",()=>{

        cy.visit("https://sales.optimotion.in/search-user")

        cy.get('input').first().type("96446")

        cy.wait(2000)

    })

    it("Users API",()=>{

        cy.intercept("GET","**/customer/all-users*").as("users")

        cy.visit("https://sales.optimotion.in/search-user")

        cy.get('input').first().type("96446")

        cy.wait("@users")
            .its("response.statusCode")
            .should("eq",200)

    })

})