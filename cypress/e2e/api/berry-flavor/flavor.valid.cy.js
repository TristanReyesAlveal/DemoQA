describe("PokéAPI Berry Flavor Endpoint - Valid cases", () => {
 it("Poke-API-005 - should return berry-flavor data with valid name", () => {
    cy.request("GET", "https://pokeapi.co/api/v2/berry-flavor/spicy")
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("name", "spicy");
        expect(response.body).to.have.property("berries").and.be.an("array");
      });
  });

});