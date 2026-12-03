import { test, expect } from '../../fixtures/testFixtures';

test('TestAPI-001: Create a new user', async ({ request, uniqueEmail }) => {
    const response = await request.post('/users/register', {
        data: {
            first_name: 'Vito',
            last_name: 'Corleone',
            email: uniqueEmail,
            password: process.env.TOOLSHOP_API_PASS,
        }
    });
    console.log(response.status(), await response.text());
    expect(response.status()).toBe(201);
    expect(await response.json()).toMatchObject({
        first_name: 'Vito',
        last_name: 'Corleone',
        email: uniqueEmail
    });
});