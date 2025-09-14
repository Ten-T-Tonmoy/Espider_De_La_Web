import puppeteer from "puppeteer-core";

const QUERY = "A man without dreams staring at pudding";

(async () => {
  const browser = await puppeteer.launch({
    // headless makes hsi invisible
    headless: false,
    executablePath:
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.goto("https://www.google.com");

  //------------------automation--------------------------------

  await page.type('input[name="q"]', QUERY);
})();
