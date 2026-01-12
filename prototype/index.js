// const p1 = {
//     name:"arijeet",
//     lname:"singh",
//     getfullname(){
//         return `${this.name} ${this.lname}`;
//     }
// }

// console.log(p1.getfullname());


// const p2 = Object.create(p1);

// p2.__proto__.name = "kanha";

// console.log("p1 after is:",p1.name);



const p1 = {
    xp1:"arijeet",
}

const p2 = {
    xp2:"vibhav",
    __proto__:p1
}

const p3 = {
    xp3:"shreejal",
    __proto__:p2
}

console.log(p3.xp1);