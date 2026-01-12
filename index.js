const express = require("express");
const path = require("path");
//First step to create server
const app = express();
//app.get
//app.post
//app.put
//app.patch
//app.delete
const port = 3000;


//middleware
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
//make sure to get data in readable form;

app.get('/',(req,res)=>{
    res.status(200).json({
        name:"arijeet",
    })
   
})

//to get a particular product from across number of products;
app.get("/api/v1/product/:Id",(req,res)=>{
    const id = req.params.productId;
    console.log(id);

    const product = {
        id:1,
        name:'macbook m2 air'
    }
    res.status(200).json({
        success:true,
        product,

    })
})

app.get("/api/v1/user/:Id",(req,res)=>{
    const Id = req.params.UserId;
    console.log(Id);
    const User = {
        id:1,
        name:'arijeet'
    }

    res.status(200).json({
        success:true,
        User,
    })
})



//post method
app.post("/api/v1/user/register",(req,res)=>{
    const obj = req.body;
    //this data coming from req.body from client side body;
    console.log(obj);
    res.status(200).json({
        success:true,
        message:"Account created successfully"
        
    })

})
app.post("/userdetail",(req,res)=>{
    const obj = req.body;
    console.log(obj);
    try {
        res.status(200).json({
            success:"true",
            message:"account create successfully"
        })
        
        
    } catch (error) {
        res.status(404).json({
            success:"false",
            message:"not create"
        })
    }
})




//serving html file
app.get('/homepage',(req,res)=>{
    res.sendFile(path.join(__dirname,'/index.html'));
    
})

app.get("/about",(req,res)=>{
    res.sendFile(path.join(__dirname,"/black.html"));
})





//port
app.listen(port,()=>{
    console.log(`server started running on http://localhost:${3000}`);
})