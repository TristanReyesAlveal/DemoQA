import HomePage from "../../pages/HomePage";
import MenuPage from "../../pages/MenuPage";
import Top250Page from "../../pages/Top250Page";
import MoviePage from "../../pages/MoviePage";
import PhotosPage from "../../pages/PhotosPage";

describe("IMDb Test - Shows Photos", () => {

  it("IMDB-UI-003 - should navigate shows and open specific photo", () => {

    HomePage.visit();

    MenuPage.openMenu();
    MenuPage.selectShowsMenu();
    MenuPage.goToTop250TVShows();

    Top250Page.clickBreakingBad();

    MoviePage.goToPhotos();

    //TODO: filter by should go in e2e commands to make it more reusable.
    
  });

});