import * as cheerio from 'cheerio';
import fs from 'fs/promises';

async function scrapePage(url) {
  const res = await fetch(url);
  const html = await res.text();
  const $ = cheerio.load(html);
  
  const content = [];
  // Adjust selectors based on typical WordPress structure
  $('article, .entry-content, .post').each((i, el) => {
    const title = $(el).find('h1, h2, h3').first().text().trim();
    const text = $(el).text().trim().replace(/\s+/g, ' ');
    const images = [];
    $(el).find('img').each((j, img) => {
      images.push($(img).attr('src'));
    });
    const links = [];
    $(el).find('a').each((j, a) => {
      links.push({ text: $(a).text().trim(), href: $(a).attr('href') });
    });
    content.push({ title, text, images, links });
  });

  return { url, content };
}

async function main() {
  const urls = [
    'https://shimolab.ws.hosei.ac.jp/wp/',
    'https://shimolab.ws.hosei.ac.jp/wp/?p=418', // News
    'https://shimolab.ws.hosei.ac.jp/wp/?p=201', // Research
    'https://shimolab.ws.hosei.ac.jp/wp/?p=141', // Projects
    'https://shimolab.ws.hosei.ac.jp/wp/?p=139', // Competitions
    'https://shimolab.ws.hosei.ac.jp/wp/?p=130', // Lab Intro
  ];

  const results = {};
  for (const url of urls) {
    console.log(`Scraping ${url}...`);
    try {
      results[url] = await scrapePage(url);
    } catch (e) {
      console.error(`Failed to scrape ${url}:`, e);
    }
  }

  await fs.writeFile('old_site_data.json', JSON.stringify(results, null, 2));
  console.log('Saved to old_site_data.json');
}

main();
