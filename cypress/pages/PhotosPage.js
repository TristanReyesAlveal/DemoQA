class PhotosPage {

  filterByDannyTrejo() {
    //TODO: filter by should go in e2e commands to make it more reusable.
    cy.visit('https://www.imdb.com/title/tt0903747/mediaindex?refine=nm0001803');
  }

  clickSecondImage() {
    cy.get('[data-testid="media-grid"] img').eq(1).click();
  }

}

export default new PhotosPage();