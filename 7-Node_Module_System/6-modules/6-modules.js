// JavaScript Pro - Learn JavaScript Essentials

// 06 - Modules

// Modules in Node.js allow you to organize your code into reusable pieces.
// Each module has its own scope, and you can export and import functionality between modules.

// Example of global functions

// global.console.log('This is a global console call');

// Example of using setTimeout as a global function
setTimeout(() => {
    console.log('This happens after a timeout');
    }, 
    1000);

// Variables and Global Scope

let message = 'Hello World';
console.log(global.message);

/* Message is not added to the global scope automatically so will not log to
the console.Console
*/

// Local variable example

// To make a variable global, you need to explicitly attach it to the global 
// object
global.message = 'Hello World';
console.log(global.message);

// Global updateTime example
function updateTime() {
    const now = new Date();
    console.log(`Current time: ${now.toLocaleDateString()}`);
}

// Set an interval to run updateTime every second (1000 milliseconds)
const intervalId = setInterval(updateTime, 1000);

// setTimeout method Example

// This demonstrates how to use setTimeout to execute code after a delay
// Stop the interval after 5 seconds (5000 milliseconds)
setTimeout(() => {
    clearInterval(intervalId);
    console.log('Interval cleared, not more time updates.');
}, 5000);