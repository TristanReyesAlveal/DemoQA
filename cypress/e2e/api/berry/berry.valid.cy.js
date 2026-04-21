describe("PokéAPI Berry Endpoint - Valid cases", () => {
  it("Poke-API-001 - should return berry data with valid id", () => {
    cy.request("GET", "https://pokeapi.co/api/v2/berry/1")
      .then((response) => {
        cy.log("Berry Name: " + response.body.name);
        cy.log("Max Harvest: " + response.body.max_harvest);
        
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id", 1);
        expect(response.body).to.have.property("name");
        expect(response.body).to.have.property("growth_time");
        expect(response.body).to.have.property("max_harvest");
      });
  });
  
  it("Poke-API-002 - should return berry data with valid name", () => {
    cy.request("GET", "https://pokeapi.co/api/v2/berry/cheri")
      .then((response) => {
        cy.log("Name: " + response.body.name);
        cy.log("Firmness: " + response.body.firmness.name);
        cy.log("Flavors: " + JSON.stringify(response.body.flavors));
        
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("name", "cheri");
        expect(response.body).to.have.property("firmness");
        expect(response.body.flavors).to.be.an("array");
      });
  });

});