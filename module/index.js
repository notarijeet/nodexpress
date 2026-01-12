// require("./app.js");

// function hello(){
//     console.log("hello");
// }

// module.exports = hello;


const obj = require("./greeting.json");

function hello(){
    console.log(obj.english);
    console.log(obj.name);
}

hello();


module.exports = hello;