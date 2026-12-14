import { expect, Page } from '@playwright/test'
import { Movie } from '../fixtures/constants'

export class Movies {
    private page: Page

    constructor(page: Page) {
        this.page = page
    }

    private async selectCompany(company: string) {
        // O id pertence ao container do React Select; o elemento editÃ¡vel Ã© o input interno.
        const companySelect = this.page.locator(
            '#select_company_id .react-select__dropdown-indicator'
        )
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
        const yearSelect = this.page.locator(
            '#select_year .react-select__dropdown-indicator'
        )
        await yearSelect.click()

        // A busca no select deixa visÃ­vel apenas as empresas que correspondem ao texto.
        const yearOption = this.page.locator('.react-select__option').filter({ hasText: release_year })
        const selectedYear = await yearOption.count() > 0 ? release_year : '2000'

        await this.page
            .locator('.react-select__option')
            .filter({ hasText: selectedYear })
            .click()
    }



    async goForm() {
        await this.page.locator('a[href$="register"]').click() //CSS Selector
        //$= É o operador de atributo que significa "termina com" 
        //^= que significa começa 
        //*= que significa contém
    }

    async submit() {
        await this.page.getByRole('button', { name: 'Cadastrar' }).click()
    }

    async selectCover(cover: string) {
        await this.page.getByLabel('Poster').setInputFiles(`tests/support/fixtures/${cover}`)
    }

    async selectFeatured(featured: boolean) {
        if (featured) {
            await this.page.locator('.featured .react-switch').click()
        }
    }

    async create({
        title,
        overview,
        company,
        release_year,
        cover,
        featured,
    }: Movie) {

        await this.goForm()

        await this.page.locator("#title").fill(title)
        await this.page.locator("#overview").fill(overview)
        await this.selectCompany(company)
        await this.selectYear(release_year.toString())
        await this.selectCover(cover)
        await this.selectFeatured(featured)

        await this.submit()
    }

    async alertHaveText(target: string | RegExp | RegExp[]) {
        await expect(this.page.locator('.alert')).toHaveText(target)
    }

    async alertAllAreRequired() {
        const alerts = this.page.locator('.alert')

        await expect(alerts.first()).toBeVisible()

        const texts = await alerts.allTextContents()

        expect(texts.length).toBeGreaterThan(0)
        expect(texts.every(text => text.includes('Campo obrigatório'))).toBeTruthy()
    }

    async removeMovie(title: string){
        await this.page.getByRole('row',{name: title}).getByRole('button').click()
        await this.page.click('.confirm-removal')
    }

    async search(target: string){
        await this.page.getByPlaceholder('Busque pelo nome').fill(target)
        await this.page.click('.actions button')
    }

    async shouldHaveSearchResults(expectedMovies: Movie[]) {
        const movieRows = this.page.getByRole('row').filter({
            has: this.page.getByRole('cell')
        })

        await expect(movieRows).toHaveCount(expectedMovies.length)

        for (const { title } of expectedMovies) {
            await expect(movieRows.filter({ hasText: title })).toHaveCount(1)
        }
    }
}
