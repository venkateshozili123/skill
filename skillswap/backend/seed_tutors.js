require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const seedTutors = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/skillswap');
        console.log('Connected to MongoDB for seeding...');

        // Clear existing tutors to avoid duplicates if re-run
        // await User.deleteMany({ role: 'tutor' });

        const tutors = [
            {
                name: "Sarah Jenkins",
                email: "sarah@skillswap.com",
                password: await bcrypt.hash('password123', 10),
                role: 'tutor',
                profile: {
                    bio: "Senior UI/UX Designer at Meta with 8+ years experience.",
                    skills: ["Figma", "UI/UX", "Design Systems"],
                    hourlyRate: 45
                }
            },
            {
                name: "Michael Chen",
                email: "michael@skillswap.com",
                password: await bcrypt.hash('password123', 10),
                role: 'tutor',
                profile: {
                    bio: "Full Stack Developer specializing in React and Node.js.",
                    skills: ["React", "Node.js", "MongoDB"],
                    hourlyRate: 35
                }
            }
        ];

        for (const tutorData of tutors) {
            const exists = await User.findOne({ email: tutorData.email });
            if (!exists) {
                await User.create(tutorData);
                console.log(`Created tutor: ${tutorData.name}`);
            } else {
                console.log(`Tutor already exists: ${tutorData.name}`);
            }
        }

        console.log('Seeding completed!');
        process.exit();
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
};

seedTutors();
