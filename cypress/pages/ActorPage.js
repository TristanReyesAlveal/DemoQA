class ActorPage {

  unfoldUpcomingMovies() {
    cy.get('label[data-testid*="Upcoming"]').first().scrollIntoView().click();
    
  }

  selectCompletedMovie() {
    const completedStates = ['completed', 'terminación']

  cy.get('li.ipc-metadata-list-summary-item')
    .filter((_, el) => {
      const text = el.innerText.toLowerCase()
      return completedStates.some(state => text.includes(state))
    })
  .first()
  .find('a.ipc-metadata-list-summary-item__t')
  .click()
  }

}

export default new ActorPage();