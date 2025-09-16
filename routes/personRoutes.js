const express = require('express');
const router = express.Router();
const Person = require('../models/Person');


//Post Method for person
router.post('/', async (req, res)=>{
  try{
    const data = req.body
    const newPerson = new Person(data)
    // const newPerson = newPerson(data);
    const response = await newPerson.save();
    console.log("Data saved successfully", response);
    res.status(200).send("Person data saved successfully");
  }catch(error){
    console.error("Error while saving person data", error);
    res.status(500).send(error.message);
  }
})

//get method for person
router.get('/', async (req, res) => {
  try {
    const persons = await Person.find();   // ✅ query MongoDB
    res.status(200).json(persons);         // ✅ send result, not `res`
  } catch (error) {
    console.error("Internal server error", error);
    res.status(500).send(error.message);
  }
});

router.put('/:id', async (req, res)=>{
    try {
        const personId = req.params.id;
        const updateData = req.body;
          const response = await Person.findByIdAndUpdate(personId, updateData, {
            new: true,
            runValidators: true}
          )
        if(!response){
          return res.status(404).send("Person not found");
        }
        res.status(200).json(response);
    }catch (error) {

}    })

//Parametrized get method for person
router.get('/:workType',async (req,res)=>{
  try{
    const workType = req.params.workType;
    if(workType === "Chef" || workType === "Waiter" || workType === "Manager"){
       const response = await Person.find({work: workType});
       res.status(200).json(response);
  }else{
    res.status(400).send("Invalid work type. Please use Chef, Waiter, or Manager.");  
  }
}catch(error){
  res.status(500).send(error.message);
}})

//delete method for person
router.delete('/:id', async (req,res)=>{
  try{
const personID = req.params.id;
const response = await Person.findByIdAndDelete(personID);
if(!response){
  return res.status(404).send("Person not found")
}
  }catch(error){
    res.status(500).send(error.message);
  }
})

//Exporting router 

//Testing purpose
module.exports = router;