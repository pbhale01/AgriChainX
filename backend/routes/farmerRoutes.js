const express = require("express");

const Farmer = require("../models/Farmer");

const router = express.Router();


// ADD FARMER

router.post("/add", async (req, res) => {

  try {

    const farmer = await Farmer.create(req.body);

    res.json(farmer);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});


// GET ALL FARMERS

router.get("/", async (req, res) => {

  try {

    const farmers = await Farmer.find();

    res.json(farmers);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;