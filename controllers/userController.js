const mongoose = require('mongoose');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const session = require('express-session');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();
const checkAuth = (req, res, next) => {
    const auth = req.session.isAuthenticed;
    if(!auth){
       res.status(404).json({message : "Authentication failed"})
    }   
    next();
}
const createUser = async (req, res) =>{
    
     try{
        const {username, email, phone, password} = req.body;

        const exist = await User.findOne({email});
        if(exist){
              return res.render("register", {
                error: "User Alredy Exist please Login"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            username,
            email,
            phone,
            password : hashedPassword
        })
        await newUser.save();
        // return res.status(200).json(newUser)
        
        req.session.user ={
            username: newUser.username
        }
       
         req.session.save((err)=>{
            console.log(err)
            return res.status(200).json(newUser)
        })

     }catch(err){
         return res.render("register", {
                error: "Server Error"
            });
     }
}

const userLogin = async (req, res) =>{

    try{

        const {email, password} = req.body;

        const user = await User.findOne({email});
        if(!user){
            
             return res.render("signin", {
                error: "User not found"
            });
             
        }

        const checkPassword = await bcrypt.compare(password, user.password)
         if(!checkPassword){
             return res.render("signin", {
                error: "Invalid password"
            });
         }
         req.session.isAuthenticed = true
          req.session.user = {
                id: user._id,
                username: user.username,
                email: user.email
            };
          req.session.save(() => {
    // 🔥 IMPORTANT: redirect to React app
                res.redirect('http://localhost:5173/dashboard');
            });

    }catch(err){    
        res.render("signin", {
            error: "Server error"
        });

    }
}
// const secretKey = process.env.secretKey;
// const userLogin = async (req, res)=> {
//     try{
//         const {email, password} = req.body;
//         const user = await User.findOne({email});

//         if(!user){
//             return res.status(404).json({message: "user not found"})
//         }
//         const verifyPassword = await bcrypt.compare(password, user.password)
//         if(!verifyPassword){
//             return res.status(404).json({message: "passowrd not matched"})
//         }
        
//         const accessToken = await jwt.sign({
//             username: user.username,
//             email : user.email

//         },secretKey);
//         res.status(200).json({username :  user.username,
//             email : user.email,
//             accessToken
//         });


//     }catch(err){
//         console.log(err);
//         res.status(500).json({message: "server error"})

//     }
// }

const updateUser = async (req, res) => {
    try{
       const {username , phone} = req.body;
       const user = await User.findByIdAndUpdate(req.params.id, {username , phone})
       if(!user){
        res.status(404).json({message: "User Not Exite"})
       }
       
       res.status(200).json({messsge : "Successfully Updated"})
    }catch(err){
        console.log(err)
        res.status(500).json({message:"Server Error"})
    }
}

const deleteUser = async(req, res) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user){
            res.status(404).json({message: "User not found"})
        }
        res.status(200).json({message:"User Deleted Successfully"})
    }catch(err){
        console.log(err)
        res.status(500).json({message : " Server Error"})
    }
}
const getUsers = async (req, res) => {
    const users = await User.find().select('-password');
    res.json(users);
};

const logout = (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid');
        res.json({ message: "Logged out successfully" });
    });
};

const dashboard = (req, res) => {
    if (!req.session.user) {
        return res.redirect('/slc/signin');
    }

    res.sendFile(path.join(__dirname, 'frontend/dist/index.html'));
};

module.exports = 
{ createUser ,
    userLogin, 
    updateUser,
    deleteUser,
    checkAuth,
    logout,
    dashboard,
    getUsers,
};