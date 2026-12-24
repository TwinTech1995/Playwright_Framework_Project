

import {Page,Locator,expect} from '@playwright/test'
import {TEST_DATA} from '../data/testData'

export class CartPage
{

     page: Page;
     email_link: Locator;
     arrowbutton:Locator;
     cartlink:Locator;
     cart:Locator;
     product1:Locator;
     product2:Locator;
     cross1:Locator;
     cross2:Locator;
    

     constructor(page:Page)
    {
            this.page = page;
            this.email_link = page.locator('//*[@id="susbscribe_email"]');
            this.arrowbutton=page.locator('//*[@id="subscribe"]/i'); 
            this.cartlink=page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[3]/a');
            this.cart=page.locator('#cart_info_table');
            this.product1=page.locator('//*[@id="product-1"]');
            this.product2=page.locator('//*[@id="product-2"]');
            this.cross1=page.locator('//*[@id="product-1"]/td[6]/a/i');
            this.cross2=page.locator('//*[@id="product-2"]/td[6]/a/i');
            

    }
    async cartlinkClick(){
        await this.cartlink.click();
    }
    async subscriptionCartPageClick()
    {
        await this.email_link.fill(TEST_DATA.cart.email);
        await this.arrowbutton.click();
    }
    async verifyBothProductsInCart()
     {
         
         await expect(this.cart).toContainText('Blue Top');
         await expect(this.cart).toContainText('Men Tshirt');
         await expect(this.cart.locator('tbody tr')).toHaveCount(2);
     }
    async verifyProductPriceQuantityAndTotal() 
    {
          await expect(this.product1).toContainText('Rs. 500');
          await expect(this.product1.locator('.cart_quantity')).toHaveText('1');
          await expect(this.product1.locator('.cart_total')).toHaveText('Rs. 500'); 
          await expect(this.product2).toContainText('Rs. 400');
          await expect(this.product2.locator('.cart_quantity')).toHaveText('1');
          await expect(this.product2.locator('.cart_total')).toHaveText('Rs. 400'); 
          
    } 
    async closeButton()
    {
        await this.cross1.click();
        await this.cross2.click();
    }

}

