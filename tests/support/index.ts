import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'
import { Toast } from '../pages/Components'
import { MoviesPage } from '../pages/MoviesPage';
import { LandingPage } from '../pages/LandingPage'

type AppPage = Page & {
    landingPage: LandingPage;
    loginPage: LoginPage;
    moviePage: MoviesPage;
    toast: Toast;
}

export const test = base.extend<{ page: AppPage }>({
    page: async ({ page }, use) => {
        const appPage = page as AppPage;

        appPage.landingPage = new LandingPage(page);
        appPage.loginPage = new LoginPage(page);
        appPage.moviePage = new MoviesPage(page);
        appPage.toast = new Toast(page);

        await use(appPage);
    },
});

export { expect } from '@playwright/test';
