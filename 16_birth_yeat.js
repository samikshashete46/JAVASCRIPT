const prompt =
 require("prompt-sync")();

let birthyear=
Number(prompt("Enter your birth year:"));
let age=2026-birthyear;

console.log("Your age is :",age);