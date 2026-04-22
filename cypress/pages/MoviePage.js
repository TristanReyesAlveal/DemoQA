class MoviePage {
  
  goToRatingSection() {
    cy.get('[data-testid="hero-rating-bar__aggregate-rating"]:visible')
    .scrollIntoView()
    .click();
    cy.get('button[aria-label*=" "]', {timeout: 5000}).should('exist');
  }

  rateMovie(rating) {
    cy.get('[data-testid="rating-button__user-rating"]').click();
    // Matches "Rate 5", "Calificar 5", "Évaluer 5", etc.
    cy.get('[role="dialog"]')
      .find(`button[aria-label*="${rating}"]`)
      .click({ force: true })
  }

  goToPhotos() {
    cy.get('a[data-testid*="hero__photo-link"]').click();
  }

}

export default new MoviePage();