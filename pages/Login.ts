import { type Locator, type Page } from '@playwright/test';

export class Login {
    readonly page: Page;    
    readonly inputEmail: Locator;
    readonly inputPassword: Locator;
    readonly loginBtn: Locator;
    readonly loginHeading: Locator;

    constructor (page: Page) {
        this.page = page;
        this.inputEmail = page.getByPlaceholder('Your email');
        this.inputPassword = page.getByPlaceholder('Your password'); 
        this.loginBtn = page.getByRole('button', { name: 'Login'});       
        this.loginHeading = page.getByRole('heading', { name: 'Login'});
    }

    // To get login page
    async getLoginPage (url: string){
        await this.page.goto(url);
    }
    
    async login (userName: string, password: string){
        await this.inputEmail.fill(userName);
        await this.inputPassword.fill(password);
        await this.loginBtn.click();
    }    
}