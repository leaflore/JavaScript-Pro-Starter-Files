// JavaScript Pro - Learn JavaScript Essentials

// 05 - Global Object

// Global Object
// The global object provides variables and functions that are available anywhere in your code.
// In Node.js, the global object is called `global`.

console.log(global);

// You can also add properties to the global object
global.myGlobalVar = 'Hello, Global!';
console.log(global.myGlobalVar);

// You can also access built-in global functions
console.log(setTimeout);

// Additional Global Funtions

// setImmediate

// The setImmediate function is used to execute a callback immediately after the current event loop phase.
console.log(setImmediate);

// clearImmediate
console.log(clearImmediate);

// setTimeout
console.log(setTimeout);

// clearTimeout
console.log(clearTimeout);

// setInterval
console.log(setInterval);

// clearInterval
console.log(clearInterval);

// process.nextTick
console.log(process.nextTick);

// process.exit
console.log(process.exit);

// process.cwd
console.log(process.cwd());

// Custom Global Objects
// You can create your own global objects by adding properties to the global object

global.myConfig = {
    apiUrl: 'https://api.example.com',
    port: 3000
};
console.log(global.myConfig.apiUrl);