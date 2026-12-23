import {Page,Locator} from '@playwright/test'
import {TEST_DATA} from '../data/testData'

export class TestCasePage
{

     page: Page;
     testcaseLink: Locator;

     constructor(page:Page)
    {
            this.page = page;
            this.testcaseLink = page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[5]/a');
    }

    async testcaseLinkClick()
    {
        await this.testcaseLink.click();
    }
}