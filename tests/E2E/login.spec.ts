import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage'
import { Toast } from '../pages/Components'
import { MoviesPage } from '../pages/MoviesPage';
import { pageUrlAdmin, adminLogin, adminPassword, text } from '../support/fixtures/constants';

let loginPage: LoginPage
let toast: Toast
let moviePage: MoviesPage

test.beforeEach(async ({ page }) => {
    await page.goto(pageUrlAdmin)
    loginPage = new LoginPage(page)
    toast = new Toast(page)
    moviePage = new MoviesPage(page)
})

test('deve logar como admin', async ({ page }) => {
    await loginPage.visit()
    await loginPage.submit(adminLogin,adminPassword)
    await moviePage.isLoggedIn()
})

test('não deve logar com senha incorreta', async ({ page }) => {
    await loginPage.visit()
    await loginPage.submit(adminLogin,'abc123')

    let message = /Ocorreu um erro/
    
    await toast.haveText(message)
})

test('não deve logar quando email é inválido', async ({ page }) => {
    await loginPage.visit()
    await loginPage.submit('www.teste.com',adminPassword)
    await loginPage.alertsHaveText('Email incorreto')
})

test('não deve logar quando email não é preenchido', async ({ page }) => {
    await loginPage.visit()
    await loginPage.submit('',adminPassword)
    await loginPage.alertsHaveText(text)
})

test('não deve logar quando senha não é preenchido', async ({ page }) => {
    await loginPage.visit()
    await loginPage.submit(adminLogin,'')
    await loginPage.alertsHaveText(text)
})

test('não deve logar quando nenhum campo é preenchido', async ({ page }) => {
    await loginPage.visit()
    await loginPage.submit('','')
    await loginPage.alertsHaveText([text,text])
})
