const express = require('express');
const router = express.Router();
const Menu = require('../models/menu');
 
router.post('/', async (req, res)=>{
  try {
    const data = req.body;
    const newMenu = new Menu(data);
    const response = await newMenu.save();
    console.log("Menu data saved ", response);
    res.status(200).send("Menu data saved successfully");
  }catch(error){
    console.error("Failed to save the data ",error);
    res.status(500).send(error.message);
  }
})

router.get('/',async (req, res) => {
  try {
    const dalal = await Menu.find();
    console.log(dalal);
    // res.status(200).json({
    //   message : 'Menu data fetched successfully',
    //   data : dalal
    // });
    res.send(dalal);
  }catch(error){
  console.error("Faild to fetch",error)
  res.status.send(error.message);
  }
})

//Exporting the router 
module.exports = router;