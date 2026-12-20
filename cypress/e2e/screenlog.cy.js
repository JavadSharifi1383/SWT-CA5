describe('ScreenLog main user journey', () => {
    it('registers, logs in, searches, views details, and updates a watchlist item', () => {
        const user = {
            name: 'Sara',
            email: `sara-${Date.now()}@example.com`,
            password: 'Password123'
        };

        // 1. Register a new user with a unique email address.
        cy.visit('/register');
        cy.get('[data-cy=name-input]').type(user.name);
        cy.get('[data-cy=email-input]').type(user.email);
        cy.get('[data-cy=password-input]').type(user.password);
        cy.get('[data-cy=register-submit]').click();
        cy.location('pathname').should('include', '/catalog');
        cy.contains('Your account is ready. Welcome to ScreenLog!').should('be.visible');

        // 2. Log out and log in with the newly created credentials.
        cy.get('[data-cy=logout-button]').click();
        cy.location('pathname').should('include', '/login');
        cy.get('[data-cy=email-input]').type(user.email);
        cy.get('[data-cy=password-input]').type(user.password);
        cy.get('[data-cy=login-submit]').click();
        cy.location('pathname').should('include', '/catalog');
        cy.contains(`Hi, ${user.name}`).should('be.visible');

        // 3. Search for a known title such as Arrival.
        cy.get('[data-cy=search-input]').type('Arrival');
        cy.get('[data-cy=search-submit]').click();
        cy.location('search').should('include', 'q=Arrival');
        cy.get('[data-cy=movie-card]').should('have.length', 1).and('contain', 'Arrival');

        // 4. Open the title details and verify the asynchronous details are displayed.
        cy.intercept('GET', '/api/titles/arrival').as('titleDetails');
        cy.get('[data-cy=details-button]').click();
        cy.wait('@titleDetails').then(({ response }) => {
            expect(response.statusCode).to.eq(200);
            cy.get('[data-cy=dialog-title]').should('be.visible').and('have.text', response.body.title);
            cy.contains(response.body.synopsis).should('be.visible');
            cy.contains(response.body.creator).should('be.visible');
        });
        cy.get('[data-cy=dialog-close]').click();
        cy.get('[data-cy=dialog-title]').should('not.be.visible');

        // 5. Add the title to the watchlist.
        cy.get('[data-cy=add-watchlist-button]').click();
        cy.contains('Added to your watchlist.').should('be.visible');
        cy.get('[data-cy=watchlist-link]').click();
        cy.location('pathname').should('include', '/watchlist');
        cy.get('[data-cy=watchlist-item]').should('have.length', 1).and('contain', 'Arrival');

        // 6. Change its status to COMPLETED and verify the saved value.
        cy.get('[data-cy=status-select]').should('not.have.value', 'COMPLETED');
        cy.get('[data-cy=status-select]').select('COMPLETED');
        cy.get('[data-cy=save-status-button]').click();
        cy.contains('Watch status updated.').should('be.visible');
        cy.reload();
        cy.get('[data-cy=status-select]').should('have.value', 'COMPLETED');
        cy.get('[data-cy=status-select]').find('option:selected').should('have.text', 'Completed');
    });
});
