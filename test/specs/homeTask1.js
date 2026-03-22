describe("WebdriverIO test task", () => {
  it("should complete the task", async () => {
    await browser.url("https://webdriver.io");

    const apiLink = await $('a[href="/docs/api"]');
    await apiLink.click();
    await browser.pause(2000);

    const url = await browser.getUrl();
    expect(url).toContain("/docs/api");

    const heading = await $("h1");
    expect(await heading.getText()).toContain("Introduction");

    const breadcrumbs = await $$(".breadcrumbs__link");
    expect(await breadcrumbs[1].getText()).toContain("Introduction");
    await browser.pause(3000);
    
    const webdriverLink = await $('a[href="/docs/api/webdriver"]');
    expect(await webdriverLink.getAttribute("href")).toContain("/docs/api/webdriver");

    const searchButton = await $('.DocSearch-Button');
    await searchButton.click();
    const input = await $("#docsearch-input");
    await input.addValue("all is done");
    await input.setValue("");
  });
});