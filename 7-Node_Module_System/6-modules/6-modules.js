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


let message = 'Hello World';

console.log(message);

console.log(global.message);

function updateTime() {
    const now = new Date();
    console.log(`Current time: ${now.toLocaleTimeString()}`);
}


// ----- setInterval method -----
/* Set and interval to run updateTime every second
    Below is a JavaScript method for running a function repeatedly at specified 
    intervals.
*/
const intervalId = setInterval(updateTime, 1000);

// ----- setTimeout method -----
/* Using setTimeout to clear the interval after 5 seconds */
setTimeout(() => {
    clearInterval(intervalId);
    console.log('Interval cleared, no more time updates.');
}, 5000);

// ----- Explanation of local scope with setTimeout -----

/*
JavaScript does not have a separate "local scope" version of setTimeout(). setTimeout() is a single global API provided 
by your runtime (such as window.setTimeout in browsers or global.setTimeout in Node.js). However, you keep your variables 
and context in local scope based on how you write the callback function you pass into it.

1. Accessing Local Variables (Closures)

When you define a callback function directly inside your local block or function, it automatically forms a closure. This 
lets it read and modify local variables (let or const) even after the outer function finishes running.
javascript
function startTimer() {
  const localMessage = "Timer finished!"; // Local variable

  setTimeout(() => {
    // Has full access to localMessage via closure
    console.log(localMessage); 
  }, 1000);
}

*/


// ----- BEST PRACTICES -----
/* 
    1. Use setInterval for repeated actions and setTimeout for delayed actions.
    2. Always clear intervals when they are no longer needed to avoid memory leaks.
    3. Keep interval and timeout durations reasonable to prevent performance issues.
    4. Use descriptive variable names for interval and timeout IDs.

    Should limit the use to avoid polluting the Global scope.

    Use Local Scope when possible to avoid conflicts and unintended side effects.
*/

// ----- Conclusion -----
/* 
    Modules help in organizing code and avoiding global scope pollution.
    Use local scope and module exports to manage functionality effectively.
  
    Global functions are fundamental in both browser and Node.js environments. They provide developers with powerful tools
    to perform common tasks such as logging, timing, and scheduling code execution.

    Understanding how to use these tools effectively and responsibly is crucial for developing robust applications.
*/

//----- Active Recall -----

/*
    Question 1. 
    How do global objects differ in scope and behavior between browser-based JavaScript and Node.js environments?

    Answer:
    In browser-based JavaScript, the global object is the `window` object, which provides access to global functions
    like `alert`, `setTimeout`, and `console.log`. 
    
    In Node.js, the global object is `global`, which provides access to global functions like `setTimeout`, `setInterval`, 
    and `console.log`. The key difference is that browser globals are tied to the `window` object, whereas Node.js globals 
    are tied to the `global` object.

    Question 2.
    What are the best practices for using global functions and varaiables in JavaScript to maintain code quality and avoid 
    conflicts?

    
*/