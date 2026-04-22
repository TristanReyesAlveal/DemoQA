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

}
export default new MenuPage();