class Top250Page {

  clickBreakingBad() {
    cy.get('a[href*="/title/tt0903747"] h3').click();
  }

}

export default new Top250Page();