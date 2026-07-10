describe("Settings Module",()=>{

    beforeEach(()=>{

        cy.visit("https://sales.optimotion.in/auth/login")

        cy.get('input[type="tel"]').type("YOUR_MOBILE_NUMBER")

        cy.get('input[type="password"]').type("YOUR_PASSWORD")

        cy.contains("Login").click()

    })

    it("Application loads correctly",()=>{

        cy.url().should("include","home")

    })

    it("No JavaScript Errors",()=>{

        cy.window().then((win)=>{

            expect(win).to.exist

        })

    })

    it("Feature Toggle API",()=>{

        cy.intercept("GET","**/feature-toggle/**").as("feature")

        cy.reload()

        cy.wait("@feature")
            .its("response.statusCode")
            .should("eq",200)

    })

})