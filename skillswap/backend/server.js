require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

const authRoutes = require('./routes/authRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const adminRoutes = require('./routes/adminRoutes');
const tutorRoutes = require('./routes/tutorRoutes');

// Middleware
app.use(express.json({ limit: '50mb' })); // Increased limit for base64 images
app.use(cors());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/tutors', tutorRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'SkillSwap API is running' });
});

// Database Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skillswap';

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err.message);
        console.error('---------------------------------------------------');
        console.error('TIP: Check if your IP is whitelisted in MongoDB Atlas');
        console.error('TIP: Check if your Username/Password are correct');
        console.error('---------------------------------------------------');
    });
