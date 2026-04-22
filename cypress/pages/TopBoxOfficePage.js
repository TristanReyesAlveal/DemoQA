class TopBoxOfficePage {

    selectFirst() {
        cy.get('li[class="ipc-metadata-list-summary-item"]').first().click();
    }

    selectSecond() {
        cy.get('li[class="ipc-metadata-list-summary-item"]').first().next().find('h3').click();
    }

}
export default new TopBoxOfficePage();