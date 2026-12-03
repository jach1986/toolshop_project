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

test('TestAPI-002: Try to create a new user with a existing email', async ({ request, newUser }) => {
    const response = await request.post('/users/register', {
        data: {
            first_name: 'Vito',
            last_name: 'Corleone',
            email: newUser.email,
            password: newUser.password,
        }
    });
    console.log(response.status(), await response.text());
    expect(response.status()).toBe(409);
    expect(await response.json()).toMatchObject({
        email: ['A customer with this email address already exists.'],
    });
});