const fs = require('fs');
const chalk = require('chalk');
const path = require('path');

const FILE = path.join(__dirname, 'todos.json');

// Load todos
function loadTodos() {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
}

// Save todos
function saveTodos(todos) {
  fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));
}

// Add todo
function add(text) {
  const todos = loadTodos();
  todos.push({ text, done: false });
  saveTodos(todos);
  console.log(chalk.green('Added:'), text);
}

// List todos
function list() {
  const todos = loadTodos();
  if (todos.length === 0) return console.log(chalk.yellow('No todos found'));
  todos.forEach((t, i) => {
    console.log(`${i + 1}. ${t.done ? chalk.green('[x]') : '[ ]'} ${t.text}`);
  });
}

// Mark as done
function toggle(index) {
  const todos = loadTodos();
  if (!todos[index - 1]) return console.log(chalk.red('Invalid index'));
  todos[index - 1].done = !todos[index - 1].done;
  saveTodos(todos);
  console.log(chalk.blue('Toggled:'), todos[index - 1].text);
}

// Entry point
const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'add') add(args.join(' '));
else if (cmd === 'list') list();
else if (cmd === 'toggle') toggle(Number(args[0]));
else console.log(chalk.yellow('Commands: add, list, toggle'));
