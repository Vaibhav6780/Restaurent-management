const express=require('express');
const router=express.Router();
const menu=require('./../models/menu')

router.post('/',async (req,res)=>{
  try{
     const data=req.body;
    const item=new menu(data);

    const saved = await item.save();
    res.status(200).json(saved);
  }catch(error){
    console.log(error);
    res.status(500);
  }

})



router.get('/', async (req,res)=>{
   try{
    const data= await menu.find();
    res.status(200).json(data);
   }catch(error){
    console.log(error);
    res.status(500);
   }
})

module.exports=router;