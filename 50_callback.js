const prompt =
 require("prompt-sync")();

 function greet(name) {
    console.log("Hello" + name);
 }

 function processUser(callback) {
    callback("javascript callback example");
 }

 processUser(greet);