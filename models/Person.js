const mongoose= require('mongoose');
const Personschema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:['chef','manager','HR']
    },
    age:{
        type:Number,
        required:true
    },
    Phone:{
        type:Number,
        required:true
    },
    email:{
        type:String
    }

})


// Creating model through Schema
const Person=mongoose.model('Person',Personschema);
module.exports=Person;