const http = require("http");

const server = http.createServer((req,res)=>{
    if(req.url == '/'){
        res.writeHead(200,{'content-Type':'text/plain'});
        res.end("home");
    }
    else if(req.url=="/api/user"){
        const user = {
            name:"arijeet",
            age:19,
            email:"arijeet297@gmail.com"
        }

        const data = JSON.stringify(user);
        console.log(JSON.parse(data))


        res.writeHead(200,{'content-Type':'application/json'});
        res.end("home");
    }
    else if(req.url=='/login'){
        res.writeHead(200,{'content-type':'text/plain'});
        res.end("login successfully");
    }
    else if((req.url =='/signup')){
        res.writeHead(200,{'content-type':'text/plain'});
        res.end("signup successfully");
    }
    else{
        res.writeHead(200,{'content-type':'text/plain'});
        res.end(`Correct port: http://localhost:${port}`);
    }


    //Handling Data;
    if(req.method=="POST" && req.url==="/submit"){
        let body = "";
        req.on('data',(chunk)=>{
            body += chunk.toString(); //convert buffer to string , hell
        })

        //end event 
        req.on('end',()=>{
            console.log(JSON.parse(body));
            res.writeHead(200,{'content-type':'application/json'});
            res.end(JSON.stringify({success:true,message:"Account created"}))
        })
    }
    else{
        res.writeHead(404,{'content-type':'text/plain'});
        res.end(JSON.stringify({success:false,message:"not found"}));
    }

})



const port = process.env.PORT || 3000;
server.listen(port,()=>{
    console.log(`server running on port http://localhost:${port}`);
})