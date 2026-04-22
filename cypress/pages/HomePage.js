class HomePage {

  visit() {
    cy.visit("https://www.imdb.com");
    cy.get('.searchform__inputContainer').should('be.visible');
  }

  searchBar(element) {
    cy.get('.searchform__inputContainer').type(element);
    cy.get('button[type="submit"]').click();
  }

}

export default new HomePage();