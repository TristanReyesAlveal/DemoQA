import HomePage from "../../pages/HomePage";
import MenuPage from "../../pages/MenuPage";
import TopBoxOfficePage from "../../pages/TopBoxOfficePage";
import MoviePage from "../../pages/MoviePage";

describe("IMDb Top Box Office Flow", () => {
  it("IMDB-UI-002 - should rate a movie", () => {

    HomePage.visit();
    MenuPage.openMenu();

    MenuPage.selectMainMenuOption();
    MenuPage.selectTopBoxOffice();

    TopBoxOfficePage.selectSecond();
    
    MoviePage.goToRatingSection();
    MoviePage.rateMovie(5);
  });
  
});