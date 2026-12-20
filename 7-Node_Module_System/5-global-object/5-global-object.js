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

// Global Object Summary
// The global object in Node.js is `global`.
// You can add your own properties to it and access built-in global functions.
// Remember to use the global object responsibly to avoid polluting the global 
// namespace.

// Active Recall

// 1. What is the global object in Node.js?
// Answer: The global object in Node.js is `global`.

// 2. How can you add a custom property to the global object?
// Answer: You can add a custom property by assigning it to `global`, e.g., `global.myVar = 'value';`.

// 3. Name some built-in global functions in Node.js.
// Answer: Some built-in global functions include `setTimeout`, `setInterval`, `clearTimeout`, `clearInterval`, `setImmediate`, `clearImmediate`, `process.nextTick`, and `process.exit`.
