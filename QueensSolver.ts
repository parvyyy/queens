import { chromium } from 'playwright';

// Uses Playwright to extract HTML from the `SITE`.
const SITE = "https://queensgame.vercel.app/community-level/";
const LEVEL = 542;

const getHTML = async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto(`${SITE}${LEVEL}`);

    const html = await page.content();
    await browser.close();

    return html;
}

const html = await getHTML();
console.log(html)
