import { expect, Page } from '@playwright/test'
export class Toast {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }
    async haveText(message: string | RegExp) {
        await expect(this.page.locator('.toast').last()).toHaveText(message)
    }

    async waitToDisappear() {
        await expect(this.page.locator('.toast')).toHaveCount(0)
    }
}
