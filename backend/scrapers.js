const { chromium } = require('playwright');

async function scrapeGoogle(query) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto(`https://www.google.com/search?q=${encodeURIComponent(query)}`);

    // Google 검색 결과가 로드될 때까지 기다립니다.
    // 실제로는 더 견고한 선택자를 사용해야 할 수 있습니다.
    await page.waitForSelector('#search');

    const results = await page.evaluate(() => {
      const items = Array.from(document.querySelectorAll('div.g'));
      return items.slice(0, 10).map(item => {
        const title = item.querySelector('h3')?.innerText;
        const link = item.querySelector('a')?.href;
        const summary = item.querySelector('div[data-sncf="2"]')?.innerText;
        return { title, link, summary };
      });
    });

    return results.filter(r => r.title && r.link); // 제목과 링크가 있는 결과만 필터링
  } catch (error) {
    console.error('Error scraping Google:', error);
    return []; // 에러 발생 시 빈 배열 반환
  } finally {
    await browser.close();
  }
}

async function scrapeNaver(query) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto(`https://search.naver.com/search.naver?query=${encodeURIComponent(query)}`);

    // Naver 검색 결과가 로드될 때까지 기다립니다.
    await page.waitForSelector('.total_wrap');

    const results = await page.evaluate(() => {
      const items = Array.from(document.querySelectorAll('li.bx'));
      return items.slice(0, 10).map(item => {
        const title = item.querySelector('.total_tit, .news_tit, .title_link')?.innerText;
        const link = item.querySelector('.total_tit, .news_tit, .title_link')?.href;
        const summary = item.querySelector('.total_dsc, .news_dsc, .dsc_txt')?.innerText;
        return { title, link, summary };
      });
    });

    return results.filter(r => r.title && r.link); // 제목과 링크가 있는 결과만 필터링
  } catch (error) {
    console.error('Error scraping Naver:', error);
    return []; // 에러 발생 시 빈 배열 반환
  } finally {
    await browser.close();
  }
}

module.exports = {
  scrapeGoogle,
  scrapeNaver,
};
