<<<<<<< HEAD


const fs = require('fs');
const path = require('path');

console.log('1) Program start');

function asyncWork(cb) {
 
  setTimeout(() => {
    console.log('3) asyncWork finished (inside callback)');
    cb(null, 'result-from-async');
  }, 600);
}

asyncWork((err, result) => {
  if (err) {
    console.error('asyncWork error:', err);
    return;
  }
  console.log('4) callback received:', result);

  
  const file = path.join(__dirname, 'callback.js');
  fs.readFile(file, 'utf8', (err, data) => {
    if (err) return console.error('fs.readFile error:', err.message);
    console.log('5) First 120 chars of callbacks.js:\n', data.slice(0, 120).replace(/\n/g, ' '));
  });
});

console.log('2) End of main (this runs before callbacks)');
=======


const fs = require('fs');
const path = require('path');

console.log('1) Program start');

function asyncWork(cb) {
 
  setTimeout(() => {
    console.log('3) asyncWork finished (inside callback)');
    cb(null, 'result-from-async');
  }, 600);
}

asyncWork((err, result) => {
  if (err) {
    console.error('asyncWork error:', err);
    return;
  }
  console.log('4) callback received:', result);

  
  const file = path.join(__dirname, 'callback.js');
  fs.readFile(file, 'utf8', (err, data) => {
    if (err) return console.error('fs.readFile error:', err.message);
    console.log('5) First 120 chars of callbacks.js:\n', data.slice(0, 120).replace(/\n/g, ' '));
  });
});

console.log('2) End of main (this runs before callbacks)');
>>>>>>> 661cfae05b10b2974ef50bcbe43d23f5093d0f95
