import { test, expect } from '../support';
import { pageUrl } from '../support/fixtures/constants';
import { faker } from '@faker-js/faker'

test.beforeEach(async ({ page }) => {
  await page.goto(pageUrl)
})

test('deve cadastrar um lead na fila de espera', async ({ page }) => {
  const name = faker.person.fullName()
  const email = faker.internet.email({
    firstName: faker.person.firstName(),
    lastName: `${faker.string.alphanumeric(5)}`
  }).toLowerCase()

  await page.landingPage.openLeadModal()
  await page.landingPage.submitLeadForm(name, email)

  const message =
    'Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!'
  await page.toast.haveText(message)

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
  await page.landingPage.openLeadModal()
  await page.landingPage.submitLeadForm(name, email)

  await page.toast.haveText(
    'O endereço de e-mail fornecido já está registrado em nossa fila de espera.'
  )

})

test('não deve cadastrar com email incorreto', async ({ page }) => {
  await page.landingPage.openLeadModal()
  await page.landingPage.submitLeadForm('Tester', 'NaoEmail.com')

  await page.landingPage.alertHaveText('Email incorreto')
});

test('não deve cadastrar quando o nome não é preenchido', async ({ page }) => {
  await page.landingPage.openLeadModal()
  await page.landingPage.submitLeadForm('', 'email@email.com')

  await page.landingPage.alertHaveText('Campo obrigatório')
});

test('não deve cadastrar quando nenhum campo é preenchido', async ({ page }) => {
  await page.landingPage.openLeadModal()
  await page.landingPage.submitLeadForm('', '')

  await page.landingPage.alertHaveText([
    /Campo/,
    /obrigatório/
  ])
});
