import { JSDOM } from 'jsdom';

/**
 * Convert Node Buffer to ArrayBuffer safely
 * @param {Buffer} buffer
 * @returns {ArrayBuffer}
 */
function toArrayBuffer(buffer) {
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
}

/**
 * 
 * @param {Buffer|String} source 
 */
async function webp2mp4(source) {
  const form = new FormData();
  const isUrl = typeof source === 'string' && /https?:\/\//.test(source);
  const blob = !isUrl ? new Blob([toArrayBuffer(source)]) : null;

  // If source is a URL, send it in new-image-url; otherwise leave it empty string
  form.append('new-image-url', isUrl ? source : '');
  // If source is a file, attach it as new-image; otherwise append empty string
  if (!isUrl) form.append('new-image', blob, 'image.webp');
  else form.append('new-image', '');

  let res = await fetch('https://ezgif.com/webp-to-mp4', {
    method: 'POST',
    body: form
  });

  const html = await res.text();
  let { document } = new JSDOM(html).window;

  const form2 = new FormData();
  const obj = {};
  for (let input of document.querySelectorAll('form input[name]')) {
    obj[input.name] = input.value;
    form2.append(input.name, input.value);
  }

  let res2 = await fetch('https://ezgif.com/webp-to-mp4/' + obj.file, {
    method: 'POST',
    body: form2
  });

  const html2 = await res2.text();
  let { document: document2 } = new JSDOM(html2).window;
  const src = document2.querySelector('div#output > p.outfile > video > source').src;
  return new URL(src, res2.url).toString();
}

async function webp2png(source) {
  const form = new FormData();
  const isUrl = typeof source === 'string' && /https?:\/\//.test(source);
  const blob = !isUrl ? new Blob([toArrayBuffer(source)]) : null;

  form.append('new-image-url', isUrl ? source : '');
  if (!isUrl) form.append('new-image', blob, 'image.webp');
  else form.append('new-image', '');

  const res = await fetch('https://ezgif.com/webp-to-png', {
    method: 'POST',
    body: form
  });

  const html = await res.text();
  let { document } = new JSDOM(html).window;

  const form2 = new FormData();
  const obj = {};
  for (let input of document.querySelectorAll('form input[name]')) {
    obj[input.name] = input.value;
    form2.append(input.name, input.value);
  }

  const res2 = await fetch('https://ezgif.com/webp-to-png/' + obj.file, {
    method: 'POST',
    body: form2
  });

  const html2 = await res2.text();
  let { document: document2 } = new JSDOM(html2).window;
  const src = document2.querySelector('div#output > p.outfile > img').src;
  return new URL(src, res2.url).toString();
}

export {
  webp2mp4,
  webp2png
}
