const express = require('express');
const router = express.Router();
const Person = require('../Models/person');

router.get('/' , async (req,res)=>{
try{
    const data=await Person.find();
      console.log('data fetched');
      res.status(201).json(data);
}
catch(err){
  console.log(err);
  res.status(500).json({ message: ' Internal Server Error' });
}
})

router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const data = await Person.findById(id);
    if (!data) {
      return res.status(404).json({ message: "Person not found" });
    }
    console.log('Data fetched');
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.post('/',async (req, res) => {
  try {
    const newPerson = new Person(req.body);
    const response = await newPerson.save();
    console.log('data saved')
    res.status(201).json(response);
  } catch (error) {
    res.status(500).json({ message: ' Internal Server Error', error: error.message });
  }
});

// comment added
module.exports = router;
