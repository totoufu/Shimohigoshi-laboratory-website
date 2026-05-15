import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function downloadImage(url, dest) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    await fs.promises.writeFile(dest, buffer);
    return true;
  } catch (err) {
    console.error(`Error downloading ${url}:`, err.message);
    return false;
  }
}

async function main() {
  const dataPath = path.join(__dirname, 'old_site_data_full.json');
  const imagesDir = path.join(__dirname, 'public', 'images');

  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
  }

  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  const imageUrls = new Set();

  Object.values(data).forEach(page => {
    page.content.forEach(section => {
      section.images.forEach(imgUrl => imageUrls.add(imgUrl));
    });
  });

  const mapping = {};
  const urls = Array.from(imageUrls);
  console.log(`Found ${urls.length} unique images. Starting download...`);

  for (let i = 0; i < urls.length; i++) {
    let url = urls[i];
    if (url.startsWith('//')) {
      url = 'https:' + url;
    }
    
    let urlObj;
    try {
      urlObj = new URL(url);
    } catch (e) {
      console.error(`Skipping invalid URL: ${url}`);
      continue;
    }

    const urlPath = urlObj.pathname;
    const originalName = path.basename(urlPath);
    // Sanitize filename
    const sanitizedName = decodeURIComponent(originalName).replace(/\s+/g, '_');
    const localName = sanitizedName;
    const dest = path.join(imagesDir, localName);

    console.log(`[${i + 1}/${urls.length}] Downloading ${url} -> ${localName}`);
    const success = await downloadImage(url, dest);
    if (success) {
      mapping[url] = `/images/${localName}`;
    }
  }

  fs.writeFileSync(path.join(__dirname, 'image_mapping.json'), JSON.stringify(mapping, null, 2));
  console.log('Finished downloading images. Mapping saved to image_mapping.json');
}

main();
