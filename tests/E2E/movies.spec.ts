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
    await page.loginPage.visit()
    await page.loginPage.submit(adminLogin, adminPassword)
    await page.moviePage.isLoggedIn()

    // Register a movie
    await page.moviePage.create(movie.title, movie.overview, movie.company, movie.release_year)
    await page.toast.haveText(/Cadastro realizado/)
    // Delete
})
