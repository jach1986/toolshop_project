import { test, expect } from '../fixtures/testFixtures';
import { RegisterPage } from '../pages/RegisterPage';
import { Login } from '../pages/Login';

const countryTest = 'Australia';
const languageRegisterPage = 'EN';
const urlLogin = process.env.URL_LOGIN!;
const loginPassword = process.env.TOOLSHOP_PASSWORD!;


test.describe.serial('ST-01: Register a new user and login', () => {
    let registeredEmail: string;
    test('TC-001: Register a new user', async ({ page, uniqueEmail, changeLang }) => {    
        const registerNewUser = new RegisterPage(page);    
        await registerNewUser.getRegisterPage();
        await changeLang.changeLanguage(languageRegisterPage);
        await expect(registerNewUser.pageTitle).toBeVisible();
        await registerNewUser.newUserRegister(uniqueEmail, countryTest);
        await expect(page).toHaveURL(process.env.URL_LOGIN!);
        registeredEmail = uniqueEmail;        
    });

    test('TC-002 - Registered user logs in with valid credentials', async ({ page, changeLang }) => {
        const loginTest = new Login(page);
        await loginTest.getLoginPage(urlLogin);
        await changeLang.changeLanguage(languageRegisterPage);
        await expect(loginTest.loginHeading).toBeVisible(); 
        await loginTest.login(registeredEmail, loginPassword);
        await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');            
    });
});

