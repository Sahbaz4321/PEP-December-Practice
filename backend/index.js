console.log("hello");
require('dotenv').config()
const express = require('express');
console.log(typeof express);
const PORT=process.env.PORT;
const app=express();
console.log(typeof app)
app.get("/",(req,res)=>{
    res.send("hi i am sahbaz");
})

app.get("/login",(req,res)=>{
    res.send("<h1>my name is sahbaz</h1>");
})

app.listen(PORT ,()=>{
    console.log(`app is listen on port ${PORT}`)
})

