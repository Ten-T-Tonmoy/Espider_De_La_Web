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
  const url = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(
    QUERY
  )}`;
  await page.goto(url);

  //------------------automation--------------------------------
  //   await page.waitForSelector('input[name="q"]', { visible: true });
  //   await page.type('input[name="q"]', QUERY);

  await page.waitForSelector("img");
  // eval -> selector ,(firstItem)fn
  const imageUrls = await page.$$eval("img", (images) =>
    images
      .map((img) => img.src)
      .filter((src) => src && src.startsWith("http"))
      .slice(0, 5)
  );

  console.log("First 5 image URLs:");
  console.log(imageUrls);

  //   await browser.close();
})();
