const express = require('express');
const userController = require("../controllers/userController")
const router = express.Router()

router.post('/add-emp',userController.createUser);
router.post('/login', userController.userLogin);
router.put('/update/:id',userController.checkAuth, userController.updateUser);
router.delete('/delete/:id', userController.checkAuth, userController.deleteUser);
router.post('/logout', userController.logout);
router.get('/users', userController.checkAuth, userController.getUsers);
router.get('/dashboard', userController.dashboard);
router.get('/register',(req, res)=> {
    res.render('register');
});
router.get('/profile', userController.checkAuth, (req, res) => {
    res.json(req.session.user);
});
router.get('/signin',(req, res)=> {
    res.render('signin');
});

module.exports = router

