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

// ----- Active Recall -----
/*
    Question 1: How do global objects differ in scope and behavior between
    browsers-based JavaScript and Node.js JavaScript environments?

    Answer 1: In browsers-based JavaScript, the global object is `window`, 
    and global variables and functions are properties of `window`. In 
    Node.js, the global object is `global`, and variables declared with 
    `let` or `const` are not automatically added to the global scope. Global 
    functions like `setTimeout` are available in both environments, but their 
    behavior and scope differ based on the environment.

    Question 2. What are the best practices for using global functions and variables
    in JavaScript to maintain code quality and avoid conflicts?

    Answer 2: Global functions and variables should be used sparingly to 
    avoid conflicts and maintain code quality. It's best to encapsulate 
    functionality within modules and only expose what is necessary. When 
    using global variables, explicitly attach them to the global object and 
    ensure they have unique names to prevent accidental overwrites.

    
*/