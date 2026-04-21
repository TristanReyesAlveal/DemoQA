describe("PokéAPI Berry Endpoint - Invalid cases", () => {
    it("Poke-API-003 - should return error with invalid id", () => {
    cy.request({
      method: "GET",
      url: "https://pokeapi.co/api/v2/berry/99999",
      failOnStatusCode: false
    })
      .then((response) => {
        expect(response.status).to.eq(404);
      });
  });

  it("Poke-API-004 - should return error with invalid name", () => {
    cy.request({
      method: "GET",
      url: "https://pokeapi.co/api/v2/berry/invalidberry123",
      failOnStatusCode: false
    })
      .then((response) => {
        expect(response.status).to.eq(404);
      });
  });

});