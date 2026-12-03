import { type Locator, type Page } from '@playwright/test';


export class ChangeLang {
    readonly page: Page;
    readonly langBtn: Locator;    

    constructor (page:Page){
        this.page = page;
        this.langBtn = page.getByRole('button', {name: 'Select language'});        
    }

    async changeLanguage (language: string) {
        const selectLang = this.page.getByRole('menuitem', {name: language, exact: true});
        await this.langBtn.click();
        await selectLang.click();
    }  
};