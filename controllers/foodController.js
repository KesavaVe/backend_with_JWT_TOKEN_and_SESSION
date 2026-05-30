const mongoose = require('mongoose');
const Fooditem = require('../models/Fooditem');

const createFoodinfo = async(req, res)=> {
    try{
        const {name, category, description, integrates} = req.body;
        const newFood = new Fooditem({
            name, 
            category,
            description,
            integrates
        })
        await newFood.save();
        res.status(200).json({message: "Successfully Added"})

    }catch(err){
       console.log(err)
       res.status(500).json({message : "server error"})
    }
}

const getFoodItems = async (req, res) => {

    try{
        const fooditems = await Fooditem.find();
        if(!fooditems){
            res.status(404).json({message : "No food items avaialble"})
        }
        res.status(200).json({ fooditems})

    }catch(err){
        console.log(err)
        res.status(500).json({message : "Server Error"})
    }
}

module.exports = {createFoodinfo,getFoodItems}