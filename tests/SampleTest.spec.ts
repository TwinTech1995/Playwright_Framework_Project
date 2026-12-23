import {test, expect} from '../fixture/pageObjectFixture'
import {TEST_DATA} from '../data/testData'
import {SignInPage} from '../pages/SignInPage'
import {ContactUsPage} from '../pages/ContactUs'
import {TestCasePage} from '../pages/TestCasePage'
import {ProductPage} from '../pages/ProductPage'
import {HomePage} from '../pages/HomePage'
import {CartPage} from '../pages/CartPage'

//Testcase1-Register User
test('Register User', async ({ page, signinpage }) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await signinpage.clickSignUplink();
  await expect(page.getByText(TEST_DATA.text.text1)).toBeVisible();
  await signinpage.doSignUp();
  await expect(page.getByText(TEST_DATA.text.text2)).toBeVisible();
  await signinpage.doCheckRadioButton();
  await expect(page.locator('//*[@id="id_gender2"]')).toBeChecked();
  await signinpage.enterpassword();
  await page.waitForTimeout(5000);
  await page.evaluate(() => {
       window.scrollBy(0, 500);
   });
  await signinpage.enterDOB(); 
  await signinpage.signupCheckbox();
  await expect(page.locator('//*[@id="newsletter"]')).toBeChecked();
  await expect(page.locator('//*[@id="optin"]')).toBeChecked();
  await page.evaluate(() => {
       window.scrollBy(0, 500);
   });
   await signinpage.addressinfo();
   await expect(page.getByText(TEST_DATA.text.text3)).toBeVisible();
   await signinpage.accountcreated();
   await expect(page.getByText(TEST_DATA.text.text4)).toBeVisible();
   await signinpage.accountdeleted();
   await expect(page.getByText(TEST_DATA.text.text5)).toBeVisible();
   await signinpage.deleteaccountcontinue();
   await expect(page).toHaveURL(TEST_DATA.url.homepage);
   await page.waitForTimeout(5000);
});

//Testcase2-Login User with correct email and password
test('Login User with correct email and password', async ({ page, signinpage }) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await signinpage.clickSignUplink();
  await expect(page.getByText(TEST_DATA.text.text6)).toBeVisible();
  await signinpage.doCorrectLogin();
  await expect(page.getByText(TEST_DATA.text.text4)).toBeVisible();
  await page.waitForTimeout(5000);
});

//Testcase3-Login User with incorrect email and password
test('Login User with incorrect email and password', async ({ page, signinpage }) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await signinpage.clickSignUplink();
  await expect(page.getByText(TEST_DATA.text.text6)).toBeVisible();
  await signinpage.doIncorrectLogin();
  await expect(page.getByText(TEST_DATA.text.text7)).toBeVisible();
  await page.waitForTimeout(5000);
});

//Testcase4-Logout User
test('Logout User', async ({ page, signinpage }) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await signinpage.clickSignUplink();
  await expect(page.getByText(TEST_DATA.text.text6)).toBeVisible();
  await signinpage.doCorrectLogin();
  await signinpage.dologout();
  await expect(page.getByText(TEST_DATA.text.text6)).toBeVisible();
  await page.waitForTimeout(5000);
});

//Testcase5-Register User with existing email
test('Register User with existing email', async ({ page, signinpage }) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await signinpage.clickSignUplink();
  await expect(page.getByText(TEST_DATA.text.text1)).toBeVisible();
  await signinpage.doSignUpAgain();
  await expect(page.getByText(TEST_DATA.text.text8)).toBeVisible();
  await page.waitForTimeout(5000);
});

