const prompt =
 require("prompt-sync")();

function greet(name = "Guest") {
    console.log("Hello "  + name);
}

greet();
greet("Samiksha");