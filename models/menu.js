const mongoose = require('mongoose');

const Menu=new mongoose.Schema({

    name:{
        type:String,
        required: true
    },
    flavour:{
        type:String,
        enum:['sour','salty','spicy']
    },
 price:{
    type:Number,
    required:true
 },
 is_drink:{
    type:Boolean,
    default:false
 },
 ingredients:{
    type:[String],
    default:[]
 }


});

const model2=mongoose.model('menuu',Menu )
module.exports=model2;