//Testcase6-Contact Us Form
test('Contact Us Form', async ({ page, signinpage ,contactuspage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await contactuspage.contactusLinkClick();
  await expect(page.getByText(TEST_DATA.text.text9)).toBeVisible();
  await contactuspage.contactusform();
  await contactuspage.handleConfirmBox();
  await expect(page.locator('//*[@id="contact-page"]/div[2]/div[1]/div/div[2]')).toContainText(TEST_DATA.text.text10);
  await contactuspage.homebuttonclick();
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await page.waitForTimeout(5000);
});

//Testcase7-Verify Test Cases Page
test('Verify Test Cases Page', async ({ page, signinpage,testcasepage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await testcasepage.testcaseLinkClick();
  await expect(page).toHaveURL(TEST_DATA.url.testcasepage);
  await page.waitForTimeout(5000);
});

//Testcase8-Verify Subscription in home page
test('Verify Subscription in home page', async ({ page, signinpage,homepage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await page.evaluate(() => {
  window.scrollTo(0, document.body.scrollHeight);
  });
  await page.waitForTimeout(5000);
  await homepage.subscriptionClick();
   await expect(page.getByText(TEST_DATA.text.text11)).toBeVisible();
  await page.waitForTimeout(5000);
});

//Testcase9-Verify Subscription in Cart page
test('Verify Subscription in Cart page', async ({ page, signinpage,cartpage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await cartpage.cartlinkClick();
  await page.evaluate(() => {
  window.scrollTo(0, document.body.scrollHeight);
  });
  await page.waitForTimeout(5000);
  await cartpage.subscriptionCartPageClick()
  await expect(page.getByText(TEST_DATA.text.text11)).toBeVisible();
  await page.waitForTimeout(5000);
});

//Testcase10-Verify All Products and product detail page
test('Verify All Products and product detail page', async ({ page, signinpage,productpage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await productpage.productLinkClick();
  if (page.url().includes('#google_vignette'))
  {
       console.log('Google vignette detected');
       await page.keyboard.press('Escape');
  }
  await expect(page).toHaveURL(TEST_DATA.url.productpage);
  await page.evaluate(() => {
       window.scrollBy(0, 500);
   });
  await page.waitForTimeout(5000);
  await productpage.viewproductClick();
  if (page.url().includes('#google_vignette'))
  {
       console.log('Google vignette detected');
       await page.keyboard.press('Escape');
  }
  await expect(page).toHaveURL(TEST_DATA.url.productdetailpage);
  // Verify product name
await expect(page.locator('.product-information h2')).toBeVisible();
// Verify category
await expect( page.locator('.product-information p').filter({ hasText: 'Category' })).toBeVisible();
// Verify product price
await expect( page.locator('.product-information span span')).toBeVisible();
// Verify availability
await expect(page.locator('.product-information p').filter({hasText: 'Availability'})).toBeVisible();
// Verify condition
await expect(page.locator('.product-information p').filter({hasText: 'Condition'})).toBeVisible();
// Verify brand
await expect(page.locator('.product-information p').filter({ hasText: 'Brand'})).toBeVisible();
await page.waitForTimeout(5000);
});

//Testcase11-Add Products in Cart
test('Add Products in Cart', async ({ page, signinpage,cartpage,productpage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await productpage.productLinkClick();
   await productpage.closeGoogleVignette();
  
  await expect(page).toHaveURL(TEST_DATA.url.productpage);
  await page.evaluate(() => {
       window.scrollBy(0, 500);
   });
  await productpage.hoverAddtoCartLink1();
  await productpage.continueShoppingClick();
  await productpage.hoverAddtoCartLink2();
  await productpage.continueShoppingClick();
  await cartpage.cartlinkClick();
  await cartpage.verifyBothProductsInCart();
  await cartpage.verifyProductPriceQuantityAndTotal();
  
  await page.waitForTimeout(5000);
});

//Testcase12-Remove Products from Cart
test('Remove Products from Cart', async ({ page, signinpage,cartpage,productpage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await productpage.productLinkClick();
  await productpage.closeGoogleVignette();
  await expect(page).toHaveURL(TEST_DATA.url.productpage);
  await page.evaluate(() => {
       window.scrollBy(0, 500);
   });
  await productpage.hoverAddtoCartLink1();
  await productpage.continueShoppingClick();
  await productpage.hoverAddtoCartLink2();
  await productpage.continueShoppingClick();
  await cartpage.cartlinkClick();
  await cartpage.verifyBothProductsInCart();
  await cartpage.verifyProductPriceQuantityAndTotal();
  await cartpage.closeButton();
  await expect(page.getByText(TEST_DATA.text.text12)).toBeVisible();
  await page.waitForTimeout(5000);
});

//Testcase13-View & Cart Brand Products
test('View & Cart Brand Products', async ({ page, signinpage,cartpage,productpage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await productpage.productLinkClick();
  await productpage.closeGoogleVignette();
  await expect(page).toHaveURL(TEST_DATA.url.productpage);
  await page.evaluate(() => {
       window.scrollBy(0, 500);
   });
  await expect(page.getByText(TEST_DATA.text.text13)).toBeVisible();
  await productpage.firstBrandNameClick()
  await page.waitForTimeout(5000);
  await expect(page).toHaveURL(TEST_DATA.url.brandname_madame);
  await expect(page.getByRole('heading', { name: 'Brand - Madame Products' })).toBeVisible();
  await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
  await productpage.secondBrandNameClick();
  await page.waitForTimeout(5000);
  await expect(page).toHaveURL(TEST_DATA.url.brandname_HM);
  await expect(page.getByRole('heading', { name: 'Brand - H&M Products' })).toBeVisible();
  await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
  await page.waitForTimeout(5000);
});

//Testcase14-Add review on product
test('Add review on product', async ({ page, signinpage,cartpage,productpage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await productpage.productLinkClick();
  await productpage.closeGoogleVignette();
  await expect(page).toHaveURL(TEST_DATA.url.productpage);
  await page.evaluate(() => {
       window.scrollBy(0, 500);
   });
  await productpage.viewproductClick();
  await page.evaluate(() => {
       window.scrollBy(0, 500);
   });
   await productpage.writeYourReview();
   await expect(page.getByText(TEST_DATA.text.text14)).toBeVisible();
  await page.waitForTimeout(5000);
});

//Testcase15-View Category Products
test('View Category Products', async ({ page, signinpage,cartpage,productpage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await productpage.productLinkClick();
  await productpage.closeGoogleVignette();
  await expect(page).toHaveURL(TEST_DATA.url.productpage);
  await page.evaluate(() => {
       window.scrollBy(0, 500);
   });
  await expect(page.getByText(TEST_DATA.text.text15)).toBeVisible();
  await productpage.womenLinkClick();
  await productpage.subCategoryWomenClick();
  await expect(page).toHaveURL(TEST_DATA.url.dresspage);
  await productpage.menLinkClick();
  await productpage.tshirtsLinkClick();
  await expect(page).toHaveURL(TEST_DATA.url.tshirtspage);
  await page.waitForTimeout(5000);
  
});

//Testcase16-Verify Scroll Up using Arrow button and Scroll Down functionality
test("Verify Scroll Up using Arrow button and Scroll Down functionality", async ({ page,signinpage,homepage}) => {

  await signinpage.openApplication( );
  await expect(page).toHaveURL(TEST_DATA.url.homepage);
  await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
  });
  await expect(page.getByText(TEST_DATA.text.text16)).toBeVisible();
  await homepage.scrollupbuttonClick();
  await expect(page.getByText(TEST_DATA.text.text17).first()).toBeVisible();
  await page.waitForTimeout(5000);
});

