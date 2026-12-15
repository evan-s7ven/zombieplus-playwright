import { test, expect } from '../support';
import { pageUrl } from '../support/fixtures/constants';
import { faker } from '@faker-js/faker'
import { executeSQL } from '../support/database';

test.beforeEach(async ({ page }) => {
  await page.goto(pageUrl)
  await executeSQL(`DELETE FROM leads`);
})

test('deve cadastrar um lead na fila de espera', async ({ page }) => {
  const name = faker.person.fullName()
  const email = faker.internet.email({
    firstName: faker.person.firstName(),
    lastName: `${faker.string.alphanumeric(5)}`
  }).toLowerCase()

  await page.landing.openLeadModal()
  await page.landing.submitLeadForm(name, email)

  const message =
    'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato.'
  await page.popup.haveText(message)

})

test('não deve cadastrar um lead repetido', async ({ page }) => {
  const name = faker.person.fullName()
  const email = faker.internet.email({
    firstName: faker.person.firstName(),
    lastName: `${faker.string.alphanumeric(5)}`
  }).toLowerCase()

  // Primeiro cadastro
  /* await landingPage.openLeadModal()
  await landingPage.submitLeadForm(name, email)

  await toast.haveText(
    'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!'
  ) */

  const newLead = await page.request.post('http://localhost:3333/leads', {
    data: { name: name, email: email }
  })

  expect(newLead.ok()).toBeTruthy()

  // Segundo cadastro
  await page.landing.openLeadModal()
  await page.landing.submitLeadForm(name, email)

  await page.popup.haveText(/e-mail fornecido/)

})

test('não deve cadastrar com email incorreto', async ({ page }) => {
  await page.landing.openLeadModal()
  await page.landing.submitLeadForm('Tester', 'NaoEmail.com')

  await page.landing.alertHaveText('Email incorreto')
});

test('não deve cadastrar quando o nome não é preenchido', async ({ page }) => {
  await page.landing.openLeadModal()
  await page.landing.submitLeadForm('', 'email@email.com')

  await page.landing.alertHaveText('Campo obrigatório')
});

test('não deve cadastrar quando nenhum campo é preenchido', async ({ page }) => {
  await page.landing.openLeadModal()
  await page.landing.submitLeadForm('', '')

  await page.landing.alertHaveText([
    /Campo/,
    /obrigatório/
  ])
});
