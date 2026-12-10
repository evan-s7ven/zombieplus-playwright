import { expect, Page } from '@playwright/test'
import { AdminMoviesPage } from '../support/fixtures/constants'


export class Login {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }

    async do(login: string, password: string) {
        await this.visit()
        await this.submit(login, password)
        await this.isLoggedIn()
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

    async isLoggedIn() {
        await this.page.waitForLoadState('networkidle') // navegador aguarda todas as requisições
        await expect(this.page).toHaveURL(AdminMoviesPage)
        await expect(this.page).toHaveURL(/.*admin/)
    }
}