<<<<<<< HEAD

const fs = require('fs');
const path = require('path');

const out = path.join(__dirname, 'sample.txt');


fs.writeFileSync(out, 'Hello from Node fs demo!\n', 'utf8');
console.log('1) Wrote sample.txt (sync)');


fs.appendFileSync(out, 'Appended line 1\n', 'utf8');
fs.appendFileSync(out, 'Appended line 2\n', 'utf8');
console.log('2) Appended two lines');


const content = fs.readFileSync(out, 'utf8');
console.log('3) File content (sync):\n', content);


fs.readFile(out, 'utf8', (err, data) => {
  if (err) return console.error('readFile error:', err);
  console.log('4) Read file async (callback) length:', data.length);
});


console.log('5) Streaming file content (split into chunks):');
const rs = fs.createReadStream(out, { encoding: 'utf8', highWaterMark: 16 });
rs.on('data', (chunk) => {
  console.log('--- chunk ---');
  console.log(chunk);
});
rs.on('end', () => {
  console.log('Stream ended');
});
=======

const fs = require('fs');
const path = require('path');

const out = path.join(__dirname, 'sample.txt');


fs.writeFileSync(out, 'Hello from Node fs demo!\n', 'utf8');
console.log('1) Wrote sample.txt (sync)');


fs.appendFileSync(out, 'Appended line 1\n', 'utf8');
fs.appendFileSync(out, 'Appended line 2\n', 'utf8');
console.log('2) Appended two lines');


const content = fs.readFileSync(out, 'utf8');
console.log('3) File content (sync):\n', content);


fs.readFile(out, 'utf8', (err, data) => {
  if (err) return console.error('readFile error:', err);
  console.log('4) Read file async (callback) length:', data.length);
});


console.log('5) Streaming file content (split into chunks):');
const rs = fs.createReadStream(out, { encoding: 'utf8', highWaterMark: 16 });
rs.on('data', (chunk) => {
  console.log('--- chunk ---');
  console.log(chunk);
});
rs.on('end', () => {
  console.log('Stream ended');
});
>>>>>>> 661cfae05b10b2974ef50bcbe43d23f5093d0f95
