import {Page,Locator} from '@playwright/test'
import {TEST_DATA} from '../data/testData'

export class ContactUsPage
{

     page: Page;
     contactusLink: Locator;
     nameField: Locator;
     emailField:Locator;
     subjectField:Locator;
     messageField:Locator;
     uploadfile:Locator;
     submitbutton:Locator;
     homebutton:Locator;


    constructor(page:Page)
    {
            this.page = page;
            this.contactusLink = page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[8]/a');
            this.nameField = page.locator('//*[@id="contact-us-form"]/div[1]/input');
            this.emailField=page.locator('//*[@id="contact-us-form"]/div[2]/input');
            this.subjectField=page.locator('//*[@id="contact-us-form"]/div[3]/input');
            this.messageField=page.locator('//*[@id="message"]');
            this.uploadfile=page.locator('//*[@id="contact-us-form"]/div[5]/input');
            this.submitbutton=page.locator('//*[@id="contact-us-form"]/div[6]/input');
            this.homebutton=page.locator('//*[@id="form-section"]/a/span');
    }

    async contactusLinkClick()
    {
        await this.contactusLink.click();
    }
    async contactusform()
    {
        await this.nameField.fill(TEST_DATA.contactusinfo.name);
        await this.emailField.fill(TEST_DATA.contactusinfo.email());
        await this.subjectField.fill(TEST_DATA.contactusinfo.subject);
        await this.messageField.fill(TEST_DATA.contactusinfo.message);
        await this.uploadfile.setInputFiles(TEST_DATA.contactusinfo.file);
        
    }
    async handleConfirmBox()
     {
        this.page.on('dialog', async (dialog) => {
        console.log(dialog.message());
        await dialog.accept();
        });
        await this.submitbutton.click();
    }
    
    async homebuttonclick()
    {
        await this.homebutton.click();
    }
}