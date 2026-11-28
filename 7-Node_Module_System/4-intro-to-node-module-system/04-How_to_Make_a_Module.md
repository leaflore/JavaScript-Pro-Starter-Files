# How to Make a Module

To create a module in Node.js, you need to follow these steps:
1. Create a new JavaScript file for your module. For example, `myModule.js`.
2. Define the functionality you want to include in your module. This can be functions, objects, or variables.
3. Export the functionality using `module.exports` so that it can be imported and used in other files.

Example:

```javascript
// myModule.js
function greet(name) {
    return `Hello, ${name}!`;
}

module.exports = greet;
```
You can then import and use this module in another file like this: