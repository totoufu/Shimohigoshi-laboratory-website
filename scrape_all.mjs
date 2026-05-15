import * as cheerio from 'cheerio';
import fs from 'fs/promises';

const BASE_URL = 'https://shimolab.ws.hosei.ac.jp/wp';
const visited = new Set();
const queue = [BASE_URL + '/'];
const results = {};

async function crawl() {
  while (queue.length > 0) {
    const url = queue.shift();
    if (visited.has(url)) continue;
    visited.add(url);
    
    console.log(`Scraping ${url}... (${visited.size} visited, ${queue.length} in queue)`);
    
    try {
      const res = await fetch(url);
      const html = await res.text();
      const $ = cheerio.load(html);
      
      const content = [];
      const pageTitle = $('title').text().trim();
      
      // Extract main content
      $('article, .entry-content, .post, .page-content').each((i, el) => {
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

      results[url] = { pageTitle, url, content };

      // Find all internal links to add to the queue
      $('a').each((i, a) => {
        let href = $(a).attr('href');
        if (!href) return;
        
        // Remove hash fragments
        href = href.split('#')[0];
        
        if (href.startsWith(BASE_URL)) {
          if (!visited.has(href) && !queue.includes(href)) {
            queue.push(href);
          }
        } else if (href.startsWith('/wp/')) {
          const fullUrl = 'https://shimolab.ws.hosei.ac.jp' + href;
          if (!visited.has(fullUrl) && !queue.includes(fullUrl)) {
            queue.push(fullUrl);
          }
        }
      });
      
    } catch (e) {
      console.error(`Failed to scrape ${url}:`, e);
    }
  }

  await fs.writeFile('old_site_data_full.json', JSON.stringify(results, null, 2));
  console.log(`Finished crawling. Saved ${Object.keys(results).length} pages to old_site_data_full.json`);
}

crawl();
