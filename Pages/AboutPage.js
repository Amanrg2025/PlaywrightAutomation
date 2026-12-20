
class AboutPage {

    constructor(page) {
        this.page = page;
    }

    async verifyAboutPage() {
        await this.page.waitForURL('https://saucelabs.com/');
    }

    async getPageTitle() {
        return await this.page.title();
    }
}

module.exports = { AboutPage };
