const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const clearData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        await User.deleteMany({});
        console.log('All user data removed successfully.');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

clearData();
