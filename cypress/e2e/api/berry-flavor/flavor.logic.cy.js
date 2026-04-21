describe("PokéAPI Berry Flavor Endpoint - Logic cases", () => {
  it("Poke-API-006 - should find spicy berry with highest potency and verify it", () => {
    cy.request("GET", "https://pokeapi.co/api/v2/berry-flavor/spicy")
      .then((response) => {
        expect(response.status).to.eq(200);
        
        const spicyBerries = response.body.berries;

        if (spicyBerries.length === 0) {
          cy.log("No spicy berries found - skipping test");
          cy.skip();
        }

        expect(spicyBerries.length).to.be.greaterThan(0);
        
        // Find berry with highest potency
        const highestPotencyBerry = spicyBerries.reduce((prev, current) => 
          prev.potency > current.potency ? prev : current
        );
        
        const berryName = highestPotencyBerry.berry.name;
        cy.log("Highest potency spicy berry: " + berryName);
        cy.log("Potency: " + highestPotencyBerry.potency);
        
        // Call berry endpoint with the name
        cy.request({
          method: "GET",
          url: `https://pokeapi.co/api/v2/berry/${berryName}`,
          failOnStatusCode: false
        })
          .then((berryResponse) => {
            //expect(berryResponse.status).to.eq(200);
            if (berryResponse.status !== 200) {
              cy.log("Error: Failed to fetch berry - Status: " + berryResponse.status);
              expect(berryResponse.status).to.eq(200, `Berry API returned status ${berryResponse.status}`);
              return;
            }
            expect(berryResponse.body).to.have.property("name", berryName);
            expect(berryResponse.body.flavors).to.be.an("array");
            
            // Verify spicy flavor is in the berry
            const hasSpicyFlavor = berryResponse.body.flavors.some(
              flavor => flavor.flavor.name === "spicy"
            );
            expect(hasSpicyFlavor).to.be.true;
          });
      });
  });

});