import { expect, Page } from '@playwright/test'

const adminPage = 'http://localhost:3000/admin/movies'


export class MoviesPage {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }

    private async selectCompany(company: string) {
        // O id pertence ao container do React Select; o elemento editÃ¡vel Ã© o input interno.
        const companySelect = this.page.locator('#select_company_id .react-select__indicator')
        await companySelect.click()

        // A busca no select deixa visÃ­vel apenas as empresas que correspondem ao texto.
        const companyOption = this.page.locator('.react-select__option').filter({ hasText: company })
        const selectedCompany = await companyOption.count() > 0 ? company : 'Netflix'

        await this.page
            .locator('.react-select__option')
            .filter({ hasText: selectedCompany })
            .click()
    }

    private async selectYear(release_year: string) {
        // O id pertence ao container do React Select; o elemento editÃ¡vel Ã© o input interno.
        const yearSelect = this.page.locator('#select_year .react-select__indicator')
        await yearSelect.click()

        // A busca no select deixa visÃ­vel apenas as empresas que correspondem ao texto.
        const yearOption = this.page.locator('.react-select__option').filter({ hasText: release_year })
        const selectedYear = await yearOption.count() > 0 ? release_year : '2000'

        await this.page
            .locator('.react-select__option')
            .filter({ hasText: selectedYear })
            .click()
    }

    async isLoggedIn() {
        await this.page.waitForLoadState('networkidle') // navegador aguarda todas as requisições
        await expect(this.page).toHaveURL(adminPage)
        await expect(this.page).toHaveURL(/.*admin/)
    }

    async create(title: string, overview: string, company: string, release_year: number) {

        await this.page.locator('a[href$="register"]').click() //CSS Selector
        //$= É o operador de atributo que significa "termina com" 
        //^= que significa começa 
        //*= que significa contém

        await this.page.locator("#title").fill(title)
        await this.page.locator("#overview").fill(overview)
        await this.selectCompany(company)
        await this.selectYear(release_year.toString())

        await this.page.getByRole('button', {name:'Cadastrar'}).click()
    }
}
