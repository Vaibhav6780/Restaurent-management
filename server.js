// const os=require('os');
// const fs=require('fs');
// const notes=require('./moduleee.js');
// fs.appendFile("badhiya.txt","Hello World",()=>{
//     console.log("jai ram ji ki");
// })
// var user=os.userInfo();
// console.log(user);
// const add=(a,b)=>{
//     return a+b;
// }
// var c=add(4,8);
// console.log(c);


// console.log(notes.productrec(7));

const express=require('express');
const app=express();

app.get('/',(req,res)=>{
    res.send("welcome bhai to the backend this is from the backend");
})

app.get('/idli',(req,res)=>{
    res.send("here we offer idli do u really want it");
})

app.get('/samosa',(req,res)=>{
    res.send("sambhar khayega laddu");
})

app.listen(3000);