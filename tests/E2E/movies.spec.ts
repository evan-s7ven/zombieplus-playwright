import { test, expect } from '../support';
import { pageUrlAdmin, adminLogin, adminPassword, text } from '../support/fixtures/constants';
import movies from '../support/fixtures/movies.json';
import { executeSQL } from '../support/database';

const movieList = Object.values(movies);
let movie: (typeof movieList)[number];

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
    await page.moviePage.create(movie.title, movie.overview, movie.company, movie.release_year)
    await page.toast.haveText(/Cadastro realizado/)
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