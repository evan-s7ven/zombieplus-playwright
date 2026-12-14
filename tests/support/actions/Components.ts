import { expect, Page } from '@playwright/test'

export class Popup {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }
    async haveText(message: string | RegExp) {
        await expect(this.page.locator('.swal2-html-container')).toContainText(message)
        await this.page.getByRole('button', { name: 'Ok' }).click()
    }

    /* async waitToDisappear() {
            await expect(this.page.locator('.toast')).toHaveCount(0) 
        } */
}
