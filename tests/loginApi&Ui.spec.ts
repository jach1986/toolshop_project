import { test, expect } from '../fixtures/testFixtures';
import { Login } from '../pages/Login';
import users from '../data/users.json'; 

const urlLogin = process.env.URL_LOGIN!;
// const loginUsername = process.env.TOOLSHOP_USERNAME!;
// const loginPassword = process.env.TOOLSHOP_PASSWORD!;

users.forEach((user, index) => {
    test.describe(`User ${index + 1}: ${user.firstName} ${user.lastName}`, () =>{
        test.use({ userName: user });
        test('TC-001: created by API can log in through the UI', async ( { page, newUser, changeLang } ) => {
            const loginPage = new Login(page);
            await loginPage.getLoginPage(urlLogin);
            await changeLang.changeLanguage('EN');
            await loginPage.login(newUser.email, newUser.password);
            await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
        });
    });
});