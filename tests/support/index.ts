import { test as base, Page } from '@playwright/test';
import { Login } from '../actions/Login'
import { Toast } from '../actions/Components'
import { Movies } from '../actions/Movies';
import { Leads } from '../actions/Leads'

type AppPage = Page & {
    landingPage: Leads;
    loginPage: Login;
    moviePage: Movies;
    toast: Toast;
}

export const test = base.extend<{ page: AppPage }>({
    page: async ({ page }, use) => {
        const appPage = page as AppPage;

        appPage.landingPage = new Leads(page);
        appPage.loginPage = new Login(page);
        appPage.moviePage = new Movies(page);
        appPage.toast = new Toast(page);

        await use(appPage);
    },
});

export { expect } from '@playwright/test';
