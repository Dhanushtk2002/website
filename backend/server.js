const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Course = require('./models/Course');
const User = require('./models/User');
const axios = require('axios');

const FAST2SMS_API_KEY = "ERztOLArYh36WNHdxoy9m08FGcfaeMgPCZBTJlIw45DnUqv7jbIHcybxNgp3WPBnaG5lTrwAYRkzvCV2";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/registernow';
mongoose.connect(mongoURI)
    .then(() => console.log('MongoDB Connected to DB:', mongoose.connection.name))
    .catch(err => console.error(err));

// Routes
// Get All Courses
app.get('/api/courses', async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get Single Course (For now we'll just get the first one or by ID if provided)
app.get('/api/courses/default', async (req, res) => {
    try {
        const course = await Course.findOne(); // Just get the first document
        if (!course) return res.status(404).json({ message: 'No courses found' });
        res.json(course);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Registration Routes
app.post('/api/send-phone-otp', async (req, res) => {
    const { mobile, otp } = req.body;

    if (!mobile || !otp) {
        return res.status(400).json({ message: 'Mobile and OTP are required.' });
    }

    try {
        const response = await axios.post('https://www.fast2sms.com/dev/bulkV2', {
            route: 'q',
            message: `Your Student Portal Verification Code is: ${otp}`,
            language: 'english',
            flash: 0,
            numbers: mobile,
        }, {
            headers: {
                "authorization": FAST2SMS_API_KEY,
                "Content-Type": "application/json"
            }
        });

        console.log('Fast2SMS Response:', response.data);
        res.status(200).json({ message: 'OTP sent successfully', data: response.data });
    } catch (error) {
        console.error('Error sending SMS:', error.response?.data || error.message);
        res.status(500).json({ message: 'Failed to send OTP', error: error.message });
    }
});

app.post('/api/register', async (req, res) => {
    const { fullName, email, mobile } = req.body;

    if (!fullName || !email || !mobile) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        const newUser = new User({
            fullName,
            email,
            mobile
        });

        await newUser.save();

        console.log('New User Registered:', newUser);
        res.status(201).json({ message: 'User registered successfully!', user: newUser });
    } catch (error) {
        console.error('Error saving user:', error);
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Email already registered.' });
        }
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
});

app.get('/api/courses/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.json(course);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
