// //Module = a piece of code that is use across all the node js application;

// const hello = require("./index.js"); //commonJs (inbuilt featrue);

// // //Function statement;
// // function greet(){
// //     console.log("Greet hello");
// // }

// // greet();

// // // //Function are First Class;
// // // //In One function parameter i can pass another function as a argument;
// // // function loggreeting(fn){
// // // fn();
    
// // // }
// // // loggreeting(greet);


// // // //function expression
// // // const greetme = function(){
// // //     console.log("function expression");
// // // }
// // // greetme();


// // // //use the function expression on the fly;
// // // loggreeting(function(){
// // //     console.log("Function expression 2");
// // // })


// // function hello(fn){
// // fn();
// // }
// // hello(greet);

// hello();



function hello(){
    console.log("english");
}

module.exports = hello;