const express=require('express');
const router=express.Router();
const person=require('./../models/Person.js')

router.get('/:work', async (req,res)=>{
    try{
        const worktype=req.params.work;
        if(worktype=="chef" || worktype=="manager" || worktype=="HR"){
            const data= await person.find({role:worktype});
            res.status(200).send(data);
        }else{
            res.status(200).send("No such response found");
        }

    }catch(error){
        console.log(error);
        res.status(500).send(error);
    }

});


router.post('/',async (req,res)=>{
    try{

    const data= req.body;

    const Person1=new person(data);

    const Savedperson= await Person1.save();
    res.status(200).json(Savedperson);

    }catch(error){
        res.status(500);
        console.log(error);

    }
})

module.exports=router;