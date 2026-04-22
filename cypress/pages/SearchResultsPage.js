class SearchResultsPage {

  openFirstResult() {
    cy.get('[class*="summary-item"] h3')
      .first()
      .click();
  }
  
}

export default new SearchResultsPage();