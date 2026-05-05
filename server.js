const express=require('express');
const app=express();
const db=require('./db.js');



const BodyParser=require('body-parser')
app.use(BodyParser.json());

app.get('/',(req,res)=>{
    res.send("welcome bhai to the backend this is from the backend");
})

app.get('/idli',(req,res)=>{
    res.send("here we offer idli do u really want it");
})

app.get('/samosa',(req,res)=>{
    res.send("sambhar khayega laddu");
})

// Routess!!

const personroutes=require('./routes/Person.js');
const menuroutes=require('./routes/MenuItem.js');

app.use('/person',personroutes);
app.use('/menuitem',menuroutes);

app.listen(3000,()=>{
    console.log("server is running on port 3000");
});