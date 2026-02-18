const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        const users = await User.find({}, 'email name role');
        console.log('--- CURRENT USERS IN DB ---');
        console.log(JSON.stringify(users, null, 2));
        console.log('---------------------------');
        process.exit();
    })
    .catch(err => {
        console.error('Connection error:', err);
        process.exit(1);
    });
