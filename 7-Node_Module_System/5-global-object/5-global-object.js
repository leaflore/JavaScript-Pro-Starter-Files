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

// -----------------------------------------------------------------------------------------

// Conclusion
// The global object in Node.js provides access to built-in functions and allows you to define
// your own global variables and configurations.


// -------------------

// Active Recall Quiz

// Question 1: 

// How do built-in global objects in Node.js facilitate applicateion-wide functionality
// and control?

// Answer:

// Built-in global objects provide functions and variables that are accessible throughout the 
// application, enabling consistent behavior and control over asynchronous operations, timers, 
// and process management.

// This can happen without the need to explicitly import or pass these functions and variables 
// around in different modules.

// Question 2: 

// What are the potential risks of using custom global objects in Node.js, and how can they be 
// mitigated?

// Answer:

// Custom global objects can lead to naming conflicts, unexpected behavior, and difficulties in 
// maintaining code.
// They can be mitigated by using unique property names, encapsulating global variables within 
// modules, and minimizing the use of global objects whenever possible.

// -------------------