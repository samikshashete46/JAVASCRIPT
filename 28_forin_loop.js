const prompt =
 require("prompt-sync")();

 let student = {
    name:"Samiksha",
    age:17,
    city:"Latur"
};

for(let key in student) {
    console.log(key+":"+student[key]);
}