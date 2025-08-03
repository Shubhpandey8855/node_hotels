const express = require('express');
const router = express.Router();
const Menu = require('../Models/menu');

router.get('/', async (req, res) => {
  try {
    const data = await Menu.find(); // ✅ use Menu instead of Person
    console.log('Menu data fetched');
    res.status(200).json(data); // 200 OK (not 201)
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const data = await Menu.findById(id); // ✅ use Menu instead of Person
    if (!data) {
      return res.status(404).json({ message: "Menu item not found" });
    }
    console.log('Individual menu item fetched');
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

router.get('/taste/:tasteType', async (req, res) => {
  try {
    const tasteType = req.params.tasteType; // extract from URL

    if (
      tasteType === 'sweet' ||
      tasteType === 'spicy' ||
      tasteType === 'salty' ||
      tasteType === 'sour' ||
      tasteType === 'bitter'
    ) {
      const response = await Menu.find({ taste: tasteType }); // use your correct model here
      console.log('response fetched');
      res.status(200).json(response);
    } else {
      res.status(404).json({ error: 'Invalid taste type' });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal q Server Error' });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const data = await Menu.findById(req.params.id);
    if (!data) return res.status(404).json({ message: "Not found" });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post('/', async (req, res) => {
  try {
    const menuItem = new Menu(req.body);
    const savedItem = await menuItem.save();
    console.log("Menu item saved:", savedItem);
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: "Error saving menu item", error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const data = await Menu.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!data) return res.status(404).json({ message: "Not found" });
    res.status(200).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const data = await Menu.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ message: "Not found" });
    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// comments added
module.exports = router;