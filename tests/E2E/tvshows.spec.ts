import { test } from '../support';
import { pageUrlAdmin, adminLogin, adminPassword } from '../support/fixtures/constants';
import tvshows from '../support/fixtures/tvshows.json';
import { Tvshow } from '../support/fixtures/constants';
import { executeSQL } from '../support/database';

const tvshowList = Object.values(tvshows);
const zombieTvShows = tvshowList.filter(tvshow =>
    tvshow.title.toLocaleLowerCase().includes('zombie')
)
let tvshow: Tvshow

test.beforeEach(async ({ page }) => {
    tvshow = tvshowList[Math.floor(Math.random() * tvshowList.length)];
    await executeSQL(`DELETE FROM tvshows WHERE title = '${tvshow.title}'`);
    await page.goto(pageUrlAdmin)
})

test.afterEach(async () => {
    if (tvshow) {
        await executeSQL(`DELETE FROM tvshows WHERE title = '${tvshow.title}'`);
    }
    await Promise.all(
        zombieTvShows.map(({ title }) =>
            executeSQL(`DELETE FROM tvshows WHERE title = '${title}'`))
    )
});


test('deve poder cadastrar um novo seriado', async ({ page }) => {

    //To log in as an admin
    await page.login.do(adminLogin, adminPassword)
    await page.login.goTvShows()

    // Register a tvshow
    await page.tvshow.create(tvshow)
    await page.popup.haveText(`${tvshow.title}`)
})

test('não deve poder cadastrar um seriado duplicado', async ({ page }) => {

    //To log in as an admin
    await page.login.do(adminLogin, adminPassword)
    await page.login.goTvShows()

    // Register a movie
    await page.tvshow.create(tvshow)
    await page.popup.haveText(`${tvshow.title}`)

    //Duplicate
    await page.tvshow.create(tvshow)
    await page.popup.haveText(`${tvshow.title}`)
})

test('não deve poder cadastrar um seriado duplicado via API', async ({ page, api }) => {

    await api.postTvShow(tvshow)

    await page.login.do(adminLogin, adminPassword)
    await page.login.goTvShows()

    await page.tvshow.create(tvshow)
    await page.popup.haveText(`${tvshow.title}`)
})

test('não deve cadastrar quando os campos obrigatórios não são preenchidos', async ({ page }) => {
    //To log in as an admin
    await page.login.do(adminLogin, adminPassword)
    await page.login.goTvShows()

    //Try register a movie
    await page.tvshow.goForm()
    await page.tvshow.submit()

    await page.tvshow.alertAllAreRequired()
})

test('deve remover uma serie cadastrada', async ({ page, api }) => {
    await api.postTvShow(tvshow)

    await page.login.do(adminLogin, adminPassword)
    await page.login.goTvShows()

    await page.tvshow.removeTvShow(tvshow.title)

    await page.popup.haveText(/removida/)

})

test('deve buscar pelo termo zumbi', async ({ page, api }) => {
    await Promise.all(
        zombieTvShows.map(({ title }) =>
            executeSQL(`DELETE FROM tvshows WHERE title = '${title}'`)
        )
    )
    await Promise.all(zombieTvShows.map(tvshow => api.postTvShow(tvshow)))

    await page.login.do(adminLogin, adminPassword)
    await page.login.goTvShows()
    await page.tvshow.search('zombie')
    await page.tvshow.shouldHaveSearchResults(zombieTvShows)
})
