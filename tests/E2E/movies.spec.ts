import { test, expect } from '../support';
import { pageUrlAdmin, adminLogin, adminPassword } from '../support/fixtures/constants';
import movies from '../support/fixtures/movies.json';
import { Movie } from '../support/fixtures/constants';
import { executeSQL } from '../support/database';


const movieList = Object.values(movies);
const zombieMovies = movieList.filter(movie =>
    movie.title.toLocaleLowerCase().includes('zumbi')
)
let movie: Movie

test.beforeEach(async ({ page }) => {
    movie = movieList[Math.floor(Math.random() * movieList.length)];
    await executeSQL(`DELETE FROM movies WHERE title = '${movie.title}'`);
    await page.goto(pageUrlAdmin)
})

test.afterEach(async () => {
    if (movie) {
        await executeSQL(`DELETE FROM movies WHERE title = '${movie.title}'`);
    }
    await Promise.all(
        zombieMovies.map(({ title }) =>
            executeSQL(`DELETE FROM movies WHERE title = '${title}'`)
        )
    )
});

test('deve poder cadastrar um novo filme', async ({ page }) => {

    //To log in as an admin
    await page.login.do(adminLogin, adminPassword)

    // Register a movie
    await page.movie.create(movie)
    await page.popup.haveText(`${movie.title}`)
})

test('não deve poder cadastrar um filme duplicado', async ({ page }) => {

    //To log in as an admin
    await page.login.do(adminLogin, adminPassword)

    // Register a movie
    await page.movie.create(movie)
    await page.popup.haveText(`${movie.title}`)
    //await page.popup.waitToDisappear()

    //Duplicate
    await page.movie.create(movie)
    await page.popup.haveText(`${movie.title}`)
})

test('não deve poder cadastrar um filme duplicado via API', async ({ page, api }) => {

    await api.postMovie(movie)

    await page.login.do(adminLogin, adminPassword)
    await page.movie.create(movie)
    await page.popup.haveText(`${movie.title}`)
})

test('não deve cadastrar quando os campos obrigatórios não são preenchidos', async ({ page }) => {
    //To log in as an admin
    await page.login.do(adminLogin, adminPassword)

    //Try register a movie
    await page.movie.goForm()
    await page.movie.submit()

    await page.movie.alertAllAreRequired()
})

test('deve remover um filme cadastrado', async ({ page, api }) => {
    await api.postMovie(movie)

    await page.login.do(adminLogin, adminPassword)

    await page.movie.removeMovie(movie.title)

    await page.popup.haveText(/removido/)

})

test('deve buscar pelo termo zumbi', async ({ page, api }) => {
    await Promise.all(
        zombieMovies.map(({ title }) =>
            executeSQL(`DELETE FROM movies WHERE title = '${title}'`)
        )
    )
    await Promise.all(zombieMovies.map(movie => api.postMovie(movie)))

    await page.login.do(adminLogin, adminPassword)
    await page.movie.search('zumbi')
    await page.movie.shouldHaveSearchResults(zombieMovies)
})
