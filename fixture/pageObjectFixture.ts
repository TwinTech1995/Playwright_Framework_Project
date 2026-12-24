
import { test as base, expect } from '@playwright/test';

import { SignInPage } from '../pages/SignInPage';
import { ContactUsPage } from '../pages/ContactUs';
import { TestCasePage } from '../pages/TestCasePage';
import { ProductPage } from '../pages/ProductPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

type myFixure = {
    signinpage: SignInPage;
    contactuspage: ContactUsPage;
    testcasepage: TestCasePage;
    productpage: ProductPage;
    homepage: HomePage;
    cartpage: CartPage;
};

export const test = base.extend<myFixure>({

    signinpage: async ({ page }, use) => {
        await use(new SignInPage(page));
    },

    contactuspage: async ({ page }, use) => {
        await use(new ContactUsPage(page));
    },

    testcasepage: async ({ page }, use) => {
        await use(new TestCasePage(page));
    },

    productpage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },

    homepage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    cartpage: async ({ page }, use) => {
        await use(new CartPage(page));
    }
});

export { expect };
