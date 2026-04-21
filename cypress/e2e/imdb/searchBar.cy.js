import HomePage from "../../pages/HomePage";
import SearchResultsPage from "../../pages/SearchResultsPage";
import ActorPage from "../../pages/ActorPage";

describe("IMDb Search Flow", () => {
  it("should search upcoming movies for specific actor", () => {

    HomePage.visit();
    HomePage.searchActor("Nicolas Cage");

    SearchResultsPage.openFirstResult();

    ActorPage.unfoldUpcomingMovies();
    ActorPage.selectCompletedMovie();
  });
  
});