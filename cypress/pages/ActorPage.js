class ActorPage {

  unfoldUpcomingMovies() {
    cy.get('label[data-testid*="Upcoming"]').first().scrollIntoView().click();
    
  }

  selectCompletedMovie() {
    cy.contains('a', 'Completed').click();
  }

}

export default new ActorPage();