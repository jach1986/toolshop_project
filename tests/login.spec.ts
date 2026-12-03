import { test, expect } from '../fixtures/testFixtures';
import { Login } from '../pages/Login';

const urlLogin = process.env.URL_LOGIN!;

test('TC-001 - Registered user logs in with valid credentials', async ({ page, newUser }) => {
    const loginTest = new Login(page);
    await loginTest.getLoginPage(urlLogin);
    await expect(loginTest.loginHeading).toBeVisible(); 
    await loginTest.login(newUser.email, newUser.password);
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');            
});