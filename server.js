const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const userRoutes = require('./routes/userRoutes')
const foodRoutes = require('./routes/foodRoutes')
const session = require('express-session')
const MongoStore = require('connect-mongo').default;
const path = require('path');
const cors = require('cors');

const app = express();
// app.use(express.static(path.join(__dirname, 'dist')));
dotenv.config();
app.use(express.json());
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}))
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
mongoose.connect(process.env.MONGO_URL).
then(() =>{
    console.log('MongoDB connected Successful')
})

app.use(session({
    secret: "This is a secret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URL,
        "collectionName": "mySession"
    }),
    cookie: {
        maxAge: 1000 * 60 * 60
    }
}));
app.use('/slc', userRoutes);
app.use('/slc', foodRoutes);
const PORT = process.env.PORT ||  5000;

app.listen(PORT, () => {
    console.log(`server is started at ${PORT}`)
});