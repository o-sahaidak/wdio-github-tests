describe("GitHub Sign Up flow", () => {
  it("test case 1", async () => {
    await browser.url("https://github.com");

    const signUpButton = await $('a[href*="signup"]');
    await signUpButton.click();
    await browser.pause(2000);

    const heading = await $('#signup-form-fields');
    console.log(await heading.getText());

    const emailInput = await $('#email');
    await emailInput.addValue("test123@gmail.com");
    console.log(await emailInput.getValue());

    const passwordInput = await $('#password');
    await passwordInput.addValue("testpassword123456");
    console.log(await passwordInput.getValue());

    const usernameInput = await $('#login');
    await usernameInput.addValue("testuser123456");
    console.log(await usernameInput.getValue());
  });
  
  it('test case 2', async () => {
    await browser.url('https://github.com');
 
    const scaleText = await $('div*=From startups to enterprises');
    await scaleText.scrollIntoView();
    await browser.pause(1000);
    await expect(scaleText).toBeDisplayed();
 
    const exploreLink = await $('span=Explore customer stories');
    await expect(exploreLink).toBeDisplayed();
 
    await exploreLink.click();
 
    const heading = await $('h1.h1-mktg');
    await expect(heading).toHaveText('Meet the companies who build with GitHub');
   });
   
   it('test case 3', async () => {
    await browser.url('https://github.com');
 
    const subscribeLink = await $('a[href="https://github.com/newsletter"]');
    await subscribeLink.scrollIntoView();
    await expect(subscribeLink).toBeDisplayed();
    await expect(subscribeLink).toBeClickable();
    await subscribeLink.click();
 
    await expect(browser).toHaveUrl('https://github.com/newsletter');
 
    const heading = await $('h1*=Get our developer newsletter');
    await expect(heading).toHaveText('Get our developer newsletter');
 
    const emailInput = await $('#form-field-emailAddress');
    await emailInput.setValue('test.user@gmail.com');
 
    const countrySelect = await $('#form-field-country');
    await countrySelect.selectByVisibleText('Ukraine');
 
    const checkbox = await $('.Primer_Brand__Checkbox-module__Checkbox-checkmark___atiwt');
    await checkbox.click();
 
    const submitButton = await $('button[data-analytics-event*="subscribe"]');
    await submitButton.click();
 
    const successHeading = await $('h1*=Thanks for subscribing');
    await expect(successHeading).toBeDisplayed();
   });
   
   it('test case 4', async () => {
    await browser.url('https://github.com');

    const searchButton = await $('button[data-action="click:qbsearch-input#handleExpand"]');
    await searchButton.click();

    const searchInput = await $('input[type="text"]');
    await searchInput.setValue('act');
    await browser.keys('Enter');

    await expect(browser).toHaveUrl(expect.stringContaining('act'));

    const firstResult = await $('em=act');
    await expect(firstResult).toBeDisplayed();
   });
   
   it('test case 5', async () => {
    await browser.url('https://github.com');

    const pricingLink = await $('span=Pricing');
    await pricingLink.click();

    const pricingHeading = await $('h1=Try the Copilot-powered platform');
    await expect(pricingHeading).toBeDisplayed();

    const compareLink = await $('a[href="#compare-features"]');
    await compareLink.scrollIntoView();
    await compareLink.click();

    const compareHeading = await $('h1=Compare features');
    await expect(compareHeading).toBeDisplayed();
   });
});