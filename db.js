const express=require('express');
const { name }=require("sqllite");
const sql=require("sqllite3");
const path=require("path");

const app=express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

module.exports=app;
