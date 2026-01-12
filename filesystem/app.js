// const fs = require("fs");




// // //reading files
// //Asynchronous read
// console.log("Before reading..");
// fs.readFile("input.txt",(err,data)=>{
//     if(err){
//         return console.error(err);
//     }
//     console.log("Asynchronous read: "+ data.toString());
// })
// console.log("After reading");


// //Synchronous read
// console.log("Before reading..");
// const data = fs.readFileSync("input.txt","utf-8");
// console.log(data);
// console.log("After reading..");




// //writing File
// fs.writeFile("input.txt","hello world",(err)=>{
//     if(err)throw err;
// })

// fs.writeFile("system.txt","Namaste ireland",(err)=>{
//     if(err)throw err;
// })



// //Append file
// fs.appendFile("input.txt","\nhello nodejs developers",(err)=>{
//     if(err)throw err;
// })


// //Delete File
// fs.unlink("input.txt",(err)=>{
//     if(err)throw err;
// })




// //Recommended
// const readStream = fs.createReadStream("input.txt","utf-8");
// readStream.on('data',(chunk)=>{
//     console.log(chunk);
// })

// readStream.on('end',()=>{
//     console.log("Reading completed");
// })



// const writeStream = fs.createWriteStream("input.txt","utf-8");
// writeStream.write("welcome to node js course");


// //Pipe: to transfer one file data to other file
// const readStream = fs.createReadStream("input.txt");
// const writeStream = fs.createWriteStream("output.txt");

// readStream.pipe(writeStream);