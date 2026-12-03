import { randomBytes } from 'crypto';
import { test as base, expect } from '@playwright/test';
import { ChangeLang } from '../pages/ChangeLang';
import { API_URL } from '../utils/env';

type UserName = { firstName: string; lastName: string };
type NewUser = { email: string, password: string };

type TestFixtures = {
    uniqueEmail: string;    // genertes random emails
    changeLang: ChangeLang; // chnages language 
    apiToken: string;       // ask for new token
    apiURL: string;         // API base address
    userName: UserName;     // name of the user to create
    newUser: NewUser;       // user created throught the API
};

export const test = base.extend<TestFixtures>({
    // A new email for every test, so parallel runs and re-runs never collide.
    uniqueEmail: async ({}, use) => {
        const email = `qa.user.${Date.now()}.${Math.floor(Math.random() * 10000)}@example.com`;
        await use(email);
    },

    changeLang: async ( { page }, use) => {
        const changeLang = new ChangeLang(page);
        await use(changeLang);
    },

    apiToken: async ({ request, apiURL }, use) => {
        const response = await request.post(`${apiURL}/users/login`, {
            data: {
                email: process.env.TOOLSHOP_API_USER,
                password: process.env.TOOLSHOP_API_PASS,
            },
        });
        expect(response.status()).toBe(200);
        const { access_token }  = await response.json();
        await use(access_token);
    },
    
    // Options: default values that a test can replace with test.use()
    apiURL: [API_URL, { option: true }],
    userName: [{ firstName: 'Vito', lastName: 'Corleone' }, { option: true }],

    newUser: async ({ request, uniqueEmail, apiURL, userName }, use ) => {
        const user = {
            email: uniqueEmail,
            password: `Zq9!${randomBytes(9).toString('base64url')}`,
        };

        const response = await request.post(`${apiURL}/users/register`, {
            data: {
                first_name: userName.firstName,
                last_name: userName.lastName,
                ...user,
            },            
        });
        expect(response.status(), await response.text()).toBe(201);

        await use(user); // returns a created user

    },    
});

export { expect } from '@playwright/test';
