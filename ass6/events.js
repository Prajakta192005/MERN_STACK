<<<<<<< HEAD
// events.js
const EventEmitter = require('events');

class MyAppEmitter extends EventEmitter {}

const appEmitter = new MyAppEmitter();


appEmitter.on('user:login', (user) => {
  console.log(`User logged in: ${user.name} (id=${user.id})`);
});

appEmitter.on('user:logout', (id) => {
  console.log(`User logged out: id=${id}`);
});


appEmitter.once('app:start', () => {
  console.log('App started — one-time initialization');
});


appEmitter.emit('app:start');

appEmitter.emit('user:login', { id: 101, name: 'Prajakta' });
appEmitter.emit('user:login', { id: 102, name: 'Tanaya' });

appEmitter.emit('user:logout', 101);


function specialListener(data) {
  console.log('special event received', data);
}
appEmitter.on('special', specialListener);
appEmitter.emit('special', { payload: 'first' });
appEmitter.removeListener('special', specialListener);
appEmitter.emit('special', { payload: 'second (won\'t be logged)' });


console.log('Listeners for user:login:', appEmitter.listenerCount('user:login'));
=======
// events.js
const EventEmitter = require('events');

class MyAppEmitter extends EventEmitter {}

const appEmitter = new MyAppEmitter();


appEmitter.on('user:login', (user) => {
  console.log(`User logged in: ${user.name} (id=${user.id})`);
});

appEmitter.on('user:logout', (id) => {
  console.log(`User logged out: id=${id}`);
});


appEmitter.once('app:start', () => {
  console.log('App started — one-time initialization');
});


appEmitter.emit('app:start');

appEmitter.emit('user:login', { id: 101, name: 'Prajakta' });
appEmitter.emit('user:login', { id: 102, name: 'Tanaya' });

appEmitter.emit('user:logout', 101);


function specialListener(data) {
  console.log('special event received', data);
}
appEmitter.on('special', specialListener);
appEmitter.emit('special', { payload: 'first' });
appEmitter.removeListener('special', specialListener);
appEmitter.emit('special', { payload: 'second (won\'t be logged)' });


console.log('Listeners for user:login:', appEmitter.listenerCount('user:login'));
>>>>>>> 661cfae05b10b2974ef50bcbe43d23f5093d0f95
