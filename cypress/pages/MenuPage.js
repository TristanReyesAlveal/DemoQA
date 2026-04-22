class MenuPage {

    openMenu() {
        cy.get('label[id="imdbHeader-navDrawerOpen"]').click();
    }

    selectMainMenuOption() {
        cy.get('span[class="navlinkcat__itemTitle"]').first().click();
    }

    selectTopBoxOffice() {
        cy.get('a[href*="chart/boxoffice/?ref_=hm_nv_menu"]').click();
    }

    selectShowsMenu() {
        cy.get('span[class="navlinkcat__itemTitle"]').eq(1).click();
    }

    goToTop250TVShows() {
        cy.get('a[href*="/chart/toptv"]').click();
    }

}

export default new MenuPage();