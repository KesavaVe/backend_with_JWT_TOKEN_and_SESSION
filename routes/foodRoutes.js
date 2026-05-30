const express = require('express');
const foodController = require('../controllers/foodController')
const userController = require('../controllers/userController')
const router = express.Router();

router.post('/createfood', userController.checkAuth,foodController.createFoodinfo);
router.get('/getfooditems', userController.checkAuth, foodController.getFoodItems)
module.exports = router