import { test, expect } from '../support';
import { pageUrlAdmin, adminLogin, adminPassword, text } from '../support/fixtures/constants';

test.beforeEach(async ({ page }) => {
    await page.goto(pageUrlAdmin)
})

test('deve logar como admin', async ({ page }) => {
    //To log in as an admin
    await page.login.do(adminLogin, adminPassword)
})

test('não deve logar com senha incorreta', async ({ page }) => {
    await page.login.visit()
    await page.login.submit(adminLogin, 'abc123')

    let message = /Ocorreu um erro/

    await page.popup.haveText(message)
})

test('não deve logar quando email é inválido', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('www.teste.com', adminPassword)
    await page.login.alertsHaveText('Email incorreto')
})

test('não deve logar quando email não é preenchido', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('', adminPassword)
    await page.login.alertsHaveText(text)
})

test('não deve logar quando senha não é preenchido', async ({ page }) => {
    await page.login.visit()
    await page.login.submit(adminLogin, '')
    await page.login.alertsHaveText(text)
})

test('não deve logar quando nenhum campo é preenchido', async ({ page }) => {
    await page.login.visit()
    await page.login.submit('', '')
    await page.login.alertsHaveText([text, text])
})
