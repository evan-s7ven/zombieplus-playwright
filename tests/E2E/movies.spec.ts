import { test, expect } from '../support';
import { pageUrlAdmin, adminLogin, adminPassword } from '../support/fixtures/constants';
import movies from '../support/fixtures/movies.json';
import { Movie } from '../support/fixtures/constants';
import { executeSQL } from '../support/database';


const movieList = Object.values(movies);
let movie: Movie

test.beforeEach(async ({ page }) => {
    movie = movieList[Math.floor(Math.random() * movieList.length)];
    await executeSQL(`DELETE FROM movies WHERE title = '${movie.title}'`);
    await page.goto(pageUrlAdmin)
})

test.afterEach(async () => {
    await executeSQL(`DELETE FROM movies WHERE title = '${movie.title}'`);
});

test('deve poder cadastrar um novo filme', async ({ page }) => {

    //To log in as an admin
    await page.loginPage.do(adminLogin, adminPassword)

    // Register a movie
    await page.moviePage.create(movie)
    await page.toast.haveText(/Cadastro realizado/)
})

test('não deve poder cadastrar um filme duplicado', async ({ page }) => {

    //To log in as an admin
    await page.loginPage.do(adminLogin, adminPassword)

    // Register a movie
    await page.moviePage.create(movie)
    await page.toast.haveText(/Cadastro realizado/)
    await page.toast.waitToDisappear()

    //Duplicate
    await page.moviePage.create(movie)
    await page.toast.haveText(/já encontra-se cadastrado/)
})

test('não deve poder cadastrar um filme duplicado via API', async ({ page,api }) => {
    await api.setToken()
    await api.postMovie(movie)

    await page.loginPage.do(adminLogin, adminPassword)
    await page.moviePage.create(movie)
    await page.toast.haveText(/já encontra-se cadastrado/)
})

test('não deve cadastrar quando os campos obrigatórios não são preenchidos', async ({ page }) => {

    //To log in as an admin
    await page.loginPage.do(adminLogin, adminPassword)

    //Try register a movie
    await page.moviePage.goForm()
    await page.moviePage.submit()

    await page.moviePage.alertHaveText([
        /informe o título/,
        /informe a sinopse/,
        /informe a empresa distribuidora/,
        /informe o ano de lançamento/
    ])
})
