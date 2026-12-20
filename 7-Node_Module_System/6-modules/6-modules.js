// JavaScript Pro - Learn JavaScript Essentials

// 06 - Modules

// Modules in Node.js allow you to organize your code into reusable pieces.
// Each module has its own scope, and you can export and import functionality between modules.

// Example of global functions

global.console.log('This is a global console call');

// Example of using setTimeout as a global function
setTimeout(() => {
    console.log('This happens after a timeout');
    }, 
    1000);