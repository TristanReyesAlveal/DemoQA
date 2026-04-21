class MoviePage {

  getTitle() {
    return cy.get("h1");
  }

  getRating() {
    return cy.get('[data-testid="hero-rating-bar__aggregate-rating__score"]');
  }
  
}

export default new MoviePage();