import { type Locator, type Page } from '@playwright/test';


const urlRegister = process.env.URL_REGISTER!;
const formFirstName = 'Andres';
const formLastName = 'Cruz';
const formBirthDate = '1986-10-07';
const formPostalCode = '5061';
const formHouseNum = '7';
const formPhone = '325415698';
const formPassword = process.env.TOOLSHOP_PASSWORD!;

export class RegisterPage {
    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly birthDate: Locator;
    readonly country: Locator;
    readonly countrySelect: Locator;
    readonly postalCode: Locator;
    readonly houseNum: Locator;
    readonly street: Locator;
    readonly phone: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly submit: Locator;
    readonly pageTitle: Locator;    

    constructor( page:Page ){
        this.page = page;
        this.firstName = page.getByRole('textbox', { name: 'First name', exact: true });
        this.lastName = page.getByRole('textbox', { name: 'Last name', exact: true });
        this.birthDate = page.getByRole('textbox', { name: 'Date of Birth *' });
        this.country = page.getByRole('combobox', { name: 'Country', exact: true });
        this.countrySelect = page.getByRole('combobox', { name: 'Country', exact: true })//.selectOption({ label: FormCountry });
        this.postalCode = page.getByRole('textbox', { name: 'Postal code' });
        this.houseNum = page.getByRole('textbox', { name: 'House number' });
        this.street = page.getByRole('textbox', { name: 'Street' });
        this.phone = page.getByRole('textbox', { name: 'Phone', exact: true });
        this.email = page.getByRole('textbox', { name: 'Email address' });
        this.password = page.getByRole('textbox', { name: 'Password', exact: true });
        this.submit = page.getByRole('button', { name: 'Register', exact: true }); 
        this.pageTitle = page.getByRole('heading', { name: 'Customer registration'});

    }

    async getRegisterPage () {
        await this.page.goto(urlRegister);
    }

    async newUserRegister (email: string, country: string) {                
        await this.firstName.fill(formFirstName);
        await this.lastName.fill(formLastName);
        await this.birthDate.fill(formBirthDate);
        await this.countrySelect.selectOption({ label: country });
        await this.postalCode.fill(formPostalCode);
        await this.houseNum.fill(formHouseNum);
        await this.phone.fill(formPhone);
        await this.email.fill(email);
        await this.password.fill(formPassword);
        //await this.submit.click();
    }

    async submitRegister(){
        await this.submit.click();
    }

};

