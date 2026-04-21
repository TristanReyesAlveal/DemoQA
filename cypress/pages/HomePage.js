class HomePage {

  visit() {
    cy.visit("https://www.imdb.com");
    cy.get('.searchform__inputContainer').should('be.visible');
  }

  searchActor(actorName) {
    cy.get('.searchform__inputContainer').type(actorName);
    cy.get('button[type="submit"]').click();
  }

}

export default new HomePage();