import {Page,Locator} from '@playwright/test'
import {TEST_DATA} from '../data/testData'
 export class SignInPage
 {

     page: Page;
     signupLink: Locator;
     nameField: Locator;
     emailaddressField: Locator;
     signupbutton: Locator;
     titleradiobutton: Locator;
     passwordField: Locator;
     dayField: Locator;
     monthField: Locator;
     yearField: Locator;
     signupcheckbox1:Locator;
     signupcheckbox2: Locator;
     firstname:Locator;
     lastname:Locator;
     company:Locator;
     address:Locator;
     address2:Locator;
     state:Locator;
     city:Locator;
     zipcode:Locator;
     mobilenumber:Locator;
     createaccountbutton:Locator;
     continuebutton:Locator;
     deleteaccount:Locator;
     deletecontinuebutton:Locator;
     loginbutton:Locator;
     passwordField1:Locator;
     emailaddress:Locator;
     logoutlink:Locator;
     
     constructor(page:Page)
     {
            this.page = page;
            this.signupLink = page.getByText(' Signup / Login');
            this.nameField = page.getByPlaceholder('Name');
            this.emailaddressField = page.locator('//*[@id="form"]/div/div/div[3]/div/form/input[3]')
            this.signupbutton =page.locator('//*[@id="form"]/div/div/div[3]/div/form/button');
            this.titleradiobutton=page.locator('//*[@id="id_gender2"]');
            this.passwordField=page.locator('//*[@id="password"]');
            this.dayField=page.locator('//*[@id="days"]');
            this.monthField=page.locator('//*[@id="months"]');
            this.yearField=page.locator('//*[@id="years"]');
            this.signupcheckbox1=page.locator('//*[@id="newsletter"]');
            this.signupcheckbox2=page.locator('//*[@id="optin"]');
            this.firstname=page.locator('//*[@id="first_name"]');
            this.lastname=page.locator('//*[@id="last_name"]');
            this.company=page.locator('//*[@id="company"]');
            this.address=page.locator('//*[@id="address1"]');
            this.address2=page.locator('//*[@id="address2"]');
            this.state=page.locator('//*[@id="state"]');
            this.city=page.locator('//*[@id="city"]');
            this.zipcode=page.locator('//*[@id="zipcode"]');
            this.mobilenumber=page.locator('//*[@id="mobile_number"]');
            this.createaccountbutton=page.locator('//*[@id="form"]/div/div/div/div[1]/form/button');
            this.continuebutton=page.locator('//*[@id="form"]/div/div/div/div/a');
            this.deleteaccount=page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[5]/a');
            this.deletecontinuebutton=page.locator('//*[@id="form"]/div/div/div/div/a');
            this.loginbutton=page.locator('//*[@id="form"]/div/div/div[1]/div/form/button');
            this.passwordField1=page.locator('//*[@id="form"]/div/div/div[1]/div/form/input[3]');
            this.emailaddress=page.locator('//*[@id="form"]/div/div/div[1]/div/form/input[2]')
            this.logoutlink=page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[4]/a');
     }
     async openApplication( )
     {
        await this.page.goto("https://automationexercise.com/")
     }
     async clickSignUplink()
     {
        await this.signupLink.click();

     }
     async doSignUp()
     {  
        await this.nameField.fill(TEST_DATA.user.name);
        await this.emailaddressField.fill(TEST_DATA.user.emailaddress());
        await this.signupbutton.click();
     }
     async doCheckRadioButton()
     {
        await this.titleradiobutton.check();
     }
     async enterpassword()
     {
        await this.passwordField.fill(TEST_DATA.user.password);
     }
     async enterDOB()
     {
        await this.dayField.selectOption({value:TEST_DATA.dob.day})
        await this.monthField.selectOption({label:TEST_DATA.dob.month})
        await this.yearField.selectOption({value:TEST_DATA.dob.year})
        
     }
     async signupCheckbox()
     {
        await this.signupcheckbox1.check();
        await this.signupcheckbox2.check();
     }
     async addressinfo()
     {
        await this.firstname.fill(TEST_DATA.addressinfo.firstname);
        await this.lastname.fill(TEST_DATA.addressinfo.lastname);
        await this.company.fill(TEST_DATA.addressinfo.company);
        await this.address.fill(TEST_DATA.addressinfo.address);
        await this.address2.fill(TEST_DATA.addressinfo.address2);
        await this.state.fill(TEST_DATA.addressinfo.state);
        await this.city.fill(TEST_DATA.addressinfo.city);
        await this.zipcode.fill(TEST_DATA.addressinfo.zipcode);
        await this.mobilenumber.fill(TEST_DATA.addressinfo.mobilenumber);
        await this.createaccountbutton.click();
     }
     async accountcreated()
     {
        await this.continuebutton.click();
     }
     async accountdeleted()
     {
        await this.deleteaccount.click();
       
     }
     async deleteaccountcontinue()
     {
         await this.deletecontinuebutton.click();
     }

     async doCorrectLogin()
     {
        await this.emailaddress.fill(TEST_DATA.user.correctemail);
        await this.passwordField1.fill(TEST_DATA.user.correctpassword);
        await this.loginbutton.click();
     }
     async doIncorrectLogin()
     {
        await this.emailaddress.fill(TEST_DATA.user.emailaddress());
        await this.passwordField1.fill(TEST_DATA.user.password);
        await this.loginbutton.click();
     }
    async dologout()
    {
        await this.logoutlink.click();
    }
    async doSignUpAgain()
     {  
        await this.nameField.fill(TEST_DATA.user.name);
        await this.emailaddressField.fill(TEST_DATA.user.correctemail);
        await this.signupbutton.click();
     }
 }