import {Page,Locator} from '@playwright/test'
import {TEST_DATA} from '../data/testData'

export class HomePage
{

     page: Page;
     email_link: Locator;
     arrowbutton:Locator;
     scrollupbutton:Locator;
     

     constructor(page:Page)
    {
            this.page = page;
            this.email_link = page.locator('//*[@id="susbscribe_email"]');
            this.arrowbutton=page.locator('//*[@id="subscribe"]/i');
            this.scrollupbutton=page.locator('//*[@id="scrollUp"]/i')
            

    }

    async subscriptionClick()
    {
        await this.email_link.fill(TEST_DATA.home.email);
        await this.arrowbutton.click();
    }
    async scrollupbuttonClick()
    {
        await this.scrollupbutton.click();
    }
}