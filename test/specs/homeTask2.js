describe("WebdriverIO test task 2", () => {
  it("second test task", async () => {
    await browser.url("https://webdriver.io");

    const apiLink = await $('nav a[href="/docs/api"]');
    await apiLink.click();

    const footer = await $('footer');
    await footer.scrollIntoView();

    const blogLink = await $('footer a[href="/blog"]');
    console.log("Blog displayed:", await blogLink.isDisplayed());

    const nextLink = await $('a.pagination-nav__link--next');
    console.log("Next displayed:", await nextLink.isDisplayed());
    console.log("Next clickable:", await nextLink.isClickable());

    const html = await nextLink.getHTML();
    console.log("HTML:", html);

    await nextLink.click();


    const header = await $('#webdriver-protocol');
    await browser.waitUntil(async () => {
      return await header.isDisplayed();
    }, {
      timeout: 5000,
      timeoutMsg: 'Header not displayed'
    });
    
    console.log("Header displayed:", await header.isDisplayed());
  });
});