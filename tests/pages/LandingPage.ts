import { expect, Page, Locator } from '@playwright/test'

export class LandingPage {
    private page: Page
    private modal: Locator

    constructor(page: Page) {
        this.page = page
        this.modal = page.getByTestId('modal')
    }

    async openLeadModal() {
        const play = this.page.getByRole('button', { name: /Aperte o play/ })
        await play.click() 

        await expect(this.modal).toBeVisible()
        await expect(this.modal.getByRole('heading')).toHaveText('Fila de espera')
    }

    async submitLeadForm(name: string, email: string) {
        await this.modal.locator('#name').fill(name)
        await this.modal.locator('#email').fill(email)
        await this.modal.getByRole('button', { name: 'Quero entrar na fila!' }).click()
    }
    
    async alertHaveText(target: string | RegExp | RegExp[]) {
        await expect(this.page.locator('.alert')).toHaveText(target)
    }
}