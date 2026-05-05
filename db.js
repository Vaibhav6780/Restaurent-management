const mongoose=require('mongoose');
const mongoURL='mongodb://127.0.0.1:27017/hotels'

mongoose.connect(mongoURL)

const db=mongoose.connection;


db.on('connected',()=>{
    console.log("DB connected");
})

db.on('disconnected',()=>{
    console.log("DB disconnected");
});

db.on('error',(err)=>{
    console.log("errror occured"+err);
})

module.exports=db;