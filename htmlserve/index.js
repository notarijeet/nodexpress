const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req,res)=>{
    if(req.url=='/homepage'){
        res.writeHead(200,{'Content-type':'text/html'});
        const filepath = "index.html";

        const htmlcontent = fs.readFileSync(filepath);
        res.end(htmlcontent);

    }
    else if(req.url=='/contact'){
        res.writeHead(200,{'Content-type':'text/html'});
        const filepath = "contact.html";
        const htcontent = fs.readFileSync(filepath);
        res.end(htcontent);
    }
   
})

server.listen(3000,()=>{
    console.log(`server starting on port http://localhost:${3000}`)
})