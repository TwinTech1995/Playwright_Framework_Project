import {Page,Locator} from '@playwright/test'
import {TEST_DATA} from '../data/testData'

export class ProductPage
{

     page: Page;
     productLink: Locator;
     viewproduct:Locator;
     producthover:Locator;
     addtocart1:Locator;
     continueshopping:Locator;
     brandname_madame:Locator
     your_name:Locator;
     email_address:Locator;
     review:Locator;
     submitbutton:Locator;
     brandname_HM:Locator
     womenLink:Locator;
     dressLink:Locator;
     menLink:Locator;
     tshirtsLink:Locator;

     constructor(page:Page)
    {
            this.page = page;
            this.productLink = page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[2]/a');
            this.viewproduct=page.locator('xpath=/html/body/section[2]/div/div/div[2]/div/div[2]/div/div[2]/ul/li/a');
            this.producthover = page.locator('.product-image-wrapper');
            this.addtocart1 = page.locator('.product-overlay a.add-to-cart');
            this.continueshopping=page.locator('//*[@id="cartModal"]/div/div/div[3]/button');
            this.brandname_madame = page.locator('.brands-name').getByRole('link', { name: /Madame/i });
            this.your_name=page.locator('//*[@id="name"]');
            this.email_address=page.locator('//*[@id="email"]');
            this.review=page.locator('//*[@id="review"]');
            this.submitbutton=page.locator('//*[@id="button-review"]');
            this.brandname_HM=page.locator('.brands-name').getByRole('link', { name: /H&M/i });
            this.womenLink=page.locator('//*[@id="accordian"]/div[1]/div[1]/h4/a');
            this.dressLink=page.locator('//*[@id="Women"]/div/ul/li[1]/a');
            this.menLink=page.locator('//*[@id="accordian"]/div[2]/div[1]/h4/a');
            this.tshirtsLink=page.locator('//*[@id="Men"]/div/ul/li[1]/a');
           
    }

    async productLinkClick()
    {
        await this.productLink.click();
    }

    async viewproductClick()
    {
        await this.viewproduct.click();
    }
    async hoverAddtoCartLink1() 
    {
        await this.producthover.first().hover();
        await this.addtocart1.first().click();
    }
    async closeGoogleVignette() 
    {
      if (this.page.url().includes('#google_vignette')) 
        {
        await this.page.keyboard.press('Escape');
        }
   }   
   async continueShoppingClick()
   {
     await this.continueshopping.click();
   }
   async hoverAddtoCartLink2() 
    {
        await this.producthover.nth(1).hover();
        await this.addtocart1.nth(1).click();
    }
    async firstBrandNameClick()
    {
       
        await this.brandname_madame.click();
    }
    async writeYourReview()
    {
        await this.your_name.fill(TEST_DATA.review.name);
        await this.email_address.fill(TEST_DATA.review.email_address);
        await this.review.fill(TEST_DATA.review.reviews);
        await this.submitbutton.click();
    }
    async secondBrandNameClick()
    {
        await this.brandname_HM.click();
    }
    async womenLinkClick()
    {
        await this.womenLink.click();

    }
    async subCategoryWomenClick()
    {
        await this.dressLink.click();
    }
    async menLinkClick()
    {
        await this.menLink.click();

    }
    async tshirtsLinkClick()
    {
        await this.tshirtsLink.click();
    }

}