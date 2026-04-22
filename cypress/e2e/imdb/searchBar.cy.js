import HomePage from "../../pages/HomePage";
import SearchResultsPage from "../../pages/SearchResultsPage";
import ActorPage from "../../pages/ActorPage";

describe("IMDb Search Flow", () => {

  it("IMDB-UI-001 - should search upcoming movies for specific actor", () => {

  cy.fixture('testData').then((data) => {

    HomePage.visit();
    HomePage.searchBar(data.actorName);

    SearchResultsPage.openFirstResult();

    ActorPage.unfoldUpcomingMovies();
    ActorPage.selectCompletedMovie();
  });

});
  
});