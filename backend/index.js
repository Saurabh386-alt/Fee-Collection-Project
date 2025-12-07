const express = require("express");
const cors = require("cors");
const {ObjectId} = require("mongodb");
const dbConnection = require("./mongodb");


const app = express();
app.use(express.json());
app.use(cors());

app.get("/",async(req,res)=>{
    let data = await dbConnection();
    data = await data.find().toArray();
    res.send(data)
});

app.post("/",async(req,res)=>{
    let data = await dbConnection();
    let result = await data.insertOne(req.body);
    res.send({sttus:"Successfully Inserted"});
});

app.post("/login", async (req,res)=>{
    let data = await dbConnection();
    const {name,email,pass} = req.body;
    let user = await data.findOne({email});

    if(!user || user.pass !== pass)
    {
        return res.send({status:"failed"});
    }

    res.send({success:true,status:"Successfully Insetrted"});

});

app.listen(6500, ()=>{

    console.log("localhost:6500");

});