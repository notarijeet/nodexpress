const http = require("http");
const server = http.createServer((req,res)=>{
    console.log(req.url);
    res.writeHead(200,)
})


server.listen(8000,()=>{
    console.log("server running at port : 8000");
})