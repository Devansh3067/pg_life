require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session'); 

const User = require('./models/User');
const Property = require('./models/Property');

const app = express();

// 1. Session Middleware (Fixed for Localhost stability)
app.use(session({
    secret: 'pglife_super_secret_key',
    resave: true, 
    saveUninitialized: true,
    cookie: { maxAge: 600000 } // 10 minutes session
}));

// 2. Middlewares
app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 3. MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB Connected! System ready."))
    .catch(err => console.log("DB Error: ", err));

// --- HTML ROUTES ---

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/dashboard', (req, res) => {
    if (!req.session.userId) return res.redirect('/');
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// --- AUTHENTICATION (AJAX Compatible) ---

app.post('/signup', async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        // Frontend ko success message bhejein
        res.json({ success: true, message: "Signup successful! Ab login karein." });
    } catch (err) {
        res.status(500).json({ success: false, message: "Signup Error: Email pehle se maujud ho sakta hai." });
    }
});

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email });
        
        if (user && user.password === password) {
            req.session.userId = user._id;
            // Frontend ko redirect URL bhejein taaki fetch use handle kare
            res.json({ success: true, message: "Login successful!", redirect: "/dashboard" });
        } else {
            res.status(401).json({ success: false, message: "Ghalat email ya password!" });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: "Login Error" });
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// --- API ROUTES ---

const City = require('./models/City'); // Top par import karein

// Sabhi cities ko database se nikalne ke liye API
app.get('/api/cities', async (req, res) => {
    try {
        const cities = await City.find();
        res.json(cities);
    } catch (err) {
        res.status(500).send("Cities fetch error");
    }
});

// Dashboard par user ki details (with Populate)
app.get('/get_user_info', async (req, res) => {
    try {
        if (req.session.userId) {
            const user = await User.findById(req.session.userId).populate('interested_properties');
            res.json(user);
        } else {
            res.status(401).send("Not logged in");
        }
    } catch (err) {
        res.status(500).send("Error fetching info");
    }
});

// Toggle Heart Icon (Interested)
app.post('/api/toggle_interested/:propertyId', async (req, res) => {
    try {
        if (!req.session.userId) return res.status(401).send();
        const user = await User.findById(req.session.userId);
        const propertyId = req.params.propertyId;

        const index = user.interested_properties.indexOf(propertyId);
        if (index === -1) user.interested_properties.push(propertyId);
        else user.interested_properties.splice(index, 1);
        
        await user.save();
        res.json({ success: true, isInterested: index === -1 });
    } catch (err) {
        res.status(500).send("Toggle Error");
    }
});

// Profile Update API
app.post('/api/update_profile', async (req, res) => {
    try {
        if (!req.session.userId) return res.status(401).send();
        await User.findByIdAndUpdate(req.session.userId, {
            full_name: req.body.full_name,
            phone: req.body.phone,
            college_name: req.body.college_name
        });
        res.send("Success");
    } catch (err) {
        res.status(500).send("Update Error");
    }
});

// Property List & Details
app.get('/api/properties', async (req, res) => {
    const properties = await Property.find({ city: new RegExp(req.query.city, 'i') });
    res.json(properties);
});

app.get('/api/properties/:id', async (req, res) => {
    const property = await Property.findById(req.params.id);
    res.json(property);
});

app.listen(3000, () => console.log("Server running: http://localhost:3000"));