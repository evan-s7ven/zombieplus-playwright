import { expect, Page } from '@playwright/test'

export class LoginPage {
    private page: Page

    constructor(page: Page) {
        this.page = page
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
}