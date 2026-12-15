import { expect, Page } from '@playwright/test'
import { AdminMoviesPage, AdminTvShowsPage } from '../fixtures/constants'


export class Login {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }

    async do(login: string, password: string) {
        await this.visit()
        await this.submit(login, password)
        await this.isLoggedIn('Admin')
    }

    async goTvShows(){
        await this.page.goto(AdminTvShowsPage)
        await expect(this.page).toHaveURL(AdminTvShowsPage)
    }

    async visit() {
        const loginForm = this.page.locator('.login-form')
        await expect(loginForm).toBeVisible()
    }

    async submit(login: string, password: string) {
        await this.page.getByPlaceholder('E-mail').fill(login)
        await this.page.getByPlaceholder('Senha').fill(password)
        await this.page.getByRole('button', { name: 'Entrar' }).click()
    }

    async alertsHaveText(text: string | RegExp | RegExp[]) {
        await expect(this.page.locator('span[class$="alert"]')).toHaveText(text)
    }

    async isLoggedIn(username: string) {
        const loggedUser = this.page.locator('.logged-user')

        await expect(loggedUser).toHaveText(new RegExp(username))
        await expect(this.page).toHaveURL(AdminMoviesPage)
    }
}