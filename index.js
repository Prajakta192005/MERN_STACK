#!/usr/bin/env node
// Simple CLI: greet user and compute sum of numbers passed as args
const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('Usage: node index.js <name> [numbers...]');
  process.exit(0);
}

const name = args[0];
const numbers = args.slice(1).map(n => Number(n)).filter(n => !Number.isNaN(n));
const sum = numbers.reduce((a,b)=>a+b,0);

console.log(`Hello, ${name}!`);
console.log(`Numbers provided: ${numbers.length ? numbers.join(', ') : 'none'}`);
console.log(`Sum: ${sum}`);
