import { test, expect } from '../fixtures/testFixtures';
import { RegisterPage } from '../pages/RegisterPage';
import { Login } from '../pages/Login';

const countryTest = 'Australia';
const languageRegisterPage = 'EN';
const urlLogin = process.env.URL_LOGIN!;
const loginPassword = process.env.TOOLSHOP_PASSWORD!;

test('TC-001: New user can register and then log in', async ({ page, uniqueEmail, changeLang }) => {
    const registerNewUser = new RegisterPage(page);
    const loginTest = new Login(page);

    await test.step('Step 1: Register a new user', async () => {
        await registerNewUser.getRegisterPage();
        await changeLang.changeLanguage(languageRegisterPage);
        await expect(registerNewUser.pageTitle).toBeVisible();
        await registerNewUser.newUserRegister(uniqueEmail, countryTest);
        await expect(registerNewUser.street).not.toHaveValue('');
        await registerNewUser.submitRegister();
        await expect(page).toHaveURL(urlLogin);
    });

    await test.step('Step 2: Log in with the registered user', async () => {
        await loginTest.getLoginPage(urlLogin);
        await changeLang.changeLanguage(languageRegisterPage);
        await expect(loginTest.loginHeading).toBeVisible();
        await loginTest.login(uniqueEmail, loginPassword);
        await expect(page).toHaveURL(/\/account$/);
    });
});
