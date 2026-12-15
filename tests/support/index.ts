import { test as base, Page } from '@playwright/test';
import { Login } from './actions/Login'
import { Popup } from './actions/Components'
import { Movies } from './actions/Movies';
import { Tvshows } from './actions/Tvshows';
import { Leads } from './actions/Leads'
import { Api } from './api';

type AppPage = Page & {
    landing: Leads;
    login: Login;
    movie: Movies;
    tvshow: Tvshows;
    popup: Popup;
}

export const test = base.extend<{ page: AppPage; api: Api }>({
    page: async ({ page }, use) => {
        const appPage = page as AppPage;

        appPage.landing = new Leads(page);
        appPage.login = new Login(page);
        appPage.movie = new Movies(page);
        appPage.tvshow = new Tvshows(page);
        appPage.popup = new Popup(page);

        await use(appPage);
    },
    api: async ({ request }, use) => {
        const api = new Api(request)
        await api.setToken()
        await use(api)
    }
});

export { expect } from '@playwright/test';
